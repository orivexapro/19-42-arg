from pathlib import Path
import bpy, hashlib, struct
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

def pose_digest():
    s=bpy.context.scene
    objs=bpy.data.objects
    names=['FPV_Animation_Camera','FPV_Look_Target','Door_Pivot','Long_Lever_Grip_Pivot','ASSET_modern_arm_chair_01','Interrupteur • course 2 mm','Journalist_Right_Hand_Rig']
    digest=hashlib.sha256()
    for frame in range(1,481):
        s.frame_set(frame)
        matrices=[objs[n].matrix_world for n in names]
        matrices.extend(pb.matrix for pb in objs['Avery | anatomical body.rig'].pose.bones)
        for matrix in matrices:
            digest.update(struct.pack('<16f',*(c for row in matrix for c in row)))
    return digest.hexdigest()
path=Path(bpy.data.filepath)
digest=pose_digest()
s=bpy.context.scene
s.frame_set(325);cam=s.camera
right=cam.matrix_world.to_quaternion()@Vector((1,0,0))
keys=bpy.data.objects['Keyboard keys'];bounds=[keys.matrix_world@Vector(v) for v in keys.bound_box]
mouse=bpy.data.objects['Souris • coque graphite']
spacing=(mouse.matrix_world.translation.dot(right)-max(v.dot(right) for v in bounds))
print('CLEARANCE_MOUSE_CENTER_TO_RIGHT_EDGE_METRES',round(spacing,4))
assert spacing>.12
# Project two co-registered points on the near roofs and horizon from another camera position.
s.frame_set(132)
eye=cam.matrix_world.translation.copy();point=Vector((-.80,-2.22,1.36))
projected=[]
for y in [-10,-27,-94]:
    projected.append(eye+(point-eye)*(y-eye.y)/(point.y-eye.y))
for frame in [98,132,150]:
    s.frame_set(frame)
    xs=[world_to_camera_view(s,cam,p).x*1280 for p in projected]
    print('PARALLAX_PX',frame,round(abs(xs[0]-xs[-1]),2))
for o in [bpy.data.objects[n] for n in ['industrial_pipe_lamp','WoodenTable_01','modern_arm_chair_01','Keyboard keys','Avery | anatomical body','Souris • coque graphite']]:
    print('MESH',o.name,len(o.data.polygons),len(o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.polygons))
bpy.ops.wm.open_mainfile(filepath=str(path.with_name('19-41_braise_r05.blend')))
original=pose_digest()
print('ANIMATION_R05',original,'ANIMATION_R06',digest)
assert original==digest
