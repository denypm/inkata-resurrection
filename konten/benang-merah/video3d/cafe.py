# "Nugas di Kafe" — diorama miniatur Utas & Sulam, dibangun selapis demi selapis.
# blender -b -P cafe.py -- [preview|render] [frames]
import bpy, bmesh, math, os, sys, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import chars3d
from mathutils import Vector

ARGV = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
MODE = ARGV[0] if ARGV else 'preview'
HERE = os.path.dirname(os.path.abspath(__file__)); A = lambda f: os.path.join(HERE, 'aset', f)
FPS, END = 24, 480
random.seed(11)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; S.render.fps = FPS; S.frame_start = 1; S.frame_end = END

# ---- timeline: each "layer" switches on here (frame) ----
T = dict(tekstur=48, softbox=84, bump=120, karakter=156, kertas=192, praktis=228, uap=264, sore=300, dof=336, grade=372, senyum=420)
RAMP = 14

def hexc(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple([x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1])

def key(obj, path, pairs, idx=-1, interp='BEZIER'):
    for fr, v in pairs:
        if idx >= 0:
            getattr(obj, path)[idx] = v; obj.keyframe_insert(path, index=idx, frame=fr)
        else:
            setattr(obj, path, v); obj.keyframe_insert(path, frame=fr)

def keyv(sock, pairs):  # keyframe a node socket default_value
    for fr, v in pairs:
        sock.default_value = v; sock.keyframe_insert('default_value', frame=fr)

ramp = lambda name, a, b: [(T[name], a), (T[name] + RAMP, b)]
BUMPS = []

def mat(name, build, rough=.6, metal=0, bump=.25, bscale=60):
    """Principled with procedural colour, mixed from grey clay (layer 'tekstur')."""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; Lk = nt.links.new
    out = N['Material Output']; pb = N['Principled BSDF']
    pb.inputs['Roughness'].default_value = rough; pb.inputs['Metallic'].default_value = metal
    col = build(nt, pb)
    if col is not None: Lk(col, pb.inputs['Base Color'])
    # roughness variation + bump (layer 'bump')
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = bscale; nz.inputs['Detail'].default_value = 8
    bp = N.new('ShaderNodeBump'); bp.inputs['Distance'].default_value = .01; Lk(nz.outputs['Fac'], bp.inputs['Height']); Lk(bp.outputs['Normal'], pb.inputs['Normal'])
    BUMPS.append((bp.inputs['Strength'], bump))
    rv = N.new('ShaderNodeMapRange'); rv.inputs['To Min'].default_value = rough * .7; rv.inputs['To Max'].default_value = min(1, rough * 1.3)
    Lk(nz.outputs['Fac'], rv.inputs['Value']); Lk(rv.outputs['Result'], pb.inputs['Roughness'])
    clay = N.new('ShaderNodeBsdfDiffuse'); clay.inputs['Color'].default_value = hexc('#B9B4AC')
    mx = N.new('ShaderNodeMixShader'); Lk(clay.outputs[0], mx.inputs[1]); Lk(pb.outputs[0], mx.inputs[2]); Lk(mx.outputs[0], out.inputs['Surface'])
    keyv(mx.inputs[0], ramp('tekstur', 0, 1))
    return m

def flat(c):
    return lambda nt, pb: (pb.inputs['Base Color'].__setattr__('default_value', hexc(c)), None)[1]

def noisy(c1, c2, scale=8):
    def b(nt, pb):
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 6
        r = nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = hexc(c1); r.color_ramp.elements[1].color = hexc(c2)
        nt.links.new(n.outputs['Fac'], r.inputs['Fac']); return r.outputs['Color']
    return b

def wood(c1, c2, scale=3):
    def b(nt, pb):
        w = nt.nodes.new('ShaderNodeTexWave'); w.wave_type = 'RINGS'; w.inputs['Scale'].default_value = scale
        w.inputs['Distortion'].default_value = 8; w.inputs['Detail'].default_value = 6
        r = nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = hexc(c1); r.color_ramp.elements[1].color = hexc(c2)
        nt.links.new(w.outputs['Fac'], r.inputs['Fac']); return r.outputs['Color']
    return b

def tiles(c1, c2, mortar, scale=6, brick=False):
    def b(nt, pb):
        if brick:
            t = nt.nodes.new('ShaderNodeTexBrick'); t.inputs['Scale'].default_value = scale
            t.inputs['Color1'].default_value = hexc(c1); t.inputs['Color2'].default_value = hexc(c2); t.inputs['Mortar'].default_value = hexc(mortar)
            t.inputs['Mortar Size'].default_value = .015; return t.outputs['Color']
        t = nt.nodes.new('ShaderNodeTexChecker'); t.inputs['Scale'].default_value = scale
        t.inputs['Color1'].default_value = hexc(c1); t.inputs['Color2'].default_value = hexc(c2); return t.outputs['Color']
    return b

def box(name, size, loc, m, rot=(0, 0, 0), bevel=.004):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(scale=True)
    if bevel:
        bv = o.modifiers.new('bv', 'BEVEL'); bv.width = bevel; bv.segments = 2
    o.data.materials.append(m); return o

def cyl(name, r, h, loc, m, verts=48, r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=verts, location=loc)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r2, depth=h, vertices=verts, location=loc)
    o = bpy.context.object; o.name = name; bpy.ops.object.shade_smooth(); o.data.materials.append(m); return o

