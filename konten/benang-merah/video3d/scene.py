# Diorama kertas Penerbit Benang Merah — Blender 4.0 (EEVEE)
# blender -b -P scene.py -- [preview|render] [frame]
import bpy, bmesh, math, os, sys
from mathutils import Vector

ARGV = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
MODE = ARGV[0] if ARGV else 'preview'
HERE = os.path.dirname(os.path.abspath(__file__))
A = lambda f: os.path.join(HERE, 'aset', f)
FPS, END = 24, 360

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
S.render.fps = FPS; S.frame_start = 1; S.frame_end = END

def hexc(h, a=1):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return (*c, a)

def mat_color(name, col, rough=.8, bump=0.0, scale=40):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc(col); b.inputs['Roughness'].default_value = rough
    if bump:
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 8
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .02
        nt.links.new(n.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m

def mat_image(name, path, alpha=False, rough=.75):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(path); t.interpolation = 'Cubic'
    nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough
    # paper grain
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 120; n.inputs['Detail'].default_value = 6
    bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .12; bp.inputs['Distance'].default_value = .005
    nt.links.new(n.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    if alpha:
        nt.links.new(t.outputs['Alpha'], b.inputs['Alpha'])
        m.blend_method = 'HASHED'; m.shadow_method = 'HASHED'
    return m, t.image.size[:]

def quad(name, w, h, mat, origin_bottom=True):
    """vertical plane in XZ (faces -Y), origin at bottom centre"""
    me = bpy.data.meshes.new(name); z0 = 0 if origin_bottom else -h / 2
    me.from_pydata([(-w/2, 0, z0), (w/2, 0, z0), (w/2, 0, z0 + h), (-w/2, 0, z0 + h)], [], [(0, 1, 2, 3)])
    me.uv_layers.new(); uv = me.uv_layers.active.data
    for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]): uv[i].uv = c
    ob = bpy.data.objects.new(name, me); S.collection.objects.link(ob); me.materials.append(mat); return ob

# ---------- set: paper sweep ----------
prof = [(-20, 0)] + [(3 + 3 * math.sin(a), 3 - 3 * math.cos(a)) for a in [i * math.pi / 2 / 16 for i in range(17)]] + [(6, 20)]
bm = bmesh.new(); W = 30
rows = [[bm.verts.new((x, y, z)) for (y, z) in prof] for x in (-W/2, W/2)]
for i in range(len(prof) - 1): bm.faces.new((rows[0][i], rows[1][i], rows[1][i+1], rows[0][i+1]))
me = bpy.data.meshes.new('sweep'); bm.to_mesh(me); bm.free()
sweep = bpy.data.objects.new('sweep', me); S.collection.objects.link(sweep)
for p in me.polygons: p.use_smooth = True
me.materials.append(mat_color('kertas', '#EFE5D3', .9, .25, 60))

# ---------- book "Jatuh." ----------
BW, BH, BT = 1.48, 2.10, 0.075
book = bpy.data.objects.new('buku', None); S.collection.objects.link(book)
fm, _ = mat_image('depan', A('buku-depan.png')); bk, _ = mat_image('belakang', A('buku-belakang.png')); sp, _ = mat_image('punggung', A('buku-punggung.png'))
f = quad('b_depan', BW, BH, fm); f.location = (0, -BT/2, 0); f.parent = book
b = quad('b_belakang', BW, BH, bk); b.location = (0, BT/2, 0); b.rotation_euler = (0, 0, math.pi); b.parent = book
s = quad('b_punggung', BT, BH, sp); s.location = (-BW/2, 0, 0); s.rotation_euler = (0, 0, -math.pi/2); s.parent = book
pages = mat_color('halaman', '#F4EEDF', .95)
bpy.ops.mesh.primitive_cube_add(size=1); pg = bpy.context.object; pg.name = 'b_halaman'
pg.scale = (BW - .02, BT - .012, BH - .02); pg.location = (.01, 0, BH/2); pg.data.materials.append(pages); pg.parent = book
book.location = (0.15, 0.05, 0); book.rotation_euler = (0, 0, math.radians(-14))

