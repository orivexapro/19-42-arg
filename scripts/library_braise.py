"""Export complete appendable collection assets, including hierarchy, maps and actions."""
from pathlib import Path
import bpy
out=Path(bpy.data.filepath).parent
objects=bpy.data.objects
components={
    'Braise — siège mobile':['ASSET_modern_arm_chair_01'],
    'Braise — table':['ASSET_WoodenTable_01'],
    'Braise — liseuse':['ASSET_industrial_pipe_lamp'],
    'Braise — poste ArchiveOS':['ASSET_CC0_Innerscene_Laptop','Interrupteur • course 2 mm','Souris • coque graphite','Molette'],
    'Braise — main et manche':['Journalist_Right_Hand_Rig'],
    'Braise — porte':['Door_Pivot'],
    'Braise — éclairage':[o.name for o in objects if o.type=='LIGHT'],
    'Braise — Paris animé':['Paris_Panorama_Original'],
}
revision06=Path(bpy.data.filepath).stem=='19-41_braise_r06'
assets=set()
if revision06:
    components['Braise — éclairage']=[o.name for o in objects if o.type=='LIGHT' and not o.hide_render]
    components['Braise — Paris animé']=['R06 • ciel, tour et lointains','R06 • îlots de pierre','R06 • mansardes et souches']
    components['Braise — menuiserie et enduit']=[o.name for o in objects if o.name.startswith(('Window_Frame','Window_Mullion','Façade intérieure','Chambranle','Traverse de porte','Appui de fenêtre'))]
    preset=bpy.data.node_groups['19-41 Cinematic Low Poly']
    assets.add(preset)
    # A minimal starter scene carries settings which do not belong to compositor nodes.
    source=bpy.context.scene
    template=bpy.data.scenes.new('19-41 Cinematic Low Poly')
    template.render.engine=source.render.engine
    template.compositing_node_group=source.compositing_node_group
    template.render.resolution_x=1280;template.render.resolution_y=720;template.render.resolution_percentage=100
    template.render.fps=30;template.frame_end=480
    template.view_settings.view_transform=source.view_settings.view_transform
    template.view_settings.look=source.view_settings.look;template.view_settings.exposure=source.view_settings.exposure
    template.render.use_motion_blur=True;template.render.motion_blur_shutter=source.render.motion_blur_shutter
    template.render.compositor_device=source.render.compositor_device
    template.eevee.taa_render_samples=source.eevee.taa_render_samples
    template.eevee.shadow_ray_count=source.eevee.shadow_ray_count;template.eevee.shadow_step_count=source.eevee.shadow_step_count
    template.world=source.world
    cd=source.camera.data.copy();cd.animation_data_clear();cd.dof.focus_distance=1.5
    cam=objects.new('Caméra • point de départ',cd)
    cam.matrix_world=source.camera.matrix_world.copy();template.collection.objects.link(cam);template.camera=cam
    template.use_fake_user=True;assets.add(template)
for label,roots in components.items():
    c=bpy.data.collections.new(label)
    for name in roots:
        root=objects[name]
        for o in (root,*root.children_recursive):
            if o.name not in c.objects:c.objects.link(o)
    c.asset_mark()
    c.asset_data.description='19:41 • éléments de la copie de revue. Animation en coordonnées de la scène à 30 i/s.'
    c.use_fake_user=True
    assets.add(c)
materials=[m.name for m in bpy.data.materials if m.name.startswith('R06 •')] if revision06 else ['Sol • linoléum bleu grisé','Sergé • encre']
for name in [*materials,'Porcelaine • profil laqué','Dalle • ArchiveOS']:
    m=bpy.data.materials[name];m.asset_mark();assets.add(m)
if revision06:
    bpy.ops.wm.save_as_mainfile(filepath=str(out/'19-41_bibliotheque_r06.blend'),copy=True,compress=True)
else:
    bpy.data.libraries.write(str(out/'19-41_bibliotheque_braise.blend'),assets,path_remap='RELATIVE',fake_user=True,compress=True)