# ---------------- materials ----------------
M = dict(
    slab=mat('slab', wood('#5A3A26', '#7A5236', 6), .7),
    floor=mat('tegel', tiles('#C9573E', '#EFE3CC', None, 7), .45, bump=.15),
    wall=mat('dinding', noisy('#EFE5D3', '#E2D4BC', 4), .9, bump=.35, bscale=90),
    wain=mat('lis', flat('#7D8E72'), .6),
    brick=mat('bata', tiles('#B45A3C', '#C9734F', '#E6D8C2', 4, True), .85, bump=.5),
    table=mat('meja', wood('#8A5A3A', '#B07A4E', 4), .35),
    chair=mat('kursi', wood('#3E2A1E', '#5A3E2A', 6), .5),
    teal=mat('kusen', flat('#1F4D45'), .5),
    alu=mat('laptop', flat('#B8BCC2'), .3, metal=.9, bump=.05),
    paper=mat('kertas', noisy('#F7F3EA', '#EDE6D6', 30), .9, bump=.1, bscale=200),
    cup=mat('cangkir', flat('#F4F1EA'), .15, bump=.03),
    coffee=mat('kopi', flat('#3B2216'), .1, bump=0),
    pot=mat('pot', noisy('#B5532F', '#C9734F', 10), .8),
    leaf=mat('daun', noisy('#4F7A4A', '#7D9E5A', 3), .5, bump=.2),
    red=mat('kap', flat('#C8321E'), .45),
    dark=mat('kabel', flat('#2A1A14'), .5),
)

# ---------------- diorama block ----------------
box('alas', (3.3, 2.8, .16), (0, .15, -.08), M['slab'], bevel=.01)
box('lantai', (3.2, 2.7, .02), (0, .15, .01), M['floor'], bevel=0)
# back wall with window opening x[-0.35,0.95] z[1.0,2.05]
WY = 1.45
for nm, sz, lc in [('d_bawah', (3.2, .1, 1.0), (0, WY, .5)), ('d_atas', (3.2, .1, 1.35), (0, WY, 2.725)),
                   ('d_kiri', (1.25, .1, 1.05), (-.975, WY, 1.525)), ('d_kanan', (.65, .1, 1.05), (1.275, WY, 1.525))]:
    box(nm, sz, lc, M['wall'], bevel=0)