# ---------- standees (pop-up) ----------
CH = {}
def standee(name, h, loc, rz, t_pop):
    m, (iw, ih) = mat_image(name, A(name + '.png'), alpha=True)
    w = h * iw / ih
    pivot = bpy.data.objects.new(name + '_pivot', None); S.collection.objects.link(pivot)
    pivot.location = loc; pivot.rotation_euler = (0, 0, math.radians(rz))
    q = quad(name, w, h, m); q.parent = pivot
    # pop-up: lie flat (face up) -> stand, with overshoot
    for fr, ang in [(1, -90), (t_pop, -90), (t_pop + 10, 9), (t_pop + 15, -3), (t_pop + 19, 0)]:
        q.rotation_euler = (math.radians(ang), 0, 0); q.keyframe_insert('rotation_euler', index=0, frame=fr)
    CH[name] = q
standee('utas',  1.70, (-1.60, 0.40, 0), 14, 104)
standee('sulam', 1.70, (1.40, 0.30, 0), -14, 132)
standee('pam',   1.78, (2.35, 1.35, 0), -24, 160)

# ---------- yarn ball ----------
bpy.ops.mesh.primitive_uv_sphere_add(radius=.32, segments=48, ring_count=24, location=(-2.25, -1.45, .32))
yarn = bpy.context.object; yarn.name = 'gulungan'; bpy.ops.object.shade_smooth()
ym = bpy.data.materials.new('benang_gulung'); ym.use_nodes = True; nt = ym.node_tree; pb = nt.nodes['Principled BSDF']
pb.inputs['Base Color'].default_value = hexc('#C8321E'); pb.inputs['Roughness'].default_value = .95
wv = nt.nodes.new('ShaderNodeTexWave'); wv.wave_type = 'BANDS'; wv.bands_direction = 'DIAGONAL'; wv.inputs['Scale'].default_value = 5; wv.inputs['Distortion'].default_value = 14; wv.inputs['Detail'].default_value = 10; wv.inputs['Detail Scale'].default_value = 2
bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .8
nt.links.new(wv.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], pb.inputs['Normal'])
yarn.data.materials.append(ym)
import random
random.seed(7); yarn.scale = (.93, .93, .93)
wm = mat_color('lilitan', '#B82A18', .9, .3, 300)
for i in range(26):
    bpy.ops.mesh.primitive_torus_add(major_radius=.318, minor_radius=.016, major_segments=96, minor_segments=8, location=yarn.location)
    t = bpy.context.object; t.name = 'lilit%d' % i
    t.rotation_euler = (random.uniform(0, 3.14), random.uniform(0, 3.14), random.uniform(0, 3.14))
    k = random.uniform(.97, 1.03); t.scale = (k, k, k); t.data.materials.append(wm); bpy.ops.object.shade_smooth()

# ---------- red thread (grows) ----------
pts = [(-2.05, -1.30, .10), (-1.4, -1.9, .02), (-0.4, -2.05, .02), (0.45, -1.55, .02), (0.05, -0.95, .02),
       (-0.9, -0.55, .02), (-1.45, 0.15, .02), (-0.7, 0.55, .02), (0.9, -0.35, .02), (1.75, 0.05, .02),
       (2.0, 0.9, .02), (2.3, 1.3, .02)]
