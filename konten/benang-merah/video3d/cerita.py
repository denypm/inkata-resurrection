# "Seutas Benang di Hari Hujan" — cerita pendek Utas & Sulam di kafe miniatur (20 dtk, 9:16).
# blender -b -P cerita.py -- [preview|render] [frames]
import bpy, bmesh, math, os, sys, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import chars3d
from mathutils import Vector, Matrix

ARGV = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
MODE = ARGV[0] if ARGV else 'preview'
HERE = os.path.dirname(os.path.abspath(__file__))
FPS, END = 24, 480
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; S.render.fps = FPS; S.frame_start = 1; S.frame_end = END
V = Vector

# ---- alur (frame) ----
#  1  hujan di jendela, kamera turun ke meja; Utas menggigit pensil
#  76 lonceng pintu, Sulam masuk membawa dua cokelat panas
# 164 angin dari pintu menerbangkan kertas
# 262 benang merah lepas dari sweater Utas, menarik kertas kembali
# 340 saling pandang, tertawa; 376 mengetik bareng; 396 "Tugas selesai"
# 420 kamera mundur, lampu menghangat, teks penutup
K = dict(pintu=76, masuk=82, tiba=122, taruh=126, dorong=132, duduk=150, angin=164, terbang=168, melayang=206,
         benang=262, tarik=300, rapi=334, tawa=340, ketik=376, layar=388, selesai=398, balik=420)