box('lis', (3.2, .02, .75), (0, WY - .06, .375), M['wain'], bevel=0)
box('wall_l', (.1, 2.7, 3.4), (-1.6, .15, 1.7), M['brick'], bevel=0)
# window frame + mullions
for nm, sz, lc in [('k1', (1.36, .12, .06), (.3, WY - .01, 1.0)), ('k2', (1.36, .12, .06), (.3, WY - .01, 2.05)),
                   ('k3', (.06, .12, 1.1), (-.35, WY - .01, 1.525)), ('k4', (.06, .12, 1.1), (.95, WY - .01, 1.525)),
                   ('k5', (.04, .1, 1.05), (.3, WY - .01, 1.525)), ('k6', (1.3, .1, .04), (.3, WY - .01, 1.55))]:
    box(nm, sz, lc, M['teal'], bevel=.003)
# sky behind window (emissive gradient)
sky = bpy.data.materials.new('langit'); sky.use_nodes = True; nt = sky.node_tree
em = nt.nodes.new('ShaderNodeEmission'); gr = nt.nodes.new('ShaderNodeTexGradient'); tc = nt.nodes.new('ShaderNodeTexCoord')
mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value[2] = math.radians(90)
cr = nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color = hexc('#6C8FB0'); cr.color_ramp.elements[1].color = hexc('#F4A862')
nt.links.new(tc.outputs['Generated'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], gr.inputs['Vector'])
nt.links.new(gr.outputs['Fac'], cr.inputs['Fac']); nt.links.new(cr.outputs['Color'], em.inputs['Color'])
nt.links.new(em.outputs[0], nt.nodes['Material Output'].inputs['Surface'])
keyv(em.inputs['Strength'], [(1, .15), (T['sore'], .4), (T['sore'] + RAMP, 1.6)])
bpy.ops.mesh.primitive_plane_add(size=1, location=(.3, WY + .9, 1.5), rotation=(math.radians(90), 0, 0))
sp = bpy.context.object; sp.scale = (3, 2.4, 1); sp.data.materials.append(sky)

# shelf + framed logo on brick wall / back wall
box('rak', (.32, .9, .03), (-1.4, .4, 1.55), M['chair'])
fr = box('bingkai', (.5, .03, .4), (-.95, WY - .07, 1.6), M['chair'])
lg = bpy.data.materials.new('logo'); lg.use_nodes = True; n2 = lg.node_tree; pb = n2.nodes['Principled BSDF']
im = n2.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(os.path.join(HERE, '..', 'logo', 'logo-full.png'))
n2.links.new(im.outputs['Color'], pb.inputs['Base Color']); pb.inputs['Roughness'].default_value = .8
bpy.ops.mesh.primitive_plane_add(size=1, location=(-.95, WY - .09, 1.6), rotation=(math.radians(90), 0, 0))
lgp = bpy.context.object; lgp.scale = (.44, .34, 1); lgp.data.materials.append(lg)
bpy.ops.object.transform_apply(scale=True)
for f in lgp.data.uv_layers.active.data: f.uv = ((f.uv[0] - .5) * .82 + .5, (f.uv[1] - .5) * .62 + .5)

# ---------------- furniture ----------------
TZ = .74
cyl('meja_atas', .46, .04, (0, .1, TZ), M['table'], 64); cyl('meja_kaki', .04, .7, (0, .1, .37), M['chair']); cyl('meja_alas', .22, .03, (0, .1, .03), M['chair'])
for x in (-.36, .36):
    box('kursi_dudukan', (.4, .38, .04), (x, .84, .46), M['chair']); box('kursi_sandaran', (.4, .04, .5), (x, 1.02, .72), M['chair'])
    for dx in (-.16, .16):
        for dy in (-.16, .16): box('kursi_kaki', (.03, .03, .45), (x + dx, .84 + dy, .225), M['chair'], bevel=0)

