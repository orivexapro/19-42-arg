"""Run in Blender on the archived R06 scene to prepare the native Full HD master."""
from pathlib import Path
import bpy

source = Path(bpy.data.filepath)
if source.name != '19-41_braise_r06.blend':
    raise ValueError('Open the approved R06 scene first')
scene = bpy.context.scene
scene.render.resolution_x = 1920
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100
scene.render.filepath = '//../braise-final-r01/f_'
scene.render.use_overwrite = False
scene.render.image_settings.file_format = 'PNG'
editor = scene.sequence_editor_create()
for channel, (stem, label) in enumerate([
    ('door','Porte et loquet'), ('steps','Chaussures'), ('chair','Fauteuil'),
    ('computer','Interrupteur et ventilation'), ('exterior','Paris derrière la baie')
], start=1):
    audio = source.parent.parent / 'audio/final-r01' / (stem + '.wav')
    if not audio.is_file():
        raise FileNotFoundError(f'Print the stems with mix_final_r01.py first: {audio}')
    strip = editor.strips.new_sound(label, str(audio), channel=channel, frame_start=1)
    strip.sound.filepath = '//../audio/final-r01/' + audio.name
# Picture is always rendered by the approved 3-D camera and compositor.
scene.render.use_sequencer = False
scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(source.with_name('19-41_Paris-Braise_FINAL_R01.blend')))