def hexc(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple([x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1])

def key(obj, path, pairs, idx=-1, interp=None):
    for fr, v in pairs:
        if idx >= 0:
            getattr(obj, path)[idx] = v; obj.keyframe_insert(path, index=idx, frame=fr)
        else:
            setattr(obj, path, v); obj.keyframe_insert(path, frame=fr)
    if interp:
        ad = obj.animation_data if hasattr(obj, 'animation_data') else None
        if ad and ad.action:
            for fc in ad.action.fcurves:
                if fc.data_path == path:
                    for k in fc.keyframe_points: k.interpolation = interp

def keyv(sock, pairs):
    for fr, v in pairs:
        sock.default_value = v; sock.keyframe_insert('default_value', frame=fr)

def mat(name, build, rough=.6, metal=0, bump=.25, bscale=60):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; Lk = nt.links.new
    pb = N['Principled BSDF']
    pb.inputs['Roughness'].default_value = rough; pb.inputs['Metallic'].default_value = metal
    col = build(nt, pb)
    if col is not None: Lk(col, pb.inputs['Base Color'])
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = bscale; nz.inputs['Detail'].default_value = 8
    bp = N.new('ShaderNodeBump'); bp.inputs['Distance'].default_value = .01; bp.inputs['Strength'].default_value = bump
    Lk(nz.outputs['Fac'], bp.inputs['Height']); Lk(bp.outputs['Normal'], pb.inputs['Normal'])
    rv = N.new('ShaderNodeMapRange'); rv.inputs['To Min'].default_value = rough * .7; rv.inputs['To Max'].default_value = min(1, rough * 1.3)
    Lk(nz.outputs['Fac'], rv.inputs['Value']); Lk(rv.outputs['Result'], pb.inputs['Roughness'])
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

def emis(name, col, strength):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = hexc(col); e.inputs['Strength'].default_value = strength
    nt.links.new(e.outputs[0], nt.nodes['Material Output'].inputs['Surface']); return m, e

def box(name, size, loc, m, rot=(0, 0, 0), bevel=.004, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        bv = o.modifiers.new('bv', 'BEVEL'); bv.width = bevel; bv.segments = 2
    o.data.materials.append(m)
    if parent: o.parent = parent
    return o

def cyl(name, r, h, loc, m, verts=48, r2=None, parent=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=verts, location=loc)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r2, depth=h, vertices=verts, location=loc)
    o = bpy.context.object; o.name = name; bpy.ops.object.shade_smooth(); o.data.materials.append(m)
    if parent: o.parent = parent
    return o

def empty(name, loc=(0, 0, 0)):
    o = bpy.data.objects.new(name, None); S.collection.objects.link(o); o.location = loc; return o

def show(objs, a, b=None):
    """visible only for frames a <= f < b"""
    for o in objs:
        pts = [(1, a > 1), (a, False)] + ([(b, True)] if b else [])
        for fr, v in pts:
            o.hide_render = v; o.hide_viewport = v
            o.keyframe_insert('hide_render', frame=fr); o.keyframe_insert('hide_viewport', frame=fr)
        for fc in o.animation_data.action.fcurves:
            for k in fc.keyframe_points: k.interpolation = 'CONSTANT'

def stepped(o, path):
    for fc in o.animation_data.action.fcurves:
        if fc.data_path == path:
            for k in fc.keyframe_points: k.interpolation = 'CONSTANT'

# ---------------- materials ----------------
M = dict(
    slab=mat('slab', wood('#5A3A26', '#7A5236', 6), .7),
    floor=mat('tegel', tiles('#C9573E', '#EFE3CC', None, 7), .35, bump=.15),
    wall=mat('dinding', noisy('#EFE5D3', '#E2D4BC', 4), .9, bump=.35, bscale=90),
    wain=mat('lis', flat('#7D8E72'), .6),
    brick=mat('bata', tiles('#B45A3C', '#C9734F', '#E6D8C2', 4, True), .85, bump=.5),
    table=mat('meja', wood('#8A5A3A', '#B07A4E', 4), .35),
    chair=mat('kursi', wood('#3E2A1E', '#5A3E2A', 6), .5),
    door=mat('daun_pintu', wood('#6B4A30', '#8A6242', 5), .55),
    teal=mat('kusen', flat('#1F4D45'), .5),
    brass=mat('kuningan', flat('#C9A04A'), .25, metal=1, bump=.05),
    alu=mat('laptop', flat('#B8BCC2'), .3, metal=.9, bump=.05),
    paper=mat('kertas', noisy('#F7F3EA', '#EDE6D6', 30), .9, bump=.1, bscale=200),
    mug=mat('mug', flat('#F4EDE0'), .2, bump=.03),
    choco=mat('cokelat', flat('#5A2E1C'), .15, bump=0),
    mallow=mat('marshmallow', flat('#FFF8F0'), .6, bump=.1),
    pot=mat('pot', noisy('#B5532F', '#C9734F', 10), .8),
    leaf=mat('daun', noisy('#4F7A4A', '#7D9E5A', 3), .5, bump=.2),
    red=mat('kap', flat('#C8321E'), .45),
    dark=mat('kabel', flat('#2A1A14'), .5),
    street=mat('jalan', noisy('#4A5258', '#5E676D', 12), .15, bump=.2),
)

# ---------------- diorama block ----------------
box('alas', (3.3, 2.8, .16), (0, .15, -.08), M['slab'], bevel=.01)
box('lantai', (3.2, 2.7, .02), (0, .15, .01), M['floor'], bevel=0)
WY = 1.45
# back wall: window x[-1.0, .2] z[1.0, 2.1], door x[.62, 1.38] z[0, 2.1]
for nm, x0, x1, z0, z1 in [('d_bawah', -1.6, .62, 0, 1.0), ('d_kiri', -1.6, -1.0, 1.0, 2.1), ('d_tengah', .2, .62, 1.0, 2.1),
                           ('d_kanan', 1.38, 1.6, 0, 2.1), ('d_atas', -1.6, 1.6, 2.1, 3.4)]:
    box(nm, (x1 - x0, .1, z1 - z0), ((x0 + x1) / 2, WY, (z0 + z1) / 2), M['wall'], bevel=0)
box('lis', (2.22, .02, .75), (-.49, WY - .06, .375), M['wain'], bevel=0)
box('lis2', (.22, .02, .75), (1.49, WY - .06, .375), M['wain'], bevel=0)
box('wall_l', (.1, 2.7, 3.4), (-1.6, .15, 1.7), M['brick'], bevel=0)
for nm, sz, lc in [('k1', (1.26, .12, .06), (-.4, WY - .01, 1.0)), ('k2', (1.26, .12, .06), (-.4, WY - .01, 2.1)),
                   ('k3', (.06, .12, 1.16), (-1.0, WY - .01, 1.55)), ('k4', (.06, .12, 1.16), (.2, WY - .01, 1.55)),
                   ('k5', (.04, .1, 1.1), (-.4, WY - .01, 1.55)), ('k6', (1.2, .1, .04), (-.4, WY - .01, 1.6)),
                   ('kp1', (.06, .14, 2.13), (.62, WY - .01, 1.065)), ('kp2', (.06, .14, 2.13), (1.38, WY - .01, 1.065)),
                   ('kp3', (.82, .14, .06), (1.0, WY - .01, 2.13))]:
    box(nm, sz, lc, M['teal'], bevel=.003)
# window sill
box('ambang', (1.32, .16, .03), (-.4, WY - .09, .985), M['teal'])

# rainy sky + animated rain streaks (one emissive plane behind window & door)
sky = bpy.data.materials.new('langit_hujan'); sky.use_nodes = True; nt = sky.node_tree; Nn = nt.nodes; Lk = nt.links.new
em = Nn.new('ShaderNodeEmission'); tc = Nn.new('ShaderNodeTexCoord')
gm = Nn.new('ShaderNodeMapping'); gm.inputs['Rotation'].default_value[2] = math.radians(90)
gr = Nn.new('ShaderNodeTexGradient'); cr = Nn.new('ShaderNodeValToRGB')
cr.color_ramp.elements[0].color = hexc('#8C9BA8'); cr.color_ramp.elements[1].color = hexc('#4F6377')
Lk(tc.outputs['Generated'], gm.inputs['Vector']); Lk(gm.outputs['Vector'], gr.inputs['Vector']); Lk(gr.outputs['Fac'], cr.inputs['Fac'])
rm = Nn.new('ShaderNodeMapping'); rm.inputs['Scale'].default_value = (140, 1.4, 1); rm.inputs['Rotation'].default_value[2] = math.radians(4)
Lk(tc.outputs['Object'], rm.inputs['Vector'])
keyv(rm.inputs['Location'], [(1, (0, 0, 0)), (END, (0, 46, 0))])
for fc in sky.node_tree.animation_data.action.fcurves:
    for k in fc.keyframe_points: k.interpolation = 'LINEAR'
rn = Nn.new('ShaderNodeTexNoise'); rn.inputs['Scale'].default_value = 1.0; rn.inputs['Detail'].default_value = 1
Lk(rm.outputs['Vector'], rn.inputs['Vector'])
rr = Nn.new('ShaderNodeMapRange'); rr.inputs['From Min'].default_value = .62; rr.inputs['From Max'].default_value = .75
Lk(rn.outputs['Fac'], rr.inputs['Value'])
mixc = Nn.new('ShaderNodeMixRGB'); mixc.inputs['Color2'].default_value = hexc('#E2EAF0')
Lk(rr.outputs['Result'], mixc.inputs['Fac']); Lk(cr.outputs['Color'], mixc.inputs['Color1']); Lk(mixc.outputs[0], em.inputs['Color'])
em.inputs['Strength'].default_value = 1.1
Lk(em.outputs[0], Nn['Material Output'].inputs['Surface'])
bpy.ops.mesh.primitive_plane_add(size=1, location=(.2, WY + .9, 1.5), rotation=(math.radians(90), 0, 0))
sp = bpy.context.object; sp.scale = (3.6, 3.2, 1); sp.data.materials.append(sky)
box('trotoar', (3.6, .9, .02), (.2, WY + .45, .0), M['street'], bevel=0)

# door: hinged on the right jamb, swings into the room
hinge = empty('engsel', (1.36, WY - .02, 0))
dl = box('pintu', (.72, .04, 2.06), (-.36, 0, 1.03), M['door'], parent=hinge)
gl_m, _ = emis('kaca_pintu', '#8FA3B5', .9)
box('kaca', (.44, .045, .7), (-.36, 0, 1.45), gl_m, bevel=0, parent=hinge)
box('gagang', (.03, .1, .03), (-.64, -.04, 1.0), M['brass'], parent=hinge)
key(hinge, 'rotation_euler', [(1, (0, 0, 0)), (K['pintu'], (0, 0, 0)), (K['pintu'] + 8, (0, 0, math.radians(80))),
                              (K['masuk'] + 40, (0, 0, math.radians(80))), (K['angin'], (0, 0, math.radians(84))),
                              (K['melayang'] + 20, (0, 0, math.radians(80))), (K['melayang'] + 30, (0, 0, 0))])
# bell above the door
bell_p = empty('lonceng_p', (1.0, WY - .1, 2.24))
cyl('lonceng_tali', .004, .08, (0, 0, -.04), M['dark'], 8, parent=bell_p)
cyl('lonceng', .045, .07, (0, 0, -.11), M['brass'], 24, r2=.018, parent=bell_p)
bp_keys = [(1, 0), (K['pintu'] + 2, 0)]
for i in range(10): bp_keys.append((K['pintu'] + 4 + i * 3, math.radians(28 * (-1) ** i * (.78 ** i))))
bp_keys += [(K['pintu'] + 36, 0), (K['angin'], 0), (K['angin'] + 3, math.radians(20)), (K['angin'] + 7, math.radians(-14)), (K['angin'] + 12, 0)]
key(bell_p, 'rotation_euler', bp_keys, idx=1)

# logo frame on brick wall + shelf with small plants
box('rak', (.32, .9, .03), (-1.4, .55, 1.55), M['chair'])
box('bingkai', (.03, .5, .4), (-1.53, -.35, 1.6), M['chair'])
lg = bpy.data.materials.new('logo'); lg.use_nodes = True; n2 = lg.node_tree; pbl = n2.nodes['Principled BSDF']
im = n2.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(os.path.join(HERE, '..', 'logo', 'logo-full.png'))
n2.links.new(im.outputs['Color'], pbl.inputs['Base Color']); pbl.inputs['Roughness'].default_value = .8
bpy.ops.mesh.primitive_plane_add(size=1, location=(-1.512, -.35, 1.6), rotation=(math.radians(90), 0, math.radians(90)))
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

# laptop (Utas): screen faces Utas; text appears at "selesai"
lap = empty('laptop', (-.32, .36, TZ + .02)); lap.rotation_euler = (0, 0, math.radians(180 - 8))
box('lap_base', (.34, .23, .012), (0, 0, .006), M['alu'], parent=lap)
lid = empty('lap_lid'); lid.parent = lap; lid.location = (0, .115, .012); lid.rotation_euler = (math.radians(-12), 0, 0)
box('lap_tutup', (.34, .008, .23), (0, 0, .115), M['alu'], parent=lid)
scr = bpy.data.materials.new('layar'); scr.use_nodes = True; ns = scr.node_tree
e2 = ns.nodes.new('ShaderNodeEmission'); e2.inputs['Strength'].default_value = 2.2
ti = ns.nodes.new('ShaderNodeTexImage'); ti.image = bpy.data.images.load(os.path.join(HERE, 'overlay-cerita', 'layar-naskah.png'))
ti2 = ns.nodes.new('ShaderNodeTexImage'); ti2.image = bpy.data.images.load(os.path.join(HERE, 'overlay-cerita', 'layar-selesai.png'))
mxs = ns.nodes.new('ShaderNodeMixRGB'); ns.links.new(ti.outputs['Color'], mxs.inputs['Color1']); ns.links.new(ti2.outputs['Color'], mxs.inputs['Color2'])
keyv(mxs.inputs['Fac'], [(1, 0), (K['selesai'], 0), (K['selesai'] + 4, 1)])
ns.links.new(mxs.outputs[0], e2.inputs['Color']); ns.links.new(e2.outputs[0], ns.nodes['Material Output'].inputs['Surface'])
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, -.0045, .118), rotation=(math.radians(90), 0, 0))
sc = bpy.context.object; sc.scale = (.31, .2, 1); sc.parent = lid; sc.data.materials.append(scr)
dot = cyl('logo_lid', .02, .002, (0, .0045, .12), M['red'], 24, parent=lid); dot.rotation_euler = (math.radians(90), 0, 0)