# laptop (Utas), angled
lap = bpy.data.objects.new('laptop', None); S.collection.objects.link(lap); lap.location = (-.32, .36, TZ + .02); lap.rotation_euler = (0, 0, math.radians(180 - 8))
b1 = box('lap_base', (.34, .23, .012), (0, 0, .006), M['alu']); b1.parent = lap
lid = bpy.data.objects.new('lap_lid', None); S.collection.objects.link(lid); lid.parent = lap; lid.location = (0, .115, .012); lid.rotation_euler = (math.radians(-12), 0, 0)
b2 = box('lap_tutup', (.34, .008, .23), (0, 0, .115), M['alu']); b2.parent = lid
scr = bpy.data.materials.new('layar'); scr.use_nodes = True; ns = scr.node_tree
e2 = ns.nodes.new('ShaderNodeEmission'); bt = ns.nodes.new('ShaderNodeTexBrick'); bt.inputs['Scale'].default_value = 9
bt.inputs['Color1'].default_value = hexc('#EAF1F4'); bt.inputs['Color2'].default_value = hexc('#DCE6EA'); bt.inputs['Mortar'].default_value = hexc('#9FB3BD')
bt.inputs['Mortar Size'].default_value = .03; ns.links.new(bt.outputs['Color'], e2.inputs['Color'])
ns.links.new(e2.outputs[0], ns.nodes['Material Output'].inputs['Surface'])
keyv(e2.inputs['Strength'], [(1, 0), (T['praktis'], 0), (T['praktis'] + 6, 2.5)])
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, -.0045, .118), rotation=(math.radians(90), 0, 0))
sc = bpy.context.object; sc.scale = (.31, .2, 1); sc.parent = lid; sc.data.materials.append(scr)
dot = cyl('logo_lid', .02, .002, (0, .0045, .12), M['red'], 24); dot.rotation_euler = (math.radians(90), 0, 0); dot.parent = lid

# paper stack (Sulam) — falls in, sheet by sheet
PAPERS = []
for i in range(16):
    p = box('kertas%02d' % i, (.21, .297, .003), (0, 0, 0), M['paper'], bevel=0)
    fx, fy, fz = .2 + random.uniform(-.012, .012), .3 + random.uniform(-.012, .012), TZ + .022 + i * .0042
    rz = math.radians(random.uniform(-9, 9))
    st = T['kertas'] + i * 1.6
    key(p, 'location', [(1, (fx, fy, fz + .9)), (st, (fx, fy, fz + .9)), (st + 7, (fx, fy, fz))])
    key(p, 'rotation_euler', [(st, (math.radians(random.uniform(-25, 25)), 0, rz + .6)), (st + 7, (0, 0, rz))])
    key(p, 'hide_render', [(1, True), (st - 1, True), (st, False)], interp='CONSTANT')
    PAPERS.append(p)
loose = box('kertas_lepas', (.21, .297, .003), (.05, -.2, TZ + .022), M['paper'], (0, 0, math.radians(22)), bevel=0)
key(loose, 'hide_render', [(1, True), (T['kertas'] + 26, True), (T['kertas'] + 27, False)])
pen = cyl('pena', .006, .15, (.12, -.16, TZ + .03), M['red'], 12); pen.rotation_euler = (0, math.radians(90), math.radians(40))

# book "Jatuh." lying on table
bk = bpy.data.materials.new('buku'); bk.use_nodes = True; nb = bk.node_tree; pbb = nb.nodes['Principled BSDF']
ib = nb.nodes.new('ShaderNodeTexImage'); ib.image = bpy.data.images.load(A('buku-depan.png')); nb.links.new(ib.outputs['Color'], pbb.inputs['Base Color'])
book = box('buku_blok', (.148, .21, .012), (-.12, -.27, TZ + .028), M['paper'], (0, 0, math.radians(-12)), bevel=.001)
bpy.ops.mesh.primitive_plane_add(size=1, location=(-.12, -.27, TZ + .0345), rotation=(0, 0, math.radians(-12)))
bc = bpy.context.object; bc.scale = (.148, .21, 1); bc.data.materials.append(bk)

