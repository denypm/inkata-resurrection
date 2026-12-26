# Karakter 3D Utas & Sulam — anatomi lengkap, proporsi terukur (satuan kepala H).
# Dipakai oleh modelsheet.py dan cafe.py:  import chars3d; chars3d.build('utas', pose, loc, rot_z)
import bpy, bmesh, math
from mathutils import Vector, Matrix

H = 0.30            # tinggi kepala (ubun-ubun -> dagu), meter. Tinggi total = 5 H = 1.50 m
P = dict(           # PROPORSI (dalam H)  — lembar model menampilkan garis-garis ini
    tinggi=5.0, dagu=4.0, pangkal_leher=3.82, bahu=3.70, dada=3.38, pinggang=2.98, pinggul=2.62, selangkang=2.40,
    lutut=1.25, mata_kaki=0.13,
    lebar_kepala=0.86, dalam_kepala=0.92, lebar_bahu=1.24, lebar_pinggul=0.84,
    lengan_atas=0.74, lengan_bawah=0.64, tangan=0.36, paha=1.15, betis=1.12, telapak=0.58,
    mata_tinggi=4.40, jarak_mata=0.36,
)
SK = dict(  # palet dari gambar 2D
    kulit='#F2D3B8', kulit2='#E6B898', pipi='#E8907A', tinta='#2A1A14', putih='#F8F4EC', merah='#C8321E',
    u_rambut='#6E4130', u_sweater='#8A9A7E', u_jeans='#9AB8BE', u_lipat='#C6DDE0', u_sepatu='#F1E6D2', pensil='#F7C65A',
    s_rambut='#1E1716', s_mantel='#1D4A40', s_mantel2='#183B37', s_syal='#D9A441', s_stoking='#2A2A33', s_sepatu='#7A3420', s_tas='#9E3A22',
)