# paper stack: tall pile between them; the top sheets fly when the wind comes
STK = V((.1, .27, TZ + .022)); NP = 26; NFLY = 10
PAPERS = []
air = []
for i in range(NFLY):  # hover spots in front of / above the table, kept away from faces
    a = -1.0 + 2.0 * i / (NFLY - 1)
    air.append(V((.78 * a + random.uniform(-.05, .05), -.2 + .18 * math.cos(a * 1.6) + random.uniform(-.04, .04), 1.52 + .13 * math.sin(i * 1.7) + random.uniform(-.03, .03))))
air.sort(key=lambda p: p.x)
for i in range(NP):
    rz = math.radians(random.uniform(-6, 6))
    rest = V((STK.x + random.uniform(-.01, .01), STK.y + random.uniform(-.01, .01), STK.z + i * .0042))
    p = box('kertas%02d' % i, (.21, .297, .003), rest, M['paper'], (0, 0, rz), bevel=0)
    fly = i - (NP - NFLY)
    if fly < 0: continue
    j = NFLY - 1 - fly                       # top sheet flies first
    tgt = air[(j * 3) % NFLY]
    st = K['terbang'] + j * 1.5
    mid = rest.lerp(tgt, .5) + V((random.uniform(-.2, .2), -.15, .25))
    spin = (random.uniform(-1.3, 1.3), random.uniform(-.9, .9), rz + random.uniform(-2.2, 2.2))
    ks = [(1, rest), (st, rest), (st + 12, mid), (st + 30, tgt)]
    rs = [(1, (0, 0, rz)), (st, (0, 0, rz)), (st + 12, (spin[0] * 1.4, spin[1], spin[2] * .6)), (st + 30, spin)]
    # slow drift while floating, then freeze when the thread catches it
    for f in range(int(st + 36), K['benang'] + 8, 8):
        ph = f * .09 + i
        ks.append((f, tgt + V((.025 * math.sin(ph), .02 * math.cos(ph * .8), .03 * math.sin(ph * 1.3)))))
        rs.append((f, (spin[0] + .12 * math.sin(ph), spin[1] + .1 * math.cos(ph), spin[2] + .1 * math.sin(ph * .7))))
    hold = ks[-1][1]; ks.append((K['benang'] + 20, hold)); rs.append((K['benang'] + 20, rs[-1][1]))
    # pulled back by the thread, far end first, landing in order
    order = sorted(range(NFLY), key=lambda q: -air[q].x).index(air.index(tgt))
    b0 = K['tarik'] + order * 2.2
    ks += [(b0, hold), (b0 + 6, rest.lerp(hold, .35) + V((0, 0, .12))), (b0 + 10, rest + V((0, 0, .01))), (b0 + 12, rest)]
    rs += [(b0, rs[-1][1]), (b0 + 6, (.3, 0, rz + .4)), (b0 + 10, (0, 0, rz)), (b0 + 12, (0, 0, rz))]
    key(p, 'location', ks); key(p, 'rotation_euler', rs)
    PAPERS.append((p, tgt))