# cups + steam
STEAMS = []
for nm, x, y in [('cangkir_utas', -.02, -.12), ('cangkir_sulam', .4, -.12)]:
    c = cyl(nm, .042, .085, (x, y, TZ + .0625), M['cup'], 40); sol = c.modifiers.new('s', 'SOLIDIFY'); sol.thickness = .005
    cyl(nm + '_kopi', .039, .002, (x, y, TZ + .095), M['coffee'], 40)
    cyl(nm + '_tatakan', .07, .008, (x, y, TZ + .024), M['cup'], 48)
    bpy.ops.mesh.primitive_torus_add(major_radius=.022, minor_radius=.006, location=(x + .05, y, TZ + .065), rotation=(math.radians(90), 0, 0))
    h = bpy.context.object; h.data.materials.append(M['cup'])
    STEAMS.append((x, y))
vm = bpy.data.materials.new('uap'); vm.use_nodes = True; nv = vm.node_tree; Nn = nv.nodes; Lk = nv.links.new
Nn.remove(Nn['Principled BSDF']); pv = Nn.new('ShaderNodeVolumePrincipled'); pv.inputs['Color'].default_value = hexc('#FFFFFF')
tco = Nn.new('ShaderNodeTexCoord'); mpp = Nn.new('ShaderNodeMapping'); Lk(tco.outputs['Object'], mpp.inputs['Vector'])
keyv(mpp.inputs['Location'], [(1, (0, 0, 0)), (END, (0, 0, -1.6))])
nz = Nn.new('ShaderNodeTexNoise'); nz.noise_dimensions = '4D'; nz.inputs['Scale'].default_value = 6; nz.inputs['Detail'].default_value = 4
keyv(nz.inputs['W'], [(1, 0), (END, 3)]); Lk(mpp.outputs['Vector'], nz.inputs['Vector'])
gr2 = Nn.new('ShaderNodeTexGradient'); gr2.gradient_type = 'SPHERICAL'; gm = Nn.new('ShaderNodeMapping'); gm.inputs['Scale'].default_value = (10, 10, 10)
Lk(tco.outputs['Object'], gm.inputs['Vector']); Lk(gm.outputs['Vector'], gr2.inputs['Vector'])
m1 = Nn.new('ShaderNodeMath'); m1.operation = 'MULTIPLY'; Lk(nz.outputs['Fac'], m1.inputs[0]); Lk(gr2.outputs['Fac'], m1.inputs[1])
cr2 = Nn.new('ShaderNodeMapRange'); cr2.inputs['From Min'].default_value = .05; cr2.inputs['From Max'].default_value = .35; Lk(m1.outputs[0], cr2.inputs['Value'])
m2 = Nn.new('ShaderNodeMath'); m2.operation = 'MULTIPLY'; Lk(cr2.outputs['Result'], m2.inputs[0])
keyv(m2.inputs[1], [(1, 0), (T['uap'], 0), (T['uap'] + RAMP, 40)])
Lk(m2.outputs[0], pv.inputs['Density']); Lk(pv.outputs[0], Nn['Material Output'].inputs['Volume'])
for x, y in STEAMS:
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.1, location=(x, y, TZ + .2)); st = bpy.context.object; st.scale = (.5, .5, 1.8); st.location.z = TZ + .27; st.data.materials.append(vm)

