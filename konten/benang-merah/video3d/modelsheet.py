# Lembar model 3D: Utas & Sulam berdiri, depan + samping, garis ukur tiap 1 kepala.
# blender -b -P modelsheet.py -- [out.png] [res%]
import bpy, sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import chars3d as C
from mathutils import Vector
ARGV = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = os.path.abspath(ARGV[0]) if ARGV else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'modelsheet.png')
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
H = C.H
# T-ish relaxed stand: arms slightly out
st = dict(hand_L=Vector((-.3, -.02, .66)), hand_R=Vector((.3, -.02, .66)), elbow_L=Vector((-1, .3, 0)), elbow_R=Vector((1, .3, 0)), expr='senang')
st2 = dict(st, expr='tertawa')
C.build('utas', st, (-1.55, 0, 0), 0, 'utas_depan'); C.build('utas', st, (-.6, 0, 0), math.radians(-90), 'utas_samping')
C.build('sulam', st2, (.6, 0, 0), 0, 'sulam_depan'); C.build('sulam', st2, (1.55, 0, 0), math.radians(-90), 'sulam_samping')
# grid lines every H + labels
lm = bpy.data.materials.new('garis'); lm.use_nodes = True; b = lm.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = C.hexc('#C8321E'); b.inputs['Emission Color'].default_value = C.hexc('#C8321E'); b.inputs['Emission Strength'].default_value = 1
tm = bpy.data.materials.new('teks'); tm.use_nodes = True; tm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = C.hexc('#2A1A14')
for i in range(6):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, .6, i * H)); o = bpy.context.object; o.scale = (4.3, .002, .003); o.data.materials.append(lm)
    bpy.ops.object.text_add(location=(-2.25, .3, i * H - .03), rotation=(math.radians(90), 0, 0)); t = bpy.context.object; t.data.body = '%d H' % i; t.data.size = .07; t.data.materials.append(tm)
for txt, x in [('UTAS · depan', -1.55), ('samping', -.6), ('SULAM · depan', .6), ('samping', 1.55)]:
    bpy.ops.object.text_add(location=(x, .3, -.16), rotation=(math.radians(90), 0, 0)); t = bpy.context.object; t.data.body = txt; t.data.size = .075; t.data.align_x = 'CENTER'; t.data.materials.append(tm)
bpy.ops.object.text_add(location=(0, .3, 1.68), rotation=(math.radians(90), 0, 0)); t = bpy.context.object
t.data.body = 'tinggi 5 kepala · 1 H = %.0f cm · tinggi %.2f m' % (H * 100, 5 * H); t.data.size = .08; t.data.align_x = 'CENTER'; t.data.materials.append(tm)
# backdrop + lights + ortho cam
bpy.ops.mesh.primitive_plane_add(size=12, location=(0, .9, 1), rotation=(math.radians(90), 0, 0)); bg = bpy.context.object
bm = bpy.data.materials.new('bg'); bm.use_nodes = True; bm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = C.hexc('#F6F1E7'); bg.data.materials.append(bm)
def L(kind, loc, rot, e, size=1):
    l = bpy.data.lights.new(kind, kind); l.energy = e
    if kind == 'AREA': l.size = size
    o = bpy.data.objects.new(kind, l); S.collection.objects.link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
L('AREA', (-2, -4, 3), (60, 0, -25), 900, 4); L('AREA', (3, -3, 1.5), (75, 0, 40), 250, 3); L('AREA', (0, 2, 3), (-50, 0, 0), 300, 3)
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs['Strength'].default_value = .6
cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = 4.7; cam = bpy.data.objects.new('c', cd); S.collection.objects.link(cam)
CLOSE = len(ARGV) > 2
if CLOSE: cd.ortho_scale = 1.3
cam.location = (0, -10, .78) if not CLOSE else (float(ARGV[2]), -10, 1.3); cam.rotation_euler = (math.radians(90), 0, 0); S.camera = cam
R = S.render; R.engine = 'BLENDER_EEVEE'; R.resolution_x, R.resolution_y = 2000, 1100; R.resolution_percentage = int(ARGV[1]) if len(ARGV) > 1 else 100
S.eevee.taa_render_samples = 32; S.eevee.use_gtao = True; S.eevee.use_soft_shadows = True
S.view_settings.view_transform = 'AgX'; S.view_settings.exposure = -.2
R.filepath = OUT; bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(os.path.dirname(OUT), 'karakter3d-utas-sulam.blend'))