pen = cyl('pena', .006, .15, (.15, -.18, TZ + .028), M['red'], 12); pen.rotation_euler = (0, math.radians(90), math.radians(40))

# ---------------- mugs of hot chocolate ----------------
vm = bpy.data.materials.new('uap'); vm.use_nodes = True; nv = vm.node_tree; Nv = nv.nodes; Lv = nv.links.new
Nv.remove(Nv['Principled BSDF']); pv = Nv.new('ShaderNodeVolumePrincipled'); pv.inputs['Color'].default_value = hexc('#FFFFFF')
tco = Nv.new('ShaderNodeTexCoord'); mpp = Nv.new('ShaderNodeMapping'); Lv(tco.outputs['Object'], mpp.inputs['Vector'])
keyv(mpp.inputs['Location'], [(1, (0, 0, 0)), (END, (0, 0, -1.6))])
nz = Nv.new('ShaderNodeTexNoise'); nz.noise_dimensions = '4D'; nz.inputs['Scale'].default_value = 6; nz.inputs['Detail'].default_value = 4
keyv(nz.inputs['W'], [(1, 0), (END, 3)]); Lv(mpp.outputs['Vector'], nz.inputs['Vector'])
gr2 = Nv.new('ShaderNodeTexGradient'); gr2.gradient_type = 'SPHERICAL'; gmm = Nv.new('ShaderNodeMapping'); gmm.inputs['Scale'].default_value = (10, 10, 10)
Lv(tco.outputs['Object'], gmm.inputs['Vector']); Lv(gmm.outputs['Vector'], gr2.inputs['Vector'])
m1 = Nv.new('ShaderNodeMath'); m1.operation = 'MULTIPLY'; Lv(nz.outputs['Fac'], m1.inputs[0]); Lv(gr2.outputs['Fac'], m1.inputs[1])
cr2 = Nv.new('ShaderNodeMapRange'); cr2.inputs['From Min'].default_value = .05; cr2.inputs['From Max'].default_value = .35; Lv(m1.outputs[0], cr2.inputs['Value'])
m2 = Nv.new('ShaderNodeMath'); m2.operation = 'MULTIPLY'; m2.inputs[1].default_value = 34; Lv(cr2.outputs['Result'], m2.inputs[0])
Lv(m2.outputs[0], pv.inputs['Density']); Lv(pv.outputs[0], Nv['Material Output'].inputs['Volume'])

def mug(name):
    g = empty(name)
    c = cyl(name + '_badan', .04, .09, (0, 0, .045), M['mug'], 40, parent=g); sol = c.modifiers.new('s', 'SOLIDIFY'); sol.thickness = .005
    cyl(name + '_garis', .0405, .012, (0, 0, .06), M['red'], 40, parent=g)
    cyl(name + '_isi', .037, .002, (0, 0, .08), M['choco'], 40, parent=g)
    for k, (dx, dy) in enumerate([(.012, .008), (-.01, .012), (.002, -.013)]):
        box(name + '_mallow%d' % k, (.014, .014, .012), (dx, dy, .084), M['mallow'], (0, 0, k), bevel=.003, parent=g)
    bpy.ops.mesh.primitive_torus_add(major_radius=.022, minor_radius=.006, location=(.048, 0, .048), rotation=(math.radians(90), 0, 0))
    h = bpy.context.object; h.data.materials.append(M['mug']); h.parent = g
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.1, location=(0, 0, .25)); stm = bpy.context.object; stm.scale = (.45, .45, 1.6)
    stm.data.materials.append(vm); stm.parent = g
    return g
mug_u = mug('mug_utas'); mug_s = mug('mug_sulam')

# ---------------- pendant lamp ----------------
shade = cyl('kap_lampu', .17, .16, (0, .1, 1.9), M['red'], 48, r2=.035)
sol = shade.modifiers.new('s', 'SOLIDIFY'); sol.thickness = .006
cyl('kabel', .004, 1.0, (0, .1, 2.48), M['dark'], 8)
bulb, e3 = emis('bohlam', '#FFD08A', 22)
keyv(e3.inputs['Strength'], [(1, 22), (K['balik'], 22), (K['balik'] + 20, 45)])
bpy.ops.mesh.primitive_uv_sphere_add(radius=.04, location=(0, .1, 1.81)); bpy.context.object.data.materials.append(bulb)