# pendant lamp
shade = cyl('kap_lampu', .17, .16, (0, .1, 1.9), M['red'], 48, r2=.035)
sol = shade.modifiers.new('s', 'SOLIDIFY'); sol.thickness = .006
cyl('kabel', .004, 1.0, (0, .1, 2.48), M['dark'], 8)
bulb = bpy.data.materials.new('bohlam'); bulb.use_nodes = True; nb2 = bulb.node_tree
e3 = nb2.nodes.new('ShaderNodeEmission'); e3.inputs['Color'].default_value = hexc('#FFD08A'); nb2.links.new(e3.outputs[0], nb2.nodes['Material Output'].inputs['Surface'])
keyv(e3.inputs['Strength'], [(1, 0), (T['praktis'], 0), (T['praktis'] + 6, 30)])
bpy.ops.mesh.primitive_uv_sphere_add(radius=.04, location=(0, .1, 1.81)); bpy.context.object.data.materials.append(bulb)

# plants with instance scattering
def plant(loc, pot_r, bush_r, n):
    cyl('pot', pot_r, pot_r * 1.6, (loc[0], loc[1], loc[2] + pot_r * .8), M['pot'], 32, r2=pot_r * .75)
    c = Vector((loc[0], loc[1], loc[2] + pot_r * 1.6 + bush_r * .85))
    bm = bmesh.new(); L = bush_r * .32
    for i in range(n):
        v = Vector((random.gauss(0, 1), random.gauss(0, 1), abs(random.gauss(0, 1)) * .9 + .1)).normalized()
        p = c + v * bush_r * random.uniform(.55, 1.0)
        t = v.cross(Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1)))).normalized()
        b2 = v.cross(t).normalized(); l = L * random.uniform(.6, 1.2)
        q = [bm.verts.new(x) for x in (p - t * l * .5, p + b2 * l * .22, p + t * l * .5 + v * l * .15, p - b2 * l * .22)]
        bm.faces.new(q)
    me = bpy.data.meshes.new('daun'); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('daun', me); S.collection.objects.link(o); me.materials.append(M['leaf'])
    sol = o.modifiers.new('s', 'SOLIDIFY'); sol.thickness = .002
    return o
plant((1.15, 1.05, 0), .16, .32, 900)
plant((-1.4, .2, 1.565), .06, .1, 160)
plant((-1.4, .6, 1.565), .05, .09, 140)

# ---------------- characters (busts behind table, billboard to camera) ----------------
cd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cd); S.collection.objects.link(cam); S.camera = cam
V = Vector
def vis(objs, pairs):
    for o in objs:
        for fr, v in pairs:
            o.hide_render = v; o.keyframe_insert('hide_render', frame=fr)
        for fc in o.animation_data.action.fcurves:
            for k in fc.keyframe_points: k.interpolation = 'CONSTANT'
def char(who, pose, x, name, show):
    before = set(bpy.data.objects)
    root = chars3d.build(who, pose, (x, .8, 0), 0, name)
    objs = [o for o in bpy.data.objects if o not in before and o.type != 'EMPTY']
    vis(objs, [(1, show[0]), (T['senyum'] - 1, show[0]), (T['senyum'], show[1])])
    k0 = T['karakter'] + (0 if who == 'utas' else 6)
    key(root, 'scale', [(1, (.001,) * 3), (k0, (.001,) * 3), (k0 + 8, (1.08,) * 3), (k0 + 13, (.97,) * 3), (k0 + 17, (1, 1, 1))])
    return root
seat = dict(pelvis=V((0, -.02, .5)), foot_L=V((-.11, -.42, .04)), foot_R=V((.11, -.38, .04)), knee_L=V((0, -1, .6)), knee_R=V((0, -1, .6)))
u1 = char('utas', dict(seat, lean=.22, expr='fokus', hand_L=V((-.08, -.42, .79)), hand_R=V((.08, -.42, .79)), elbow_L=V((-1, .4, -.5)), elbow_R=V((1, .4, -.5)),
                       curl_L=.45, curl_R=.45, head_pitch=.28), -.34, 'utas_a', (False, True))
u2 = char('utas', dict(seat, lean=-.04, expr='senang', hand_L=V((-.06, -.42, .79)), hand_R=V((.26, -.12, 1.3)), elbow_R=V((1, .2, -.3)), elbow_L=V((-1, .4, -.5)),
                       grip_R=True, head_pitch=-.08, head_yaw=.15), -.34, 'utas_b', (True, False))
