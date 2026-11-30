"""Build R06 from the packed R05 with Blender 5.2.2, keeping action keys intact."""
import math
from pathlib import Path

import bpy
from mathutils import Vector

S = bpy.context.scene
O = bpy.data.objects
cine = Path(bpy.data.filepath).parent.parent
if Path(bpy.data.filepath).name != '19-41_braise_r05.blend':
    raise RuntimeError('Open the R05 source before running this script')
S.frame_set(1)

def surface(name, color, roughness=.72, metal=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = roughness
    b.inputs['Metallic'].default_value = metal
    return m

def wash(m, dark, light, scale, stretch=(1,1,1)):
    # Broad limited-value bands replace photographic detail on wood and cloth.
    tree = m.node_tree
    n = tree.nodes
    link = tree.links.new
    uv = n.new('ShaderNodeTexCoord')
    vector = n.new('ShaderNodeVectorMath')
    vector.operation = 'MULTIPLY'
    vector.inputs[1].default_value = stretch
    link(uv.outputs['Generated'], vector.inputs[0])
    noise = n.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = scale
    noise.inputs['Detail'].default_value = 1.1
    link(vector.outputs[0], noise.inputs['Vector'])
    ramp = n.new('ShaderNodeValToRGB')
    ramp.color_ramp.interpolation = 'EASE'
    for t,c in zip(ramp.color_ramp.elements,[dark,light]):
        t.color = (*c,1)
    ramp.color_ramp.elements[0].position=.23
    ramp.color_ramp.elements[1].position=.77
    link(noise.outputs['Fac'],ramp.inputs[0])
    link(ramp.outputs[0],n['Principled BSDF'].inputs['Base Color'])

def coat(o,m):
    o.data.materials.clear()
    o.data.materials.append(m)

def simplify(o,ratio,flat=True):
    dec=o.modifiers.new('R06 • silhouette','DECIMATE')
    dec.ratio=ratio
    if flat:
        for p in o.data.polygons:p.use_smooth=False
    return dec

wood=surface('R06 • chêne ciré',(.30,.157,.081),.64)
wash(wood,(.20,.099,.055),(.42,.255,.145),3.4,(.48,7,4))
woodrail=surface('R06 • hêtre huilé',(.33,.19,.10),.65)
wash(woodrail,(.24,.13,.071),(.36,.225,.145),2,(1.1,4,2))
wool=surface('R06 • laine pétrole',(.069,.139,.165),.91)
wash(wool,(.052,.103,.129),(.105,.185,.208),3.1)
desk=O['WoodenTable_01']
coat(desk,wood)
dec=desk.modifiers.new('R06 • faces coplanaires','DECIMATE')
dec.decimate_type='DISSOLVE';dec.angle_limit=math.radians(1.2)
chair=O['modern_arm_chair_01']
chair.data.materials[0]=woodrail;chair.data.materials[1]=wool
for p in chair.data.polygons:p.use_smooth=(p.material_index==0)
# Dissolve coplanar seams only. Both the cushion and wooden rail contribute to the original grip.
coplanar=chair.modifiers.new('R06 • plans du fauteuil','DECIMATE')
coplanar.decimate_type='DISSOLVE'
coplanar.angle_limit=math.radians(.025)
coplanar.delimit={'MATERIAL','SHARP'}
lamp=O['industrial_pipe_lamp']
lacquer=surface('R06 • émail bleu nuit',(.055,.105,.135),.42,.26)
coat(lamp,lacquer);simplify(lamp,.53)
skin=O['Avery | anatomical body']
# Preserve the skinned mesh at every joint. Normals soften fingers while larger dorsal facets catch light.
for p in skin.data.polygons:
    finger=any(skin.vertex_groups[g.group].name!='hand_r' and g.weight>.17
               for i in p.vertices for g in skin.data.vertices[i].groups)
    p.use_smooth=finger
coat(skin,surface('R06 • carnations',(.35,.152,.092),.72))
sleeve=next(o for o in O if o.name.startswith('Avant-bras'))
sleeve.data.materials[0]=surface('R06 • sergé encre',(.035,.085,.123),.90)
for p in sleeve.data.polygons:p.use_smooth=True
shell=surface('R06 • alliage canon de fusil',(.038,.057,.082),.54,.24)
keycap=surface('R06 • touches ardoise',(.039,.061,.078),.70)
for name in ['Lid','Base','Display bezel','Trackpad','Keyboard keys']:
    o=O[name]
    coat(o,keycap if name=='Keyboard keys' else shell)
    dec=o.modifiers.new('R06 • arêtes de fabrication','DECIMATE')
    dec.decimate_type='DISSOLVE';dec.angle_limit=math.radians(.8)
mouse=O['Souris • coque graphite']
# Chalk legends sit on the individual key tops, read from the seated journalist.
ink=surface('R06 • sérigraphie des touches',(.49,.57,.59),.88)
rows=[
    (-1.379,[.780,.754,.728,.703,.677,.651,.626,.600,.574,.549,.523,.497,.472,.446,.420],'Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Ins Sup'),
    (-1.358,[.780,.754,.728,.703,.677,.651,.626,.600,.574,.549,.523,.497,.472,.433],'² 1 2 3 4 5 6 7 8 9 0 ° + Retour'),
    (-1.333,[.773,.741,.715,.690,.664,.638,.613,.587,.562,.536,.510,.485,.459,.427],'Tab A Z E R T Y U I O P ^ $ *'),
    (-1.307,[.770,.735,.709,.683,.658,.632,.606,.581,.555,.529,.504,.478,.436],'Verr Q S D F G H J K L M % Entrée'),
    (-1.281,[.764,.722,.696,.671,.645,.619,.594,.568,.542,.517,.491,.443],'Maj W X C V B N , . / ! Maj'),
    (-1.256,[.780,.754,.728,.699,.526,.497,.472,.420],'Ctrl Fn Sys Alt AltGr Ctrl < >')]
for y,centers,labels in rows:
    for x,letter in zip(centers,labels.split(),strict=True):
        font=bpy.data.curves.new('Encre • '+letter,'FONT')
        font.body=letter;font.size=.0067 if len(letter)>1 else .009
        font.align_x='CENTER';font.align_y='CENTER';font.resolution_u=2
        ob=O.new('Touche • '+letter,font);S.collection.objects.link(ob)
        ob.parent=O['ASSET_CC0_Innerscene_Laptop']
        ob.matrix_parent_inverse=ob.parent.matrix_world.inverted()
        ob.location=(x,y,.78386);ob.rotation_euler.z=math.pi;font.materials.append(ink)
delta=Vector((-.787,.028,0))
mouse.location+=delta;O['Molette'].location+=delta
coat(mouse,surface('R06 • coque souris',(.078,.144,.169),.48,.08))
simplify(mouse,.72)
steel=surface('R06 • nickel satiné',(.105,.133,.155),.25,.48)
for name in ['Long_Horizontal_Lever','Handle_Rose']:
    coat(O[name],steel)
    for p in O[name].data.polygons:p.use_smooth=False
coat(O['Entrance_Door'],surface('R06 • bleu de porte',(.115,.259,.37),.69))
plaster=surface('R06 • enduit craie',(.84,.862,.865),.94)
for o in O:
    if o.type=='MESH' and o.name.startswith(('Wall_','Façade intérieure','Ceiling')):
        coat(o,plaster)
floor=surface('R06 • sol minéral',(.30,.36,.40),.86)
wash(floor,(.255,.31,.354),(.345,.405,.435),3)
coat(O['Floor'],floor)

# Light entering the room is attributed to the window, lamp and active display.
for o in O:
    if o.type=='LIGHT':o.hide_render=True
world=S.world.node_tree.nodes['Background']
world.inputs[0].default_value=(.38,.47,.58,1);world.inputs[1].default_value=.24
S.view_settings.exposure=-.07
def area(name,loc,aim,energy,color,size):
    data=bpy.data.lights.new(name,'AREA')
    o=O.new(name,data);S.collection.objects.link(o);o.location=loc
    o.rotation_euler=(Vector(aim)-o.location).to_track_quat('-Z','Y').to_euler()
    data.energy=energy;data.color=color;data.shape='DISK';data.size=size
    return o
daylight=area('R06 • ciel traversant la baie',(-1.18,-2.14,1.78),(.05,.9,.96),91,(.70,.79,1),1.55)
# A broad bounce off the opposite white wall tracks the window's natural light.
return_light=area('R06 • retour du jour sur enduit',(1.89,.53,1.73),(.42,-.45,.68),0,(.78,.87,1),1.9)
drv=return_light.data.driver_add('energy').driver
var=drv.variables.new();var.name='window';var.targets[0].id_type='LIGHT'
var.targets[0].id=daylight.data;var.targets[0].data_path='energy';drv.expression='window * .39'
fire=area('R06 • réverbération des foyers',(-1.64,-2.13,1.25),(.19,-.75,1),14,(1,.20,.085),1.15)
fire.data.driver_add('energy').driver.expression='15+1.7*sin(frame*.22)+.7*sin(frame*.54)'
# The corridor is open behind the starting camera. A skylight here models exterior daylight.
area('R06 • ciel du palier',(1.42,3.65,2.48),(.15,2.18,1.04),60,(.71,.80,1),1.45)
root=O['ASSET_industrial_pipe_lamp']
root.location.x-=.17
root.rotation_euler.z-=math.radians(41)
bpy.context.view_layer.update()
# Find the broad circular lip of the shade from its mesh, then place the emitting surface inside it.
shade=[lamp.matrix_world@v.co for v in lamp.data.vertices]
head=[p for p in shade if p.z>1.30]
center=sum(head,Vector())/len(head)
desk_target=Vector((.29,-1.21,.77))
direction=(desk_target-center).normalized()
lamp_point=center+direction*.115
bulb=O['industrial_pipe_lamp_bulb']
# The original import has a loose bulb down by the base. Relocate it into the shade.
bulb_center=sum((bulb.matrix_world@v.co for v in bulb.data.vertices),Vector())/len(bulb.data.vertices)
matrix=bulb.matrix_world.copy()
matrix.translation+=lamp_point-bulb_center
bulb.matrix_world=matrix
bulbmat=surface('R06 • opaline allumée',(1,.79,.55),.36)
b=bulbmat.node_tree.nodes['Principled BSDF'];b.inputs['Emission Color'].default_value=(1,.65,.31,1);b.inputs['Emission Strength'].default_value=3.1
coat(bulb,bulbmat)
practical=area('R06 • liseuse tungstène',lamp_point+direction*.060,desk_target,11,(1,.67,.40),.18)
practical.data.specular_factor=.22
O['Screen'].active_material.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.002
panel=area('R06 • luminance de la dalle',(.60,-1.38,.997),(.57,-.81,.77),0,(.54,.74,1),.35)
for f,power in [(1,0),(364,0),(381,.45),(401,2.1)]:
    panel.data.energy=power;panel.data.keyframe_insert('energy',frame=f)

# Project the painting onto three separately positioned contour meshes.
# Coordinates below are hand-traced in the 800 x 400 composition study.
plate=O['Paris_Panorama_Original'];plate.hide_render=True
image=bpy.data.images.load(str(cine/'source_assets/generated/paris-braise-r06.png'))
S.frame_set(132);eye=S.camera.matrix_world.translation.copy()
reference_y=-2.22
def world_xy(u,v,y):
    ratio=(y-eye.y)/(reference_y-eye.y)
    return eye+(Vector((-.91-(u-.5)*3.64,reference_y,1.52+(v-.5)*1.82))-eye)*ratio

front=[(0,314),(19,313),(24,302),(33,301),(34,315),(69,319),(76,315),(97,320),(100,310),(116,308),(117,320),(142,321),(145,310),(165,311),(166,319),(202,330),(213,325),(237,325),(243,292),(274,293),(276,314),(310,324),(336,318),(362,320),(380,326),(407,322),(425,329),(447,343),(469,335),(473,287),(489,286),(491,306),(512,310),(521,318),(551,328),(583,320),(606,317),(618,306),(645,305),(648,315),(689,324),(711,330),(750,331),(770,323),(800,326)]
mid=[(0,286),(39,276),(62,278),(93,269),(137,273),(169,281),(202,277),(232,273),(276,276),(316,279),(346,270),(372,272),(395,276),(426,271),(449,279),(475,271),(500,273),(525,266),(557,273),(585,270),(612,266),(643,274),(675,273),(705,264),(734,272),(772,266),(800,272)]

def matte(name,depth,contour,haze,animate):
    mat=bpy.data.materials.new(name);mat.use_nodes=True
    nt=mat.node_tree;nt.nodes.clear();new=nt.nodes.new;link=nt.links.new
    uv=new('ShaderNodeTexCoord');sep=new('ShaderNodeSeparateXYZ');link(uv.outputs['UV'],sep.inputs[0])
    u,v=sep.outputs[:2]
    def op(typ,a,b=0):
        n=new('ShaderNodeMath');n.operation=typ
        for inp,val in zip(n.inputs,(a,b)):
            if isinstance(val,(float,int)):inp.default_value=val
            else:link(val,inp)
        return n.outputs[0]
    def clamp(x):return op('MINIMUM',1,op('MAXIMUM',0,x))
    def noise(freq,speed):
        n=new('ShaderNodeTexNoise');n.noise_dimensions='4D';n.inputs['Scale'].default_value=freq
        link(uv.outputs['UV'],n.inputs['Vector']);n.inputs['W'].driver_add('default_value').driver.expression=f'frame*{speed}'
        return op('SUBTRACT',n.outputs[0],.5)
    sample=uv.outputs['UV']
    strength=1.0
    if animate:
        smoke=0;flame=0
        for x,y in [(43,242),(120,276),(256,239),(422,238),(614,248),(747,254)]:
            h=op('SUBTRACT',v,1-y/400)
            dx=op('SUBTRACT',u,x/800)
            core=clamp(op('SUBTRACT',1,op('MULTIPLY',op('ABSOLUTE',dx),70)))
            flame=op('MAXIMUM',flame,op('MULTIPLY',core,clamp(op('SUBTRACT',1,op('MULTIPLY',op('ABSOLUTE',h),43)))))
            width=op('ADD',.014,op('MULTIPLY',op('MAXIMUM',0,h),.22))
            plume=clamp(op('SUBTRACT',1,op('DIVIDE',op('ABSOLUTE',op('SUBTRACT',dx,op('MULTIPLY',h,.58))),width)))
            smoke=op('MAXIMUM',smoke,op('MULTIPLY',plume,op('MULTIPLY',clamp(op('MULTIPLY',h,36)),clamp(op('MULTIPLY',op('SUBTRACT',.24,h),13)))))
        sky=clamp(op('MULTIPLY',op('SUBTRACT',v,.61),4))
        tower_mask=clamp(op('MULTIPLY',op('SUBTRACT',op('ABSOLUTE',op('SUBTRACT',u,.643)),.017),42))
        drift=new('ShaderNodeValue');drift.outputs[0].driver_add('default_value').driver.expression='.011*sin(frame*.006)'
        wind=noise(32,.022);ember=noise(80,.094)
        offset=new('ShaderNodeCombineXYZ');link(op('ADD',op('MULTIPLY',drift.outputs[0],op('MULTIPLY',sky,tower_mask)),op('MULTIPLY',wind,op('MULTIPLY',smoke,.031))),offset.inputs[0])
        link(op('ADD',op('MULTIPLY',wind,op('MULTIPLY',smoke,.027)),op('MULTIPLY',ember,op('MULTIPLY',flame,.024))),offset.inputs[1])
        vec=new('ShaderNodeVectorMath');vec.operation='ADD';link(sample,vec.inputs[0]);link(offset.outputs[0],vec.inputs[1]);sample=vec.outputs[0]
        strength=op('ADD',1.13,op('MULTIPLY',flame,op('ADD',.35,op('MULTIPLY',ember,1.5))))
    # Reflect only peripheral blocks when the seated observer sees past the main painting.
    edge=new('ShaderNodeSeparateXYZ');link(sample,edge.inputs[0]);uu=edge.outputs[0]
    overflow=op('MAXIMUM',0,op('MAXIMUM',op('SUBTRACT',0,uu),op('SUBTRACT',uu,1)))
    fold=op('PINGPONG',overflow,.19)
    wrapped=op('ADD',clamp(uu),op('MULTIPLY',fold,op('SUBTRACT',op('LESS_THAN',uu,0),op('GREATER_THAN',uu,1))))
    remap=new('ShaderNodeCombineXYZ');link(wrapped,remap.inputs['X']);link(edge.outputs[1],remap.inputs['Y'])
    tex=new('ShaderNodeTexImage');tex.image=image;tex.extension='MIRROR';link(remap.outputs[0],tex.inputs[0])
    air=new('ShaderNodeMixRGB');air.inputs[0].default_value=haze;air.inputs[2].default_value=(.168,.058,.092,1);link(tex.outputs[0],air.inputs[1])
    emission=new('ShaderNodeEmission');link(air.outputs[0],emission.inputs[0])
    if animate:link(strength,emission.inputs[1])
    else:emission.inputs[1].default_value=1.03
    link(emission.outputs[0],new('ShaderNodeOutputMaterial').inputs[0])
    verts=[];faces=[];coords=[]
    for i,(px,py) in enumerate(contour):
        u=px/800;v=1-py/400
        for row in (v,-.65):
            verts.append(world_xy(u,row,depth));coords.append((u,row))
        if i:faces.append((2*i-2,2*i-1,2*i+1,2*i))
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update()
    uvmap=mesh.uv_layers.new()
    for loop in mesh.loops:uvmap.data[loop.index].uv=coords[loop.vertex_index]
    o=O.new(name,mesh);S.collection.objects.link(o);mesh.materials.append(mat)
    return o
layers=[matte('R06 • ciel, tour et lointains',-94,[(-220,-90),(1020,-90)],.045,True),
        matte('R06 • îlots de pierre',-27,[(-200,286),*mid,(1000,274)],.024,False),
        matte('R06 • mansardes et souches',-10,[(-200,314),*front,(1000,326)],.002,False)]

# A reusable compositor asset, independent of scene and camera.
preset=bpy.data.node_groups.new('19-41 Cinematic Low Poly','CompositorNodeTree')
preset.interface.new_socket(name='Image',in_out='INPUT',socket_type='NodeSocketColor')
preset.interface.new_socket(name='Image',in_out='OUTPUT',socket_type='NodeSocketColor')
nodes=preset.nodes;link=preset.links.new
inp=nodes.new('NodeGroupInput');out=nodes.new('NodeGroupOutput')
glow=nodes.new('CompositorNodeGlare');glow.inputs['Type'].default_value='Fog Glow'
glow.inputs['Threshold'].default_value=1.6;glow.inputs['Strength'].default_value=.13
hue=nodes.new('CompositorNodeHueSat');hue.inputs['Saturation'].default_value=.96
link(inp.outputs[0],glow.inputs['Image']);link(glow.outputs['Image'],hue.inputs['Image']);link(hue.outputs[0],out.inputs[0])
for i,n in enumerate([inp,glow,hue,out]):n.location=(220*i,0)
preset.asset_mark();preset.use_fake_user=True
comp=bpy.data.node_groups.new('R06 • étalonnage','CompositorNodeTree')
comp.interface.new_socket(name='Image',in_out='OUTPUT',socket_type='NodeSocketColor')
render=comp.nodes.new('CompositorNodeRLayers');effect=comp.nodes.new('CompositorNodeGroup');effect.node_tree=preset
output=comp.nodes.new('NodeGroupOutput');comp.links.new(render.outputs['Image'],effect.inputs['Image']);comp.links.new(effect.outputs[0],output.inputs[0])
S.compositing_node_group=comp;S.render.use_compositing=True
S.render.compositor_device='GPU'
S.camera.data.dof.use_dof=True;S.camera.data.dof.aperture_fstop=8
S.camera.data.dof.aperture_blades=7
# Use the original gaze track for distances, with a rack through the window to the distant tower.
for f,d in [(1,1.04),(18,.92),(38,.77),(58,.82),(82,2.5),(99,6),(120,35),(145,35),(166,1.41),(193,1.0),(230,1.02),(260,1.13),(300,1.36),(328,1.38),(360,.90),(382,1.28),(411,1.15),(480,.361)]:
    S.camera.data.dof.focus_distance=d;S.camera.data.dof.keyframe_insert('focus_distance',frame=f)
S.render.use_motion_blur=True;S.render.motion_blur_shutter=.12
S.eevee.motion_blur_steps=1;S.eevee.taa_render_samples=48
S.eevee.shadow_ray_count=4;S.eevee.shadow_step_count=10
S.render.resolution_x=1280;S.render.resolution_y=720;S.render.resolution_percentage=100
S.render.filepath='//../braise-r06/f_';S.render.use_overwrite=False;S.render.use_sequencer=False
S.frame_set(1);bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(cine/'blender/19-41_braise_r06.blend'))