def plant(loc, pot_r, bush_r, n):
    cyl('pot', pot_r, pot_r * 1.6, (loc[0], loc[1], loc[2] + pot_r * .8), M['pot'], 32, r2=pot_r * .75)
    c = V((loc[0], loc[1], loc[2] + pot_r * 1.6 + bush_r * .85))
    bm = bmesh.new(); L = bush_r * .32
    for i in range(n):
        v = V((random.gauss(0, 1), random.gauss(0, 1), abs(random.gauss(0, 1)) * .9 + .1)).normalized()
        p = c + v * bush_r * random.uniform(.55, 1.0)
        t = v.cross(V((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1)))).normalized()
        b2 = v.cross(t).normalized(); l = L * random.uniform(.6, 1.2)
        q = [bm.verts.new(x) for x in (p - t * l * .5, p + b2 * l * .22, p + t * l * .5 + v * l * .15, p - b2 * l * .22)]
        bm.faces.new(q)
    me = bpy.data.meshes.new('daun'); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('daun', me); S.collection.objects.link(o); me.materials.append(M['leaf'])
    sol = o.modifiers.new('s', 'SOLIDIFY'); sol.thickness = .002
plant((-1.25, 1.1, 0), .16, .32, 900)
plant((-1.4, .35, 1.565), .06, .1, 160)
plant((-1.4, .75, 1.565), .05, .09, 140)
# umbrella stand by the door (Sulam came in from the rain)
cyl('tempat_payung', .07, .32, (1.48, 1.1, .16), M['teal'], 24)

# ---------------- characters ----------------
def char(who, pose, loc, rot, name, a, b=None):
    before = set(bpy.data.objects)
    root = chars3d.build(who, pose, loc, rot, name)
    objs = [o for o in bpy.data.objects if o not in before and o.type != 'EMPTY']
    show(objs, a, b)
    return root

def pop(root, f, s0=1.0):
    key(root, 'scale', [(f - 1, (1, 1, 1)), (f, (s0 * 1.06, s0 * 1.06, s0 * .94)), (f + 4, (.98, .98, 1.03)), (f + 8, (1, 1, 1))])

seat = dict(pelvis=V((0, -.02, .5)), foot_L=V((-.11, -.42, .04)), foot_R=V((.11, -.38, .04)), knee_L=V((0, -1, .6)), knee_R=V((0, -1, .6)))
type_h = dict(hand_L=V((-.08, -.42, .79)), hand_R=V((.08, -.42, .79)), elbow_L=V((-1, .4, -.5)), elbow_R=V((1, .4, -.5)), curl_L=.45, curl_R=.45)
UL = (-.34, .8, 0); SL = (.36, .8, 0)
# Utas
uA = char('utas', dict(seat, lean=.12, expr='fokus', hand_L=V((-.08, -.42, .79)), elbow_L=V((-1, .4, -.5)), curl_L=.45,
                       hand_R=V((.1, -.27, .97)), elbow_R=V((1, -.2, -1)), grip_R=True, head_pitch=.16), UL, 0, 'utas_A', 1, K['angin'] + 2)
uB = char('utas', dict(seat, lean=-.08, expr='fokus', hand_L=V((-.3, -.22, 1.12)), hand_R=V((.3, -.22, 1.12)), elbow_L=V((-1, .2, -.4)), elbow_R=V((1, .2, -.4)),
                       curl_L=.1, curl_R=.1, head_pitch=-.3, head_yaw=.1), UL, 0, 'utas_B', K['angin'] + 2, K['benang'])
uC = char('utas', dict(seat, lean=.02, expr='fokus', hand_L=V((-.06, -.24, .86)), elbow_L=V((-1, .3, -.6)), curl_L=.5,
                       hand_R=V((.34, -.36, 1.08)), elbow_R=V((1, .2, -.5)), curl_R=.15, head_pitch=-.22, head_yaw=.28), UL, 0, 'utas_C', K['benang'], K['tawa'])
uD = char('utas', dict(seat, **type_h, lean=-.03, expr='senang', head_pitch=-.04, head_yaw=.42), UL, 0, 'utas_D', K['tawa'], K['ketik'])
uE = char('utas', dict(seat, **type_h, lean=.2, expr='senang', head_pitch=.26, head_yaw=.05), UL, 0, 'utas_E', K['ketik'], K['balik'])
uF = char('utas', dict(seat, lean=-.04, expr='senang', hand_L=V((-.06, -.42, .79)), hand_R=V((.26, -.12, 1.3)), elbow_R=V((1, .2, -.3)), elbow_L=V((-1, .4, -.5)),
                       grip_R=True, head_pitch=-.08, head_yaw=.25), UL, 0, 'utas_F', K['balik'])
for r, f in [(uB, K['angin'] + 2), (uC, K['benang']), (uD, K['tawa']), (uE, K['ketik']), (uF, K['balik'])]: pop(r, f)
# pencil chewed by Utas: from mouth to his right hand
bpy.context.view_layer.update()
hd = bpy.data.objects['utas_A_kepala']; ey = chars3d.P['mata_tinggi'] * chars3d.H - chars3d.P['dagu'] * chars3d.H
hd2 = chars3d.P['dalam_kepala'] * chars3d.H / 2
mouth = hd.matrix_world @ V((0, -hd2 * .9, ey - chars3d.H * .21))
handR = V(UL) + V((.1, -.27, .97))
pd = (handR - mouth).normalized()
pc = cyl('pensil_gigit', .007, (handR - mouth).length + .05, (mouth + handR) / 2 + pd * .02, chars3d.mat('pensil', chars3d.SK['pensil'], .5), 6)
pc.rotation_euler = pd.to_track_quat('Z', 'Y').to_euler()
tip = cyl('pensil_ujung', .007, .02, mouth - pd * .006, chars3d.mat('kayu', '#E8C89A', .6), 6, r2=.001)
tip.rotation_euler = (-pd).to_track_quat('Z', 'Y').to_euler()
show([pc, tip], 1, K['angin'] + 2)
key(hd, 'rotation_euler', [(f, (.1 + .03 * math.sin(f * .5), 0, .03 * math.sin(f * .13))) for f in range(1, K['dorong'], 6)] + [(K['dorong'] + 10, (.2, 0, .25)), (K['angin'], (.2, 0, .2))])