s1 = char('sulam', dict(seat, lean=.15, expr='membaca', no_bag=True, hand_L=V((-.16, -.46, .8)), hand_R=V((.05, -.42, .86)), elbow_L=V((-1, .3, -.5)), elbow_R=V((1, .2, -.6)),
                        head_pitch=.3, head_yaw=.12), .36, 'sulam_a', (False, True))
s2 = char('sulam', dict(seat, lean=0, expr='tertawa', no_bag=True, hand_L=V((-.16, -.46, .8)), hand_R=V((.1, -.22, 1.0)), elbow_R=V((.6, 0, -1)), elbow_L=V((-1, .3, -.5)),
                        curl_R=.7, head_pitch=-.1, head_yaw=-.15), .36, 'sulam_b', (True, False))
# held sheet for Sulam (reading)
held = box('kertas_dipegang', (.21, .003, .297), (.36 + .03, .8 - .43, .9), M['paper'], (math.radians(-55), 0, math.radians(-8)), bevel=0)
vis([held], [(1, True), (T['karakter'] + 6, True), (T['karakter'] + 18, False), (T['senyum'], True)])
# subtle life: Utas head bob while typing, Sulam head reads left->right
hu = bpy.data.objects['utas_a_kepala']; hs = bpy.data.objects['sulam_a_kepala']
for f in range(T['karakter'] + 18, T['senyum'], 12):
    hu.rotation_euler[0] = .22 + .05 * math.sin(f * .7); hu.keyframe_insert('rotation_euler', index=0, frame=f)
    hs.rotation_euler[2] = .12 + .12 * math.sin(f * .09); hs.keyframe_insert('rotation_euler', index=2, frame=f)
# ---------------- lights ----------------
def light(name, kind, loc, rot, col, pairs, size=None):
    L = bpy.data.lights.new(name, kind); L.color = col[:3]
    if size: (setattr(L, 'size', size) if kind == 'AREA' else setattr(L, 'shadow_soft_size', size))
    o = bpy.data.objects.new(name, L); S.collection.objects.link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    for fr, v in pairs: L.energy = v; L.keyframe_insert('energy', frame=fr)
    return L
light('softbox', 'AREA', (-1.6, -2.2, 2.6), (55, 0, -35), hexc('#FFF1DE'), [(1, 0)] + ramp('softbox', 0, 260) + [(T['sore'], 260), (T['sore'] + RAMP, 90)], size=2.2)
light('lampu', 'POINT', (0, .1, 1.78), (0, 0, 0), hexc('#FFC877'), [(1, 0), (T['praktis'], 0), (T['praktis'] + 6, 55)], size=.05).shadow_soft_size = .05
lt = light('layar_glow', 'AREA', (-.32, .27, TZ + .16), (-80, 0, -8), hexc('#CFE6F2'), [(1, 0), (T['praktis'], 0), (T['praktis'] + 6, 6)], size=.3)
light('matahari', 'SUN', (0, 3, 3), (-62, 0, 165), hexc('#FFB067'), [(1, 0), (T['sore'], 0), (T['sore'] + RAMP, 4.5)]).angle = math.radians(3)
wd = bpy.data.worlds.new('w'); S.world = wd; wd.use_nodes = True; bg = wd.node_tree.nodes['Background']
bg.inputs['Color'].default_value = hexc('#1C2B2E')
keyv(bg.inputs['Strength'], [(1, 1.0), (T['softbox'], 1.0), (T['softbox'] + RAMP, .35)])
keyv(bg.inputs['Color'], [(1, hexc('#D9D6D0')), (T['softbox'], hexc('#D9D6D0')), (T['softbox'] + RAMP, hexc('#1C2B2E'))])

