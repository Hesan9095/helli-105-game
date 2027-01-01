import {img} from './design.js'
import * as T from 'three/webgpu'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'


const pi=Math.PI,sin=Math.sin,cos=Math.cos,cache={},cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,12,9),plane=new T.PlaneGeometry()
function add(p,n,x=0,y=0,z=0){p.add(n);n.position.set(x,y,z);return n}
const group=(p,...v)=>add(p,new T.Group(),...v)
function mesh(p,g,c,x,y,z,w,h,d){
 const mat=c.isMaterial?c:(cache[c]??=new T.MeshLambertMaterial({color:c}))
 const n=add(p,new T.Mesh(g,mat),x,y,z);n.scale.set(w,h,d);return n
}
const box=(p,c,...v)=>mesh(p,cube,c,...v),egg=(p,c,...v)=>mesh(p,sphere,c,...v)
function basic(color,opt={}){return new T.MeshBasicMaterial({color,...opt})}
function paint(fn,w=512,h=512){let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'),w,h);let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const flat=new T.MeshLambertMaterial({vertexColors:true})
function fuse(g){
 let parts=[]
 for(const n of [...g.children]){
 if(n.userData.keep||!n.isMesh||!n.material.isMeshLambertMaterial||n.material.map||n.material.vertexColors)continue
 let a=n.geometry.clone();n.updateMatrix();a.applyMatrix4(n.matrix)
 let col=new Float32Array(a.attributes.position.count*3)
 for(let i=0;i<col.length;i+=3)n.material.color.toArray(col,i)
 a.setAttribute('color',new T.BufferAttribute(col,3));parts.push(a);g.remove(n)
 }
 if(parts.length)add(g,new T.Mesh(mergeGeometries(parts),flat))
 return g
}
const glowTex=paint(c=>{let g=c.createRadialGradient(256,256,0,256,256,256);g.addColorStop(0,'white');g.addColorStop(.24,'#ffffff82');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,512,512)})
function glow(p,col,x,y,z,w,h,opacity=.6){let s=add(p,new T.Sprite(new T.SpriteMaterial({map:glowTex,color:col,opacity,transparent:true,blending:T.AdditiveBlending,depthWrite:false})),x,y,z);s.scale.set(w,h,1);return s}
const sh=basic(0x000000,{map:glowTex,transparent:true,opacity:.95,depthWrite:false})
function shadow(p,w,h){mesh(p,plane,sh,0,.045,0,w,h,1).rotation.x=-pi/2}
const textures=new Map(),assets={},dark=0x141b20,brass=0xb78a41
const metal=new T.MeshPhongMaterial({color:0x283336,specular:0x445462})
function texture(image){
 if(!textures.has(image)){
 const tex=new T.CanvasTexture(image);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;textures.set(image,tex)
 }
 return textures.get(image)
}
function material(map,emission=.24,shininess=5){
 return new T.MeshPhongMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:emission,shininess,specular:0x273b4a})
}

export {T,pi,cos,sin,cache,cube,sphere,plane,group,mesh,add,box,egg,basic,paint,flat,fuse,glowTex,glow,sh,shadow,textures,texture,material,dark,brass,metal}
export function rod(p,c,a,b,r,top=r){
 const v=new T.Vector3(...a),z=new T.Vector3(...b),d=z.sub(v)
 let obj=mesh(p,cache['rod'+(top/r)]??=new T.CylinderGeometry(top/r,1,1,10),c,...v.addScaledVector(d,.5).toArray(),r,d.length(),r)
 obj.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return obj
}
export function line(p,c,r,...pts){
 let path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)))
 return mesh(p,new T.TubeGeometry(path,pts.length*3,r,6,false),c,0,0,0,1,1,1)
}
export function skinGeom(rows,cols,at,reverse=false){
 let pos=[],idx=[],uv=[],colors=[]
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
 const [x,y,z,r,g,b]=at(i/cols,j/rows,i,j)
 pos.push(x,y,z);uv.push(i/cols,1-j/rows)
 if(r!=null)colors.push(r,g,b)
 if(i&&j){
 let n=j*(cols+1)+i,l=n-cols-1
 if(reverse)idx.push(l-1,l,n,l-1,n,n-1)
 else idx.push(l-1,n,l,l-1,n-1,n)
 }}
 const g=new T.BufferGeometry()
 g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 if(colors.length)g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals();return g
}
export function loft(p,c,rings,n=18){
 const geo=skinGeom(rings.length-1,n,(u,v,i,j)=>{
 let [y,w,h,z=0,x=0]=rings[j]
 return [x+sin(2*pi*u)*w,y,z+cos(2*pi*u)*h]
 },true)
 return mesh(p,geo,c,0,0,0,1,1,1)
}
export function sign(text,color='#15413e',ink='#fff3d9',size=70){
 let key=text+color+ink
 return cache[key]??=basic(0xffffff,{map:paint((b,w,h)=>{
 b.fillStyle=color;b.fillRect(0,0,w,h);b.strokeStyle=ink;b.lineWidth=3;b.strokeRect(7,7,w-14,h-14)
 b.font='900 '+size+'px V, Tahoma';b.textAlign='center';b.fillStyle=ink;b.textBaseline='middle';b.fillText(text,w/2,h*.54,w-40)
 },512,128)})
}
export function tag(p,str,x,y,z,w,h,...opts){return mesh(p,plane,sign(str,...opts),x,y,z,w,h,1)}



export function fabric(c,k){
 const map=cache['weave'+k]??=paint((b,w,h)=>{
 const a=img.textiles,r=a.width/2,t=a.height/2
 b.drawImage(a,k%2*r+3,Math.floor(k/2)*t+3,r-6,t-6,0,0,w,h)
 if(k===1||k===2){
 b.fillStyle=k===1?'#ffffff4a':'#ffffff65'
 b.fillRect(0,0,w,h)
 }
 })
 return cache['fab'+k+'-'+c]??=new T.MeshLambertMaterial({color:c,map})
}