# Sulam: walks in from the door carrying two mugs
walk_path = [(K['masuk'], V((1.0, 1.28, 0))), (K['tiba'], V((.82, .2, 0)))]
wdir = walk_path[1][1] - walk_path[0][1]; WR = math.atan2(-wdir.x, wdir.y) + math.pi
carry = dict(hand_L=V((-.1, -.26, .96)), hand_R=V((.1, -.26, .96)), elbow_L=V((-1, .3, -.6)), elbow_R=V((1, .3, -.6)), curl_L=.6, curl_R=.6, head_pitch=.05)
sA = char('sulam', dict(carry, pelvis=V((0, 0, .66)), foot_L=V((-.08, -.16, .04)), foot_R=V((.08, .14, .06)), knee_L=V((0, -1, .2)), knee_R=V((0, -1, .2)), expr='senang', head_yaw=-.2),
          walk_path[0][1], WR, 'sulam_jalanA', K['masuk'], K['masuk'] + 1)
sB = char('sulam', dict(carry, pelvis=V((0, 0, .66)), foot_L=V((-.08, .14, .06)), foot_R=V((.08, -.16, .04)), knee_L=V((0, -1, .2)), knee_R=V((0, -1, .2)), expr='senang', head_yaw=-.2),
          walk_path[0][1], WR, 'sulam_jalanB', K['masuk'] + 1, K['masuk'] + 2)
# re-key walk visibility: alternate every 5 frames, plus a little bounce
walkers = [o for o in bpy.data.objects if o.name.startswith(('sulam_jalanA_', 'sulam_jalanB_')) and o.type != 'EMPTY']
for o in walkers:
    o.animation_data_clear()
    isA = o.name.startswith('sulam_jalanA')
    pts = [(1, True)]
    for i, f in enumerate(range(K['masuk'], K['tiba'], 5)): pts.append((f, (i % 2 == 0) != isA))
    pts.append((K['tiba'], True))
    for fr, v in pts:
        o.hide_render = v; o.hide_viewport = v; o.keyframe_insert('hide_render', frame=fr); o.keyframe_insert('hide_viewport', frame=fr)
    for fc in o.animation_data.action.fcurves:
        for k in fc.keyframe_points: k.interpolation = 'CONSTANT'