# ---------------- camera ----------------
tgt = bpy.data.objects.new('fokus', None); S.collection.objects.link(tgt); tgt.location = (0, .15, .9)
tc_ = cam.constraints.new('TRACK_TO'); tc_.target = tgt; tc_.track_axis = 'TRACK_NEGATIVE_Z'; tc_.up_axis = 'UP_Y'
cd.lens = 38; cd.dof.use_dof = True; cd.dof.focus_object = tgt
key(cam, 'location', [(1, (1.35, -3.05, 1.6)), (400, (-.85, -3.0, 1.4)), (480, (-.45, -2.1, 1.25))])
key(tgt, 'location', [(1, (0, .45, 1.2)), (400, (0, .45, 1.1)), (480, (0, .5, 1.02))])
key(cd.dof, 'aperture_fstop', [(1, 64), (T['dof'], 64), (T['dof'] + RAMP, 1.1), (END, 1.1)])
# ---------------- bump layer ----------------
for sock, v in BUMPS: keyv(sock, [(1, 0), (T['bump'], 0), (T['bump'] + RAMP, v)])

# ---------------- render + grade ----------------
R = S.render; R.engine = 'BLENDER_EEVEE'; R.resolution_x, R.resolution_y = 1080, 1920
R.resolution_percentage = 100 if MODE == 'render' else 50
ee = S.eevee; ee.taa_render_samples = 16 if MODE == 'render' else 12
ee.use_gtao = True; ee.gtao_distance = .3; ee.use_soft_shadows = True; ee.shadow_cube_size = '1024'; ee.shadow_cascade_size = '2048'
ee.use_ssr = True; ee.volumetric_tile_size = '8'; ee.volumetric_samples = 32; ee.volumetric_end = 8
ee.use_bloom = False
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Punchy'; S.view_settings.exposure = -.25
S.use_nodes = True; ct = S.node_tree; rl = ct.nodes['Render Layers']; co = ct.nodes['Composite']
cb = ct.nodes.new('CompositorNodeColorBalance'); cb.correction_method = 'LIFT_GAMMA_GAIN'
cb.lift = (1.01, 1.0, .985); cb.gamma = (1.02, 1.0, .97); cb.gain = (1.04, 1.01, .96)
hs = ct.nodes.new('CompositorNodeHueSat'); hs.inputs['Saturation'].default_value = 1.05; hs.inputs['Value'].default_value = 1.02
gl = ct.nodes.new('CompositorNodeGlare'); gl.glare_type = 'FOG_GLOW'; gl.threshold = .85; gl.size = 7; gl.mix = -.75
mx = ct.nodes.new('CompositorNodeMixRGB'); ct.links.new(rl.outputs['Image'], gl.inputs['Image']); ct.links.new(gl.outputs['Image'], cb.inputs['Image']); ct.links.new(cb.outputs[0], hs.inputs['Image'])
ct.links.new(rl.outputs['Image'], mx.inputs[1]); ct.links.new(hs.outputs[0], mx.inputs[2]); ct.links.new(mx.outputs[0], co.inputs['Image'])
keyv(mx.inputs[0], [(1, 0), (T['grade'], 0), (T['grade'] + RAMP, 1)])
R.image_settings.file_format = 'PNG'; R.image_settings.color_mode = 'RGB'
R.use_overwrite = False; R.use_placeholder = True  # resume: skip frames already rendered
out = os.path.join(HERE, 'frames-kafe' if MODE == 'render' else 'preview-kafe'); os.makedirs(out, exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, 'kafe-utas-sulam.blend'))
if len(ARGV) > 1:
    for f in [int(x) for x in ARGV[1].split(',')]:
        S.frame_set(f); R.filepath = os.path.join(out, 'f%04d.png' % f); bpy.ops.render.render(write_still=True)
elif MODE == 'render':
    R.filepath = os.path.join(out, 'f'); bpy.ops.render.render(animation=True)