def hexc(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple([x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1])

_M = {}
def mat(key, col, rough=.75, sheen=0.0, fuzz=0.0, emit=0.0):
    if key in _M: return _M[key]
    m = bpy.data.materials.new('c3d_' + key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc(col); b.inputs['Roughness'].default_value = rough
    if 'Subsurface Weight' in b.inputs and key.startswith('kulit'):
        b.inputs['Subsurface Weight'].default_value = .15; b.inputs['Subsurface Radius'].default_value = (.9, .4, .25)
    if sheen and 'Sheen Weight' in b.inputs: b.inputs['Sheen Weight'].default_value = sheen
    if fuzz:  # knit / fabric bump
        n = nt.nodes.new('ShaderNodeTexWave'); n.inputs['Scale'].default_value = fuzz; n.inputs['Distortion'].default_value = 2; n.bands_direction = 'Z'
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .25; bp.inputs['Distance'].default_value = .002
        nt.links.new(n.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    if emit:
        b.inputs['Emission Color'].default_value = hexc(col); b.inputs['Emission Strength'].default_value = emit
    _M[key] = m; return m

def _obj(name, bm, m, parent, subd=2, smooth=True):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    if smooth:
        for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); me.materials.append(m)
    if subd:
        s = o.modifiers.new('subd', 'SUBSURF'); s.levels = subd; s.render_levels = subd
    o.parent = parent; return o

def _frame(d):
    d = d.normalized(); up = Vector((0, 0, 1)) if abs(d.z) < .95 else Vector((0, 1, 0))
    x = d.cross(up).normalized(); y = d.cross(x).normalized(); return x, y

def loft(name, sections, m, parent, seg=16, subd=2, cap0=True, cap1=True):
    """sections: list of (centre Vector, axis Vector, rx, ry[, twist]) -> smooth tube through ellipses"""
    bm = bmesh.new(); rings = []
    for sec in sections:
        c, ax, rx, ry = sec[:4]; x, y = _frame(ax)
        if len(sec) > 4: x, y = sec[4], sec[5]
        rings.append([bm.verts.new(c + x * (rx * math.cos(a)) + y * (ry * math.sin(a))) for a in [i * 2 * math.pi / seg for i in range(seg)]])
    for r0, r1 in zip(rings, rings[1:]):
        for i in range(seg): bm.faces.new((r0[i], r0[(i+1) % seg], r1[(i+1) % seg], r1[i]))
    if cap0: bm.faces.new(list(reversed(rings[0])))
    if cap1: bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _obj(name, bm, m, parent, subd)

def capsule(name, a, b, ra, rb, m, parent, seg=14, subd=2, n=4):
    d = (b - a); L = d.length; ax = d.normalized(); secs = []
    secs.append((a - ax * ra * .6, ax, ra * .45, ra * .45)); secs.append((a - ax * ra * .15, ax, ra * .92, ra * .92))
    for i in range(n + 1):
        t = i / n; secs.append((a + d * t, ax, ra + (rb - ra) * t, ra + (rb - ra) * t))
    secs.append((b + ax * rb * .15, ax, rb * .92, rb * .92)); secs.append((b + ax * rb * .6, ax, rb * .45, rb * .45))
    return loft(name, secs, m, parent, seg, subd)

def ellipsoid(name, c, r, m, parent, rot=(0, 0, 0), seg=24):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=1)
    bmesh.ops.scale(bm, vec=Vector(r), verts=bm.verts)
    bmesh.ops.rotate(bm, cent=Vector(), matrix=Matrix.Rotation(rot[0], 3, 'X') @ Matrix.Rotation(rot[1], 3, 'Y') @ Matrix.Rotation(rot[2], 3, 'Z'), verts=bm.verts)
    bmesh.ops.translate(bm, vec=Vector(c), verts=bm.verts)
    return _obj(name, bm, m, parent, 1)

def torus(name, c, R, r, m, parent, axis=Vector((0, 0, 1)), sx=1.0, sy=1.0, arc=1.0, seg=32):
    bm = bmesh.new(); x, y = _frame(axis); ax = axis.normalized(); rings = []
    n = int(seg * arc) + (0 if arc < 1 else 0)
    for i in range(n + (1 if arc < 1 else 0)):
        a = i * 2 * math.pi * arc / (n if arc < 1 else seg)
        cc = c + x * (R * sx * math.cos(a)) + y * (R * sy * math.sin(a)); radial = (cc - c).normalized()
        rings.append([bm.verts.new(cc + radial * r * math.cos(b) + ax * r * math.sin(b)) for b in [k * 2 * math.pi / 8 for k in range(8)]])
    pairs = list(zip(rings, rings[1:])) + ([(rings[-1], rings[0])] if arc >= 1 else [])
    for r0, r1 in pairs:
        for i in range(8): bm.faces.new((r0[i], r0[(i+1) % 8], r1[(i+1) % 8], r1[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _obj(name, bm, m, parent, 1)

def ik(S, T, l1, l2, pole):
    """two-bone IK: joint position for chain S->J->T with lengths l1,l2, bending toward pole"""
    d = T - S; L = min(d.length, (l1 + l2) * .999); dn = d.normalized()
    a = (l1 * l1 - l2 * l2 + L * L) / (2 * L); h = math.sqrt(max(l1 * l1 - a * a, 0))
    pv = (pole - dn * pole.dot(dn)).normalized()
    return S + dn * a + pv * h, S + dn * L

def hand(name, wrist, d, side, m, parent, curl=.35, grip=False):
    """palm + 4 fingers + thumb (3 ruas per jari)"""
    h = P['tangan'] * H; x, y = _frame(d); palm_n = y  # palm normal ~ y
    side_v = x * side
    pl = h * .48; pw = h * .44
    loft(name + '_telapak', [(wrist, d, pw * .36, h * .13), (wrist + d * pl * .5, d, pw * .5, h * .14), (wrist + d * pl, d, pw * .52, h * .12)], m, parent, 12)
    for i, (off, ln) in enumerate([(-.36, .50), (-.12, .56), (.12, .53), (.36, .44)]):
        base = wrist + d * pl + side_v * (off * pw); dirv = d.copy(); p0 = base; r = h * .055
        for k, seg in enumerate([.42, .32, .26]):
            dirv = (Matrix.Rotation(-curl * (1 + k * .4) * (1.6 if grip else 1), 3, side_v) @ dirv).normalized()
            p1 = p0 + dirv * (ln * h * seg); capsule(name + '_jari%d%d' % (i, k), p0, p1, r, r * .9, m, parent, 8, 1, 1); p0 = p1
    tb = wrist + d * pl * .25 - side_v * (pw * .45); td = (d * .6 - side_v * .6 + palm_n * .35).normalized(); p0 = tb
    for k, seg in enumerate([.22, .18, .15]):
        p1 = p0 + td * h * seg; capsule(name + '_jempol%d' % k, p0, p1, h * .065, h * .058, m, parent, 8, 1, 1); p0 = p1
        td = (Matrix.Rotation(-.25, 3, side_v) @ td).normalized()

def build(who, pose=None, loc=(0, 0, 0), rot_z=0.0, name=None):
    """pose: dict with optional keys
         pelvis (Vector, local), hand_L/hand_R targets, foot_L/foot_R targets, head_pitch, head_yaw, sit(bool)"""
    pose = pose or {}
    name = name or who
    root = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(root)
    root.location = loc; root.rotation_euler = (0, 0, rot_z)
    U = who == 'utas'
    skin = mat('kulit', SK['kulit'], .55); ink = mat('tinta', SK['tinta'], .3); white = mat('putih', SK['putih'], .4)
    red = mat('merah', SK['merah'], .5)
    hair = mat('u_rambut' if U else 's_rambut', SK['u_rambut'] if U else SK['s_rambut'], .45 if U else .55, sheen=.3 if U else 0)
    top = mat('u_sweater', SK['u_sweater'], .9, fuzz=180) if U else mat('s_mantel', SK['s_mantel'], .8, fuzz=60)
    leg = mat('u_jeans', SK['u_jeans'], .85, fuzz=90) if U else mat('s_stoking', SK['s_stoking'], .6)
    shoe = mat('u_sepatu', SK['u_sepatu'], .6) if U else mat('s_sepatu', SK['s_sepatu'], .4)
    z = lambda k: P[k] * H
    sit = pose.get('sit', False)
    pel = pose.get('pelvis', Vector((0, 0, z('selangkang') + .02)))
    # --- spine (torso leans slightly) ---
    lean = pose.get('lean', 0.0)
    up = Vector((0, -math.sin(lean), math.cos(lean)))
    hipc = pel + Vector((0, 0, z('pinggul') - z('selangkang')))
    at = lambda k: pel + up * (z(k) - z('selangkang'))
    sw, hw = P['lebar_bahu'] * H / 2, P['lebar_pinggul'] * H / 2
    shoulder_c = at('bahu')
    # body (skin) torso — hidden mostly by clothes, keeps anatomy complete
    torso_secs = [(pel, up, hw * .95, H * .26), (at('pinggul'), up, hw * 1.02, H * .28), (at('pinggang'), up, hw * .86, H * .24),
                  (at('dada'), up, sw * .80, H * .27), (at('bahu') - up * .02, up, sw * .78, H * .22), (at('pangkal_leher'), up, H * .14, H * .13)]
    loft(name + '_badan', torso_secs, skin, root, 16)
    # neck + head
    neck_top = at('dagu') - up * .01 + Vector((0, .02, 0))
    capsule(name + '_leher', at('pangkal_leher') - up * .03, neck_top + up * .04, H * .125, H * .115, skin, root)
    hp, hy = pose.get('head_pitch', 0.0), pose.get('head_yaw', 0.0)
    head = bpy.data.objects.new(name + '_kepala', None); bpy.context.scene.collection.objects.link(head); head.parent = root
    head.location = neck_top; head.rotation_euler = (hp - lean * .5, 0, hy)
    hw2, hd2 = P['lebar_kepala'] * H / 2, P['dalam_kepala'] * H / 2
    ellipsoid(name + '_tengkorak', (0, .01, H * .52), (hw2, hd2, H * .5), skin, head)
    ellipsoid(name + '_pipi', (0, -H * .06, H * .27), (hw2 * .9, hd2 * .82, H * .27), skin, head)      # jaw/cheeks volume
    ey = P['mata_tinggi'] * H - z('dagu')
    for s in (-1, 1):
        ellipsoid(name + '_telinga%d' % s, (s * hw2 * .98, .02, ey - .005), (H * .045, H * .075, H * .1), skin, head)
        # eyes: glossy black, slightly embedded
        if (U and pose.get('expr') == 'senang') or (not U and pose.get('expr') == 'tertawa'):
            torus(name + '_mata%d' % s, Vector((s * P['jarak_mata'] * H / 2, -hd2 * .93, ey)), H * .045, H * .011, ink, head,
                  axis=Vector((0, -1, 0)), arc=.5)
        else:
            ellipsoid(name + '_mata%d' % s, (s * P['jarak_mata'] * H / 2, -hd2 * .9, ey), (H * .05, H * .035, H * .065), ink, head)
            ellipsoid(name + '_kilau%d' % s, (s * P['jarak_mata'] * H / 2 + H * .015, -hd2 * .9 - H * .03, ey + H * .022), (H * .013, H * .01, H * .013), white, head)
        capsule(name + '_alis%d' % s, Vector((s * H * .26, -hd2 * .86, ey + H * .13 - (H * .02 if U else 0))),
                Vector((s * H * .1, -hd2 * .94, ey + H * .13 + (H * .015 if U else 0))), H * .012, H * .012, hair, head, 8, 1, 1)
        blush = mat('pipi', SK['pipi'], .6); blush.blend_method = 'BLEND'
        bsdf = blush.node_tree.nodes['Principled BSDF']; bsdf.inputs['Alpha'].default_value = .55
        ellipsoid(name + '_rona%d' % s, (s * H * .25, -hd2 * .72, ey - H * .12), (H * .07, H * .03, H * .05), blush, head, rot=(0, 0, s * .5))
    ellipsoid(name + '_hidung', (0, -hd2 * .99, ey - H * .1), (H * .04, H * .04, H * .035), mat('kulit2', SK['kulit2'], .5), head)
    smile = pose.get('expr') in ('senang', 'tertawa')
    if smile:
        torus(name + '_mulut', Vector((0, -hd2 * .86, ey - H * .2)), H * .06, H * .02, mat('mulut', '#9E2A1E', .4), head, axis=Vector((0, -1, 0)), arc=.5)
    else:
        capsule(name + '_mulut', Vector((-H * .04, -hd2 * .9, ey - H * .21)), Vector((H * .04, -hd2 * .9, ey - H * .21)), H * .011, H * .011, mat('mulut', '#9E2A1E', .4), head, 8, 1, 1)
    if U:  # freckles
        for s in (-1, 1):
            for i, (dx, dz) in enumerate([(.2, -.08), (.25, -.11), (.3, -.08), (.23, -.14)]):
                ellipsoid(name + '_bintik%d%d' % (s, i), (s * H * dx, -hd2 * .78 - abs(dx) * .03, ey + H * dz), (H * .008, H * .006, H * .008), mat('bintik', '#B87A45', .6), head, seg=8)
    # hair
    crown = Vector((0, .01, H * .55))
    if U:
        ellipsoid(name + '_rambut', (0, .02, H * .62), (hw2 * 1.08, hd2 * 1.08, H * .42), hair, head)
        for i, (x, y_, zz, r) in enumerate([(-.25, -.33, .78, .17), (0, -.36, .82, .18), (.25, -.33, .78, .17), (-.36, -.05, .7, .16), (.36, -.05, .7, .16),
                                             (-.15, .3, .75, .2), (.15, .3, .75, .2), (0, .1, .95, .2)]):
            ellipsoid(name + '_jambul%d' % i, (x * H, y_ * H, zz * H), (r * H, r * H * .9, r * H * .7), hair, head, rot=(.3 * (y_ < 0), 0, 0))
        for i, (x, ang) in enumerate([(-.12, .5), (.05, -.3), (.2, .9)]):  # spiky strands
            a = Vector((x * H, 0, H * 1.0)); capsule(name + '_helai%d' % i, a, a + Vector((math.sin(ang) * H * .12, 0, H * .12)), H * .02, H * .008, hair, head, 8, 1, 1)
        torus(name + '_benang_rambut', Vector((H * .18, -H * .1, H * .98)), H * .05, H * .012, red, head, axis=Vector((1, 0, .3)))
        pc = Vector((hw2 * 1.02, -H * .06, ey + H * .02)); pd = Vector((.35, -.75, .55)).normalized()  # pencil behind ear
        capsule(name + '_pensil', pc - pd * H * .12, pc + pd * H * .14, H * .022, H * .022, mat('pensil', SK['pensil'], .5), head, 6, 0, 1)
        capsule(name + '_ujung_pensil', pc + pd * H * .14, pc + pd * H * .2, H * .02, H * .004, mat('kayu', '#E8C89A', .6), head, 6, 1, 1)
    else:
        # bob: back/side curtain open at the face + full dome on top
        bm = bmesh.new(); rings = []; NA = 22; open_ = .78
        for zz, sx in [(.0, 1.10), (.06, 1.16), (.3, 1.18), (.55, 1.16), (.72, 1.1)]:
            rx, ry = hw2 * sx, hd2 * sx * .98
            rings.append([bm.verts.new((rx * math.sin(t), .015 - ry * math.cos(t), H * zz)) for t in
                          [open_ + i * (2 * math.pi - 2 * open_) / NA for i in range(NA + 1)]])
        for r0, r1 in zip(rings, rings[1:]):
            for i in range(NA): bm.faces.new((r0[i], r0[i + 1], r1[i + 1], r1[i]))
        sh = _obj(name + '_rambut', bm, hair, head, 2)
        so = sh.modifiers.new('tebal', 'SOLIDIFY'); so.thickness = H * .05; so.offset = 1; sh.modifiers.move(1, 0)
        ellipsoid(name + '_ubun', (0, .012, H * .6), (hw2 * 1.12, hd2 * 1.1, H * .5), hair, head)
        loft(name + '_poni', [(Vector((0, -hd2 * .86, ey + H * .21)), Vector((0, -.25, 1)), hw2 * .98, H * .04), (Vector((0, -hd2 * .8, ey + H * .3)), Vector((0, -.2, 1)), hw2 * 1.06, H * .09),
                              (Vector((0, -hd2 * .6, ey + H * .42)), Vector((0, -.1, 1)), hw2 * 1.05, H * .14)], hair, head, 16)
        # beret + stem + needle + thread
        ber = mat('baret', SK['merah'], .9, fuzz=140)
        ellipsoid(name + '_baret', (H * .05, .01, H * 1.0), (hw2 * 1.3, hd2 * 1.25, H * .24), ber, head, rot=(-.1, .2, 0))
        capsule(name + '_tangkai', Vector((H * .1, 0, H * 1.18)), Vector((H * .08, H * .03, H * 1.3)), H * .02, H * .015, ber, head, 8, 1, 1)
        capsule(name + '_jarum', Vector((H * .1, -H * .05, H * 1.08)), Vector((H * .42, H * .02, H * 1.3)), H * .006, H * .004, mat('besi', '#C9CDD2', .2), head, 6, 0, 1)
        cu = bpy.data.curves.new(name + '_benang', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = H * .006; sp = cu.splines.new('BEZIER'); sp.bezier_points.add(3)
        for bp_, p in zip(sp.bezier_points, [(H * .42, H * .02, H * 1.3), (H * .55, H * .05, H * 1.1), (H * .5, -H * .02, H * .8), (H * .62, H * .02, H * .62)]):
            bp_.co = p; bp_.handle_left_type = bp_.handle_right_type = 'AUTO'
        th = bpy.data.objects.new(name + '_benang', cu); bpy.context.scene.collection.objects.link(th); th.parent = head; cu.materials.append(red)
    # --- arms (IK to hand targets) ---
    la, lb = P['lengan_atas'] * H, P['lengan_bawah'] * H
    for s, key in ((-1, 'L'), (1, 'R')):
        S = shoulder_c + Vector((s * sw * .9, .0, -.02))
        T = pose.get('hand_' + key, S + Vector((s * .1, -.02, -(la + lb) * .97)))
        pole = pose.get('elbow_' + key, Vector((s * .4, .6, -.2)))
        E, Tw = ik(S, T, la, lb, pole)
        capsule(name + '_lenganatas' + key, S, E, H * .1, H * .085, skin, root)
        capsule(name + '_lenganbawah' + key, E, Tw, H * .085, H * .065, skin, root)
        hand(name + '_tangan' + key, Tw, (Tw - E).normalized(), s, skin, root, curl=pose.get('curl_' + key, .3), grip=pose.get('grip_' + key, False))
        # sleeves
        if U:
            capsule(name + '_lenganbaju_a' + key, S + (S - shoulder_c).normalized() * .0, E, H * .14, H * .125, top, root)
            capsule(name + '_lenganbaju_b' + key, E, Tw - (Tw - E).normalized() * H * .02, H * .125, H * .1, top, root)
            torus(name + '_manset' + key, Tw - (Tw - E).normalized() * H * .03, H * .09, H * .03, top, root, axis=(Tw - E))
        else:
            capsule(name + '_lenganbaju_a' + key, S, E, H * .15, H * .135, top, root)
            capsule(name + '_lenganbaju_b' + key, E, Tw - (Tw - E).normalized() * H * .04, H * .135, H * .12, top, root)
            torus(name + '_manset' + key, Tw - (Tw - E).normalized() * H * .06, H * .11, H * .035, mat('s_mantel2', SK['s_mantel2'], .8), root, axis=(Tw - E))
    # --- legs (IK to feet) ---
    lt, ls = P['paha'] * H, P['betis'] * H
    knees = {}
    for s, key in ((-1, 'L'), (1, 'R')):
        Hj = pel + Vector((s * hw * .55, 0, .03))
        F = pose.get('foot_' + key, Vector((s * hw * .6, 0, z('mata_kaki'))))
        pole = pose.get('knee_' + key, Vector((0, -1, .1)))
        K, A = ik(Hj, F, lt, ls, pole); knees[key] = K
        capsule(name + '_paha' + key, Hj, K, H * .16, H * .12, leg if not U else skin, root)
        capsule(name + '_betis' + key, K, A, H * .12, H * .075, leg if not U else skin, root)
        fwd = Vector((0, -1, 0)); fl = P['telapak'] * H
        # shoe
        loft(name + '_sepatu' + key, [(A + Vector((0, H * .1, -z('mata_kaki') * .55)), fwd, H * .1, H * .08), (A + Vector((0, -fl * .2, -z('mata_kaki') * .6)), fwd, H * .115, H * .09),
                                      (A + Vector((0, -fl * .62, -z('mata_kaki') * .7)), fwd, H * .1, H * .065)], shoe, root, 14)
        if U:
            capsule(name + '_jeans_paha' + key, Hj + Vector((0, 0, .02)), K, H * .19, H * .15, leg, root)
            capsule(name + '_jeans_betis' + key, K, A + (K - A).normalized() * H * .25, H * .15, H * .14, leg, root)
            torus(name + '_lipatan' + key, A + (K - A).normalized() * H * .25, H * .14, H * .04, mat('u_lipat', SK['u_lipat'], .8), root, axis=(K - A))
            capsule(name + '_kaus_kaki' + key, A + (K - A).normalized() * H * .2, A, H * .085, H * .08, red, root, 10, 1, 1)
        else:
            for i in range(3):  # striped socks
                c0 = A + (K - A).normalized() * H * (.08 + i * .07)
                torus(name + '_kaos%d' % i + key, c0, H * .08, H * .028, red if i % 2 == 0 else white, root, axis=(K - A))
    # --- clothing torso ---
    if U:
        sv = [(at('selangkang') + up * .05, up, hw * 1.25, H * .34), (at('pinggul'), up, hw * 1.28, H * .35), (at('pinggang'), up, hw * 1.2, H * .33),
              (at('dada'), up, sw * 1.02, H * .35), (at('bahu') - up * .01, up, sw * .98, H * .3), (at('pangkal_leher') + up * .01, up, H * .2, H * .18)]
        loft(name + '_sweater', sv, top, root, 20, cap0=True, cap1=False)
        torus(name + '_kerah', at('pangkal_leher') + up * .015, H * .17, H * .03, white, root, axis=up, sx=1.0, sy=.95)
        torus(name + '_karet', at('selangkang') + up * .06, hw * 1.2, H * .04, top, root, axis=up, sx=1, sy=H * .33 / (hw * 1.2))
        for i in range(9):  # red dashed stitch across chest
            a0 = -1.05 + i * .26; c = at('dada') - up * .015; ry = H * .355; rx = sw * 1.03
            p0 = c + Vector((rx * math.sin(a0), -ry * math.cos(a0), 0)); p1 = c + Vector((rx * math.sin(a0 + .15), -ry * math.cos(a0 + .15), 0))
            capsule(name + '_jahitan%d' % i, p0, p1, H * .014, H * .014, red, root, 8, 1, 1)
        # crotch / hips of jeans
        loft(name + '_celana', [(at('selangkang') - up * .04, up, hw * 1.12, H * .3), (at('pinggul'), up, hw * 1.15, H * .31)], leg, root, 16)
    else:
        hem = (pel + Vector((0, 0, 0))) - up * (H * .55 if not sit else H * .1)
        cv = [(hem, up, hw * 1.62, H * .5), (at('selangkang'), up, hw * 1.42, H * .42), (at('pinggang'), up, hw * 1.2, H * .34),
              (at('dada'), up, sw * 1.05, H * .37), (at('bahu') - up * .01, up, sw * 1.0, H * .31), (at('pangkal_leher') + up * .01, up, H * .2, H * .19)]
        if sit:  # coat drapes over thighs
            cv[0] = (pel + Vector((0, -H * .9, -H * .05)), Vector((0, -1, .3)), hw * 1.5, H * .25)
        loft(name + '_mantel', cv, top, root, 22, cap0=True, cap1=False)
        tog = mat('kancing', '#EFE3CB', .5)
        for i in range(4):
            c = at('dada') - up * (i * H * .3) + Vector((0, -H * .37 - (i * .005), 0))
            capsule(name + '_kancing%d' % i, c - Vector((H * .06, 0, 0)), c + Vector((H * .06, 0, 0)), H * .022, H * .022, tog, root, 8, 1, 1)
        # scarf: thick ring + hanging tail with red stripes
        sc = mat('s_syal', SK['s_syal'], .95, fuzz=200)
        torus(name + '_syal', at('pangkal_leher') + up * .03, H * .21, H * .085, sc, root, axis=up)
        tail0 = at('pangkal_leher') + Vector((H * .16, -H * .4, -H * .06))
        loft(name + '_ekorsyal', [(tail0, Vector((0, -.25, -1)), H * .13, H * .022), (tail0 + Vector((0, -H * .05, -H * .65)), Vector((0, -.05, -1)), H * .14, H * .022)], sc, root, 10)
        for i in range(3):
            c = tail0 + Vector((0, -H * .02 - i * .004, -H * (.2 + i * .14)))
            loft(name + '_garis%d' % i, [(c, Vector((0, -.05, -1)), H * .143, H * .027), (c + Vector((0, 0, -H * .035)), Vector((0, -.05, -1)), H * .143, H * .027)], red, root, 10, 1)
        # bag on right hip with strap
        if not pose.get('no_bag'):
            bag = loft(name + '_tas', [(at('pinggul') + Vector((sw * 1.15, -H * .05, -H * .3)), Vector((0, 0, 1)), H * .2, H * .07),
                                       (at('pinggul') + Vector((sw * 1.15, -H * .05, H * .05)), Vector((0, 0, 1)), H * .2, H * .07)], mat('s_tas', SK['s_tas'], .5), root, 12)
            capsule(name + '_tali', shoulder_c + Vector((-sw * .7, -H * .1, -.01)), at('pinggul') + Vector((sw * 1.15, -H * .1, H * .05)), H * .02, H * .02, mat('s_tas', SK['s_tas'], .5), root, 8, 1, 2)
    return root
