// Depth-buffered CPU fallback. It consumes exactly the same scene graph and camera.
import {Matrix4,Matrix3,Vector3,Box3,Frustum,Color} from 'three/webgpu'
const maps=new WeakMap()
const clamp=(x,b=255)=>Math.max(0,Math.min(b,x))
function pixels(map){
 if(!map)return
 if(maps.has(map))return maps.get(map)
 let image=map.image,w=Math.min(768,image.width),h=Math.min(768,image.height)
 let canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 let c=canvas.getContext('2d',{willReadFrequently:true});c.drawImage(image,0,0,w,h)
 const tex={w,h,a:c.getImageData(0,0,w,h).data}
 maps.set(map,tex);return tex
}
export class CPU{
 constructor(canvas){
 this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});this.cpu=true
 this.scratch=new Float32Array(150000)
 }
 setSize(w,h,_,quality=1){
 const f=Math.min(1,Math.sqrt([208000,308000,550000][quality]/w/h));w=this.canvas.width=Math.floor(w*f);h=this.canvas.height=Math.floor(h*f)
 this.depth=new Float32Array(w*h);this.frame=this.ctx.createImageData(w,h)
 }
 dispose(){}
 render(scene,camera){
 scene.updateMatrixWorld();camera.updateMatrixWorld()
 const mat=new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 const frustum=new Frustum().setFromProjectionMatrix(mat),all=[],fx=[],points=[]
 const norm=new Matrix3(),local=new Matrix4(),light=scene.children.find(n=>n.isDirectionalLight),sun=light.position.clone().normalize(),ambient=scene.children.find(n=>n.isHemisphereLight)
 const lum=ambient.intensity*.43,bias=light.intensity*.28
 const fog=scene.fog,near=fog.near,far=fog.far
 const fogColor=fog.color.clone().convertLinearToSRGB(),fr=fogColor.r*255,fg=fogColor.g*255,fb=fogColor.b*255
 const spot=scene.children.find(n=>n.isSpotLight),beacons=scene.children.filter(n=>n.isPointLight&&n.intensity>0)
 const isRun=scene.children[0].visible
 const w=this.canvas.width,h=this.canvas.height,depth=this.depth,rgba=this.frame.data,c=this.ctx
 depth.fill(0)
 const bg=pixels(scene.background),skyLight=Math.sqrt(scene.backgroundIntensity)
 if(bg)for(let y=0;y<h;y++){
 let b=Math.min(bg.h-1,y*bg.h/h|0)*bg.w
 for(let x=0;x<w;x++){
 let i=(y*w+x)*4,j=(b+(x*bg.w/w|0))*4
 rgba[i]=bg.a[j]*skyLight;rgba[i+1]=bg.a[j+1]*skyLight;rgba[i+2]=bg.a[j+2]*skyLight;rgba[i+3]=255
 }}
 scene.traverseVisible(o=>{
 if(o.isSprite)fx.push(o)
 if(o.isPoints)points.push(o)
 if(o.isMesh&&frustum.intersectsObject(o))all.push(o)
 })
 // Front to back reduces overdraw. Transparent contact shadows come last.
 all.sort((a,b)=>(+a.material.transparent- +b.material.transparent)*500+(b.matrixWorld.elements[14]-a.matrixWorld.elements[14]))
 let verts=this.scratch
 const V=new Vector3(),Q=new Vector3()
 const mix=(p,q,f)=>p+(q-p)*f
 const draw=(a,b,d,tex,opacity)=>{
 const ax=verts[a],ay=verts[a+1],bx=verts[b],by=verts[b+1],dx=verts[d],dy=verts[d+1]
 const area=(bx-ax)*(dy-ay)-(by-ay)*(dx-ax)
 if(Math.abs(area)<.045)return
 const x1=Math.max(0,Math.ceil(Math.min(ax,bx,dx))),x2=Math.min(w-1,Math.floor(Math.max(ax,bx,dx)))
 const y1=Math.max(0,Math.ceil(Math.min(ay,by,dy))),y2=Math.min(h-1,Math.floor(Math.max(ay,by,dy)))
 if(x2<x1||y2<y1)return
 const ix=(dy-ay)/area,iy=(ax-dx)/area,jx=(ay-by)/area,jy=(bx-ax)/area
 const z0=verts[a+2],z1=verts[b+2],z2=verts[d+2]
 for(let y=y1;y<=y2;y++){
 let u=(x1-ax)*ix+(y-ay)*iy,v=(x1-ax)*jx+(y-ay)*jy
 for(let x=x1;x<=x2;x++,u+=ix,v+=jx){
 if(u<-.00003||v<-.00003||u+v>1.00003)continue
 let i=y*w+x,p=z0*(1-u-v),q=z1*u,r=z2*v,z=p+q+r
 if(depth[i]>=z)continue
 const f=1/z;p*=f;q*=f;r*=f
 let cr=verts[a+5]*p+verts[b+5]*q+verts[d+5]*r,cg=verts[a+6]*p+verts[b+6]*q+verts[d+6]*r,cb=verts[a+7]*p+verts[b+7]*q+verts[d+7]*r
 let alpha=opacity
 if(tex){
 let tx=clamp((verts[a+3]*p+verts[b+3]*q+verts[d+3]*r)*tex.w|0,tex.w-1),ty=clamp((verts[a+4]*p+verts[b+4]*q+verts[d+4]*r)*tex.h|0,tex.h-1),idx=(ty*tex.w+tx)*4
 cr*=tex.a[idx]/255;cg*=tex.a[idx+1]/255;cb*=tex.a[idx+2]/255;alpha*=tex.a[idx+3]/255
 }
 const haze=clamp((f-near)/(far-near),1),k=haze*haze*(3-2*haze)
 cr=mix(cr,fr,k);cg=mix(cg,fg,k);cb=mix(cb,fb,k)
 if(alpha>.98)depth[i]=z
 i*=4
 rgba[i]=mix(rgba[i],cr,alpha);rgba[i+1]=mix(rgba[i+1],cg,alpha);rgba[i+2]=mix(rgba[i+2],cb,alpha);rgba[i+3]=255
 }
 }
 }
 for(const obj of all){
 const geo=obj.geometry.userData.lod&&isRun&&obj.matrixWorld.elements[14]<-7?obj.geometry.userData.lod:obj.geometry,m=obj.material,tex=pixels(m.map),e=local.multiplyMatrices(mat,obj.matrixWorld).elements
 const {position:pos,normal,uv,color}=geo.attributes,idx=geo.index.array,n=pos.count
 if(n*8+40>verts.length)verts=this.scratch=new Float32Array(n*8+40)
 norm.getNormalMatrix(obj.matrixWorld)
 const M=obj.matrixWorld.elements
 if(M[14]<-74&&n>3500)continue
 const shade=m.color.clone().convertLinearToSRGB(),base=m.isMeshBasicMaterial
 for(let i=0,k=0;i<n;i++,k+=8){
 const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),w0=e[3]*x+e[7]*y+e[11]*z+e[15]
 verts[k]=e[0]*x+e[4]*y+e[8]*z+e[12];verts[k+1]=e[1]*x+e[5]*y+e[9]*z+e[13];verts[k+2]=w0
 verts[k+3]=uv.getX(i);verts[k+4]=1-uv.getY(i)
 let R=1,G=1,B=1
 if(!base){
 V.fromBufferAttribute(normal,i).applyNormalMatrix(norm)
 let val=.33*(1-(scene.userData.darkness||0)*.985)+(.63+V.y*.25)*lum+bias*Math.max(0,V.dot(sun))+(m.emissiveIntensity&&m.emissiveMap?m.emissiveIntensity:0)
 R=val*(fr>190?1.19:.79);G=val;B=val*(fr>fg?.83:1.16)
 if(isRun&&w0<39){
 Q.set(x,y,z).applyMatrix4(obj.matrixWorld)
 const highBeam=spot.distance>50
 const range=highBeam?21:11
 const center=spot.position.x+(spot.target.position.x-spot.position.x)*Math.min(1,Math.max(0,-Q.z/range))
 const t=spot.intensity*.0016*Math.exp(-((Q.x-center)**2+Q.y*Q.y+(Q.z+range*.78)**2*(highBeam?.032:.085))*.14)
 R+=t;G+=t*.81;B+=t*.46
 for(const light of beacons){
 const l=light.intensity*.35/(3+Q.distanceToSquared(light.position))
 R+=light.color.r*l;G+=light.color.g*l;B+=light.color.b*l
 }
 }
 }
 verts[k+5]=255*shade.r*Math.sqrt(R*(color?color.getX(i):1));verts[k+6]=255*shade.g*Math.sqrt(G*(color?color.getY(i):1));verts[k+7]=255*shade.b*Math.sqrt(B*(color?color.getZ(i):1))
 }
 // Clip triangles against the near plane before perspective division.
 const project=k=>{const z=1/verts[k+2];verts[k]=w*.5*(1+verts[k]*z);verts[k+1]=h*.5*(1-verts[k+1]*z);verts[k+2]=z}
 const clipped=[]
 for(let i=0;i<idx.length;i+=3){
 const a=idx[i]*8,b=idx[i+1]*8,d=idx[i+2]*8
 if(verts[a+2]>.15&&verts[b+2]>.15&&verts[d+2]>.15)continue
 if(verts[a+2]<=.15&&verts[b+2]<=.15&&verts[d+2]<=.15)continue
 let out=[],t=n*8,last=d
 for(let next of [a,b,d]){
 const aa=verts[last+2],bb=verts[next+2]
 if((aa>.15)!==(bb>.15)){
 for(let k=0;k<8;k++)verts[t+k]=mix(verts[last+k],verts[next+k],(.15-aa)/(bb-aa))
 out.push(t);t+=8
 }
 if(bb>.15){for(let k=0;k<8;k++)verts[t+k]=verts[next+k];out.push(t);t+=8}
 last=next
 }
 out.forEach(project)
 draw(out[0],out[1],out[2],tex,m.opacity);if(out.length===4)draw(out[0],out[2],out[3],tex,m.opacity)
 }
 for(let i=0;i<n;i++)if(verts[i*8+2]>.15)project(i*8);else verts[i*8+2]=-1
 for(let i=0;i<idx.length;i+=3){
 let a=idx[i]*8,b=idx[i+1]*8,d=idx[i+2]*8
 if(verts[a+2]>0&&verts[b+2]>0&&verts[d+2]>0)draw(a,b,d,tex,m.opacity)
 }
 }
 c.putImageData(this.frame,0,0)
 c.save();c.globalCompositeOperation='lighter'
 for(let o of fx){
 V.setFromMatrixPosition(o.matrixWorld).project(camera)
 if(Math.abs(V.x)>1.2||Math.abs(V.y)>1.2||Math.abs(V.z)>1)continue
 const x=w*(V.x+1)*.5,y=h*(1-V.y)*.5,z=(1-V.z)*5
 if(z<.012||depth[(y|0)*w+(x|0)]>z+.016)continue
 c.save();c.translate(x,y);c.scale(o.scale.x*h*z*.415,o.scale.y*h*z*.415)
 let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#'+o.material.color.getHexString());g.addColorStop(1,'transparent')
 c.globalAlpha=o.material.opacity;c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 if(points.length){c.fillStyle='#'+points[0].material.color.getHexString();c.globalAlpha=points[0].material.opacity}
 for(let o of points)for(let i=0;i<o.geometry.attributes.position.count;i++){
 V.fromBufferAttribute(o.geometry.attributes.position,i).project(camera)
 if(Math.abs(V.z)>1)continue
 let x=w*(V.x+1)*.5,y=h*(1-V.y)*.5,r=clamp((1-V.z)*h*.11,3.4)
 if(depth[(y|0)*w+(x|0)]<(1-V.z)*5)c.fillRect(x,y,r,r)
 }
 c.restore()
 }
}