cu = bpy.data.curves.new('benang', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .010; cu.bevel_resolution = 4; cu.resolution_u = 24
sp_ = cu.splines.new('BEZIER'); sp_.bezier_points.add(len(pts) - 1)
for bpt, p in zip(sp_.bezier_points, pts):
    bpt.co = p; bpt.handle_left_type = bpt.handle_right_type = 'AUTO'
cu.use_fill_caps = True
thread = bpy.data.objects.new('benang', cu); S.collection.objects.link(thread)
thread.data.materials.append(mat_color('benang', '#C8321E', .7))
cu.bevel_factor_end = 0; cu.keyframe_insert('bevel_factor_end', frame=8)
cu.bevel_factor_end = 1; cu.keyframe_insert('bevel_factor_end', frame=200)

# small gold stars (paper)
gold = mat_color('emas', '#F2C14E', .6)
for i, (x, y, z, r) in enumerate([(-2.6, 1.6, 2.4, 20), (2.5, 1.2, 2.0, -15), (-0.9, 2.6, 2.9, 5), (1.3, 2.4, 3.1, 30)]):
    me = bpy.data.meshes.new('bintang%d' % i); vs = []
    for k in range(8):
        rr = .16 if k % 2 == 0 else .055; a = k * math.pi / 4
        vs.append((rr * math.cos(a), 0, rr * math.sin(a)))
    me.from_pydata(vs, [], [list(range(8))]); ob = bpy.data.objects.new('bintang%d' % i, me); S.collection.objects.link(ob)
    me.materials.append(gold); ob.location = (x, y, z); ob.rotation_euler = (0, 0, math.radians(r))
    ob.keyframe_insert('location', frame=1); ob.location = (x, y, z + .25); ob.keyframe_insert('location', frame=END)
    ob.rotation_euler = (0, math.radians(r * 3), math.radians(r)); ob.keyframe_insert('rotation_euler', frame=END)

# ---------- lights & world ----------
def area(name, loc, energy, size, col, rot):
    L = bpy.data.lights.new(name, 'AREA'); L.energy = energy; L.size = size; L.color = col[:3]
    o = bpy.data.objects.new(name, L); S.collection.objects.link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    return o
area('key', (-4.5, -4.0, 6.0), 1500, 4.5, hexc('#FFE7C4'), (48, 0, -45))
area('fill', (5.0, -3.0, 3.0), 500, 6, hexc('#DCE8E6'), (65, 0, 55))
area('rim', (0.5, 4.5, 5.0), 600, 3, hexc('#FFD9B0'), (-50, 0, 180))
wd = bpy.data.worlds.new('w'); S.world = wd; wd.use_nodes = True
wd.node_tree.nodes['Background'].inputs['Color'].default_value = hexc('#E9DCC6'); wd.node_tree.nodes['Background'].inputs['Strength'].default_value = .55

# ---------- camera ----------
tgt = bpy.data.objects.new('fokus', None); S.collection.objects.link(tgt)
cd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cd); S.collection.objects.link(cam); S.camera = cam
tc = cam.constraints.new('TRACK_TO'); tc.target = tgt; tc.track_axis = 'TRACK_NEGATIVE_Z'; tc.up_axis = 'UP_Y'
cd.dof.use_dof = True; cd.dof.focus_object = tgt; cd.sensor_width = 36
KEYS = [  # frame, cam loc, target, lens, fstop
    (1,   (-3.0, -3.2, 0.42), (-2.05, -1.45, 0.25), 55, 1.6),
    (80,  (-1.0, -4.1, 0.65), (-0.2, -1.45, 0.20), 50, 2.0),
    (150, (-2.4, -4.6, 1.35), (-0.6, 0.0, 0.85), 40, 2.4),
    (230, (2.6, -4.7, 1.65), (0.15, 0.1, 1.05), 40, 2.8),
    (300, (0.6, -7.8, 2.35), (0.35, 0.5, 1.05), 38, 3.5),
    (360, (0.45, -8.5, 2.55), (0.35, 0.5, 1.10), 38, 4.0),
]
for fr, cl, tl, lens, fs in KEYS:
    cam.location = cl; cam.keyframe_insert('location', frame=fr)
    tgt.location = tl; tgt.keyframe_insert('location', frame=fr)
    cd.lens = lens; cd.keyframe_insert('lens', frame=fr)
    cd.dof.aperture_fstop = fs; cd.dof.keyframe_insert('aperture_fstop', frame=fr)
for ob in (cam, tgt):
    for fc in ob.animation_data.action.fcurves:
        for k in fc.keyframe_points: k.interpolation = 'BEZIER'; k.easing = 'AUTO'

# ---------- render settings ----------
R = S.render; R.engine = 'BLENDER_EEVEE'
R.resolution_x, R.resolution_y = 1080, 1920
R.resolution_percentage = 100 if MODE == 'render' else 50
ee = S.eevee; ee.taa_render_samples = 24 if MODE == 'render' else 16
ee.use_gtao = True; ee.gtao_distance = .6; ee.use_soft_shadows = True
ee.shadow_cube_size = '2048'; ee.shadow_cascade_size = '2048'
ee.use_bloom = False
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = -0.45
R.image_settings.file_format = 'PNG'; R.image_settings.color_mode = 'RGB'
R.use_overwrite = False; R.use_placeholder = True  # resume: skip frames already rendered
out = os.path.join(HERE, 'frames' if MODE == 'render' else 'preview')
os.makedirs(out, exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, 'diorama-benang-merah.blend'))
if len(ARGV) > 1:
    for fr in [int(x) for x in ARGV[1].split(',')]:
        S.frame_set(fr); R.filepath = os.path.join(out, 'f%04d.png' % fr); bpy.ops.render.render(write_still=True)
elif MODE == 'render':
    R.filepath = os.path.join(out, 'f'); bpy.ops.render.render(animation=True)