for r in (sA, sB):
    pts = []
    for f in range(K['masuk'], K['tiba'] + 1, 5):
        t = (f - K['masuk']) / (K['tiba'] - K['masuk'])
        pts.append((f, walk_path[0][1].lerp(walk_path[1][1], t) + V((0, 0, .015 * ((f // 5) % 2)))))
    key(r, 'location', pts)
# standing at the table, setting Utas' mug down (faces -x)
SR_ = -math.pi / 2; SP = V((.82, .14, 0))
def to_local(w, base=SP, rz=SR_):
    d = V(w) - base; c, s = math.cos(-rz), math.sin(-rz); return V((d.x * c - d.y * s, d.x * s + d.y * c, d.z))
PUT = V((.5, .0, TZ + .02))
sC = char('sulam', dict(hand_R=to_local(PUT + V((.0, .045, .05))), elbow_R=V((1, .3, -.6)), curl_R=.6,
                        hand_L=V((-.1, -.24, .98)), elbow_L=V((-1, .3, -.6)), curl_L=.6, lean=.18, head_pitch=.2, expr='senang', pelvis=V((0, 0, .7))),
          SP, SR_, 'sulam_taruh', K['tiba'], K['duduk'])
pop(sC, K['tiba'])
# seated with her own mug, startled, laughing, pointing at the screen
sD = char('sulam', dict(seat, lean=.08, expr='senang', no_bag=True, hand_L=V((-.06, -.56, .84)), hand_R=V((.07, -.56, .84)), elbow_L=V((-1, .3, -.5)), elbow_R=V((1, .3, -.5)),
                        curl_L=.6, curl_R=.6, head_pitch=.05, head_yaw=-.3), SL, 0, 'sulam_duduk', K['duduk'], K['angin'] + 2)
sE = char('sulam', dict(seat, lean=-.1, expr='membaca', no_bag=True, hand_L=V((-.26, -.2, 1.1)), hand_R=V((.24, -.24, 1.14)), elbow_L=V((-1, .2, -.4)), elbow_R=V((1, .2, -.4)),
                        curl_L=.1, curl_R=.1, head_pitch=-.32, head_yaw=-.1), SL, 0, 'sulam_kaget', K['angin'] + 2, K['tawa'])
sF = char('sulam', dict(seat, lean=0, expr='tertawa', no_bag=True, hand_L=V((-.16, -.46, .8)), hand_R=V((.1, -.22, 1.0)), elbow_R=V((.6, 0, -1)), elbow_L=V((-1, .3, -.5)),
                        curl_R=.7, head_pitch=-.06, head_yaw=-.42), SL, 0, 'sulam_tawa', K['tawa'], K['ketik'])
sG = char('sulam', dict(seat, lean=.16, expr='senang', no_bag=True, hand_L=V((-.06, -.56, .84)), elbow_L=V((-1, .3, -.5)), curl_L=.6,
                        hand_R=V((-.36, -.5, .96)), elbow_R=V((1, .1, -.8)), curl_R=.2, head_pitch=.18, head_yaw=-.4), SL, 0, 'sulam_tunjuk', K['ketik'], K['balik'])
sH = char('sulam', dict(seat, lean=0, expr='tertawa', no_bag=True, hand_L=V((-.24, -.3, 1.18)), hand_R=V((.24, -.3, 1.18)), elbow_L=V((-1, .2, -.4)), elbow_R=V((1, .2, -.4)),
                        curl_L=.1, curl_R=.1, head_pitch=-.08, head_yaw=-.25), SL, 0, 'sulam_sorak', K['balik'])
for r, f in [(sD, K['duduk']), (sE, K['angin'] + 2), (sF, K['tawa']), (sG, K['ketik']), (sH, K['balik'])]: pop(r, f)

# mugs: carried -> Utas' mug set down & pushed across; Sulam's mug to her place when she sits
def carried(local_hand, f):
    t = min(max((f - K['masuk']) / (K['tiba'] - K['masuk']), 0), 1)
    base = walk_path[0][1].lerp(walk_path[1][1], t) + V((0, 0, .015 * ((f // 5) % 2)))
    c, s = math.cos(WR), math.sin(WR); l = local_hand + V((0, -.05, -.05))
    return base + V((l.x * c - l.y * s, l.x * s + l.y * c, l.z))
def world_of(local, base=SP, rz=SR_):
    c, s = math.cos(rz), math.sin(rz); return base + V((local.x * c - local.y * s, local.x * s + local.y * c, local.z))
UM = V((-.1, -.14, TZ + .02)); SMG = V((.42, .2, TZ + .02))
mu = [(1, V((1.0, 1.9, -1)))]
mu += [(f, carried(V((.1, -.26, .96)), f)) for f in range(K['masuk'], K['tiba'] + 1, 5)]
mu += [(K['tiba'] + 2, PUT + V((0, 0, .05))), (K['taruh'] + 2, PUT), (K['dorong'], PUT), (K['dorong'] + 14, UM)]
ms = [(1, V((1.0, 1.9, -1)))]
ms += [(f, carried(V((-.1, -.26, .96)), f)) for f in range(K['masuk'], K['tiba'] + 1, 5)]
ms += [(K['tiba'] + 1, world_of(V((-.1, -.29, .91)))), (K['duduk'] - 1, world_of(V((-.1, -.29, .91)))), (K['duduk'], SMG)]
key(mug_u, 'location', mu); key(mug_s, 'location', ms)
stepped(mug_s, 'location')
for fc in mug_u.animation_data.action.fcurves:
    for kp in fc.keyframe_points:
        if kp.co.x <= K['tiba']: kp.interpolation = 'LINEAR'
key(mug_u, 'rotation_euler', [(K['dorong'], (0, 0, 0)), (K['dorong'] + 14, (0, 0, math.radians(-40)))], idx=-1)

# ---------------- the red thread ----------------
chest = V(UL) + V((.04, -.02 - .12, .82))
pts = [chest, chest + V((.12, -.38, .12))]
order = sorted(range(len(PAPERS)), key=lambda q: PAPERS[q][1].x)
for q in order: pts.append(PAPERS[q][1] + V((0, -.02, 0)))
cu = bpy.data.curves.new('benang_merah', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .0045; cu.bevel_resolution = 3
spl = cu.splines.new('NURBS'); spl.points.add(len(pts) - 1)
for i, p in enumerate(pts): spl.points[i].co = (p.x, p.y, p.z, 1)
spl.order_u = 3; spl.use_endpoint_u = True; spl.resolution_u = 24
th_m, th_e = emis('benang_bercahaya', '#E8402A', 1.5)
th = bpy.data.objects.new('benang_merah', cu); S.collection.objects.link(th); cu.materials.append(th_m)
key(cu, 'bevel_factor_end', [(1, 0), (K['benang'], 0), (K['benang'] + 34, 1), (K['tarik'], 1), (K['tarik'] + 30, 0)])
keyv(th_e.inputs['Strength'], [(K['benang'], 6), (K['benang'] + 34, 2.5), (K['tarik'], 4)])
# ribbon tying the stack, popped in once the sheets are back
bpy.ops.mesh.primitive_torus_add(major_radius=1, minor_radius=.04, location=(STK.x, STK.y, STK.z + NP * .0021))
rib = bpy.context.object; rib.data.materials.append(M['red'])
key(rib, 'scale', [(1, (0, 0, 0)), (K['rapi'], (0, 0, 0)), (K['rapi'] + 6, (.124, .17, .5)), (K['rapi'] + 10, (.112, .155, .35))])
bpy.ops.mesh.primitive_torus_add(major_radius=.022, minor_radius=.005, location=(STK.x + .02, STK.y - .155, STK.z + NP * .0042 + .004), rotation=(math.radians(90), 0, 0))
bow = bpy.context.object; bow.data.materials.append(M['red'])
key(bow, 'scale', [(1, (0, 0, 0)), (K['rapi'] + 4, (0, 0, 0)), (K['rapi'] + 10, (1.2, 1.2, 1.2)), (K['rapi'] + 13, (1, 1, 1))])
# glints along the thread while it flies
spk, _ = emis('kilau', '#FFE1A8', 18)
for i in range(18):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=.007, subdivisions=1, location=pts[2 + (i % (len(pts) - 2))] + V((random.uniform(-.05, .05), random.uniform(-.04, .04), random.uniform(-.05, .05))))
    o = bpy.context.object; o.data.materials.append(spk)
    f0 = K['benang'] + 6 + i * 1.6
    key(o, 'scale', [(1, (0, 0, 0)), (f0, (0, 0, 0)), (f0 + 4, (1.4, 1.4, 1.4)), (f0 + 14, (0, 0, 0))])

# ---------------- lights ----------------
def light(name, kind, loc, rot, col, energy, size=None):
    L = bpy.data.lights.new(name, kind); L.color = col[:3]; L.energy = energy
    if size: (setattr(L, 'size', size) if kind == 'AREA' else setattr(L, 'shadow_soft_size', size))
    o = bpy.data.objects.new(name, L); S.collection.objects.link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    return L
light('softbox', 'AREA', (-1.6, -2.2, 2.6), (55, 0, -35), hexc('#FFF1DE'), 170, size=2.2)
Ll = light('lampu', 'POINT', (0, .1, 1.78), (0, 0, 0), hexc('#FFC877'), 60, size=.05)
key(Ll, 'energy', [(1, 60), (K['balik'], 60), (K['balik'] + 20, 120)])
light('layar_glow', 'AREA', (-.32, .27, TZ + .16), (-80, 0, -8), hexc('#CFE6F2'), 6, size=.3)
light('jendela', 'AREA', (-.4, WY + .3, 1.55), (-90, 0, 0), hexc('#B9CBDD'), 90, size=1.2)
Ld = light('pintu_luar', 'AREA', (1.0, WY + .4, 1.1), (-90, 0, 0), hexc('#C4D3E2'), 0, size=.8)
key(Ld, 'energy', [(1, 0), (K['pintu'], 0), (K['pintu'] + 8, 70), (K['melayang'] + 20, 70), (K['melayang'] + 30, 0)])
wd = bpy.data.worlds.new('w'); S.world = wd; wd.use_nodes = True; bg = wd.node_tree.nodes['Background']
bg.inputs['Color'].default_value = hexc('#1C2B2E'); bg.inputs['Strength'].default_value = .35

# ---------------- cameras ----------------
def mkcam(name, lens, fstop):
    cd = bpy.data.cameras.new(name); c = bpy.data.objects.new(name, cd); S.collection.objects.link(c)
    t = empty(name + '_fokus'); tc_ = c.constraints.new('TRACK_TO'); tc_.target = t; tc_.track_axis = 'TRACK_NEGATIVE_Z'; tc_.up_axis = 'UP_Y'
    cd.lens = lens; cd.dof.use_dof = True; cd.dof.focus_object = t; cd.dof.aperture_fstop = fstop; return c, t, cd
cam, tgt, cd = mkcam('cam', 38, 1.4)
key(cam, 'location', [(1, (-.2, -1.5, 2.15)), (18, (-.2, -1.6, 2.05)), (64, (.55, -2.5, 1.4)), (K['masuk'] + 10, (.75, -2.65, 1.45)),
                      (K['duduk'], (.5, -2.8, 1.5)), (K['terbang'] + 20, (.3, -3.0, 1.62)), (K['benang'], (.15, -2.7, 1.5)),
                      (K['tarik'] + 10, (-.05, -2.35, 1.38)), (K['tawa'] + 6, (-.15, -2.15, 1.28)), (K['layar'] - 1, (-.2, -2.05, 1.25)),
                      (K['balik'], (.2, -2.4, 1.35)), (END, (.95, -3.7, 1.95))])
key(tgt, 'location', [(1, (-.4, 1.45, 1.6)), (18, (-.4, 1.45, 1.58)), (64, (-.05, .4, 1.02)), (K['masuk'] + 10, (.45, .6, 1.05)),
                      (K['duduk'], (.25, .45, 1.0)), (K['terbang'] + 20, (.05, .3, 1.28)), (K['benang'], (0, .3, 1.25)),
                      (K['tarik'] + 10, (0, .4, 1.08)), (K['tawa'] + 6, (0, .7, 1.12)), (K['layar'] - 1, (0, .7, 1.1)),
                      (K['balik'], (0, .55, 1.1)), (END, (0, .5, 1.25))])
cam2, tgt2, cd2 = mkcam('cam_layar', 45, 1.2)
cam2.location = (-.06, .78, 1.1); tgt2.location = (-.3, .27, .88)
key(cam2, 'location', [(K['layar'], (-.04, .8, 1.12)), (K['balik'], (-.1, .74, 1.06))])
mk = S.timeline_markers.new('A', frame=1); mk.camera = cam
mk = S.timeline_markers.new('B', frame=K['layar']); mk.camera = cam2
mk = S.timeline_markers.new('C', frame=K['balik']); mk.camera = cam
S.camera = cam

# ---------------- render + grade ----------------
R = S.render; R.engine = 'BLENDER_EEVEE'; R.resolution_x, R.resolution_y = 1080, 1920
R.resolution_percentage = 100 if MODE == 'render' else 40
ee = S.eevee; ee.taa_render_samples = 16 if MODE == 'render' else 8
ee.use_gtao = True; ee.gtao_distance = .3; ee.use_soft_shadows = True; ee.shadow_cube_size = '1024'; ee.shadow_cascade_size = '2048'
ee.use_ssr = True; ee.volumetric_tile_size = '8'; ee.volumetric_samples = 32; ee.volumetric_end = 8
ee.use_bloom = False
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Punchy'; S.view_settings.exposure = -.15
S.use_nodes = True; ct = S.node_tree; rl = ct.nodes['Render Layers']; co = ct.nodes['Composite']
cb = ct.nodes.new('CompositorNodeColorBalance'); cb.correction_method = 'LIFT_GAMMA_GAIN'
cb.lift = (1.0, 1.0, 1.01); cb.gamma = (1.02, 1.0, .97); cb.gain = (1.05, 1.01, .95)
hs = ct.nodes.new('CompositorNodeHueSat'); hs.inputs['Saturation'].default_value = 1.06; hs.inputs['Value'].default_value = 1.02
gl = ct.nodes.new('CompositorNodeGlare'); gl.glare_type = 'FOG_GLOW'; gl.threshold = .8; gl.size = 7; gl.mix = -.7
ct.links.new(rl.outputs['Image'], gl.inputs['Image']); ct.links.new(gl.outputs['Image'], cb.inputs['Image']); ct.links.new(cb.outputs[0], hs.inputs['Image'])
ct.links.new(hs.outputs[0], co.inputs['Image'])
R.image_settings.file_format = 'PNG'; R.image_settings.color_mode = 'RGB'
R.use_overwrite = False; R.use_placeholder = True
out = os.path.join(HERE, 'frames-cerita' if MODE == 'render' else 'preview-cerita'); os.makedirs(out, exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, 'cerita-hari-hujan.blend'))
if len(ARGV) > 1:
    R.use_overwrite = True
    for f in [int(x) for x in ARGV[1].split(',')]:
        S.frame_set(f)
        cams = sorted([m for m in S.timeline_markers], key=lambda m: m.frame)
        S.camera = [m.camera for m in cams if m.frame <= f][-1]
        R.filepath = os.path.join(out, 'f%04d.png' % f); bpy.ops.render.render(write_still=True)
elif MODE == 'render':
    R.filepath = os.path.join(out, 'f'); bpy.ops.render.render(animation=True)
