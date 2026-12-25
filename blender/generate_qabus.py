"""Procedural Blender starting model for Gonbad-e Qabus tower.
This is a stylized architectural blockout, not a survey-grade reconstruction.
Refine proportions and brick details against measured references before public use.
Run: blender -b --python blender/generate_qabus.py
"""
import bpy, math
from mathutils import Vector

bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.delete(use_global=False)
def mat(name,color,rough=0.82,metal=0.0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.roughness=rough; m.metallic=metal; return m
brick=mat("Warm historic fired brick",(0.48,0.27,0.14))
highlight=mat("Raised brick bands",(0.68,0.46,0.27))
dark=mat("Recess shadow",(0.16,0.09,0.05))
def cylinder(name,r1,r2,depth,z,verts=10,material=brick):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=depth, location=(0,0,z))
    o=bpy.context.object; o.name=name; o.data.materials.append(material); return o
# Decagonal, slightly tapering shaft and conical roof
cylinder("Decagonal shaft",7.0,5.7,25.0,12.5)
cylinder("Conical roof",5.9,0.0,8.5,29.25)
cylinder("Foundation plinth",7.8,7.8,1.1,0.55)
# Horizontal masonry bands
for i in range(1,26):
    z=i*0.94
    bpy.ops.mesh.primitive_torus_add(major_radius=7.0-(z/25)*1.3, minor_radius=0.10, major_segments=10, minor_segments=6, location=(0,0,z))
    bpy.context.object.name=f"Raised brick course {i:02d}"; bpy.context.object.data.materials.append(highlight)
# Ten subtle vertical arrises
for i in range(10):
    a=2*math.pi*i/10
    bpy.ops.mesh.primitive_cube_add(size=1, location=(6.1*math.cos(a),6.1*math.sin(a),12.5))
    o=bpy.context.object; o.name=f"Vertical arris {i+1:02d}"; o.dimensions=(0.22,0.22,24.5); o.rotation_euler[2]=a; o.data.materials.append(highlight)
# Camera and studio lighting
bpy.ops.object.camera_add(location=(35,-48,32)); cam=bpy.context.object
cam.rotation_euler=(Vector((0,0,16))-cam.location).to_track_quat("-Z","Y").to_euler()
cam.data.lens=55; bpy.context.scene.camera=cam
for name,loc,power,size,color in [("Key", (12,-18,35),4200,12,(1.0,0.78,0.52)),("Rim",(-18,8,25),3200,10,(0.25,0.65,1.0))]:
    bpy.ops.object.light_add(type="AREA", location=loc); l=bpy.context.object; l.name=name; l.data.energy=power; l.data.shape="DISK"; l.data.size=size; l.data.color=color
    l.rotation_euler=(Vector((0,0,14))-l.location).to_track_quat("-Z","Y").to_euler()
scene=bpy.context.scene; scene.render.engine="BLENDER_EEVEE_NEXT"; scene.render.resolution_x=1080; scene.render.resolution_y=1920; scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"; scene.render.film_transparent=True
bpy.ops.wm.save_as_mainfile(filepath="assets/qabus_blockout.blend")
bpy.ops.render.render(write_still=True)
