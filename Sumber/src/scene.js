import * as T from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';

import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {pol,RD,fmt as n} from './model.js';
import {download} from './files.js';
const V=(...a)=>new T.Vector3(...a),zero=[0,0,0],X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
function geom(g){let b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(g.v,3));b.setIndex(new T.BufferAttribute(g.index,1));let sm=toCreasedNormals(b,.45);b.dispose();return sm}
function mat(color,metalness=.22,roughness=.48){
 let m=new T.MeshPhongMaterial({color,specular:new T.Color().setScalar(.06+metalness*.49),shininess:Math.round(12+Math.pow(1-roughness,2)*100),side:T.DoubleSide});
 m.userData={metalness,roughness};return m
}
function studioLight(){
 const faces=[];
 for(let i=0;i<6;i++){
  let c=document.createElement('canvas');c.width=c.height=128;let ctx=c.getContext('2d');
  let g=ctx.createLinearGradient(0,0,0,128);
  for(let [v,col] of [[0,'#d7edff'],[.32,'#fafcff'],[.48,'#657e93'],[.52,'#37495b'],[.66,'#acbcc9'],[1,'#36495c']])g.addColorStop(v,col);
  ctx.fillStyle=i===2?'#e0ecf2':i===3?'#435163':g;ctx.fillRect(0,0,128,128);
  if(i!==2&&i!==3){ctx.fillStyle='#e5f4ff';ctx.fillRect(15,0,6,112);ctx.fillStyle='white';ctx.fillRect(95,0,20,88)}
  faces.push(c)
 }
 let map=new T.CubeTexture(faces);map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;return map
}
const materials={black:mat(0x10192b,.43,.38),rubber:mat(0x101827,.05,.78),mid:mat(0x38495b,.54,.32),steel:mat(0x71879b,.77,.26),chrome:mat(0xd1e1e9,.86,.23),blue:mat(0x255da1,.33,.38),orange:mat(0xf17a12,.31,.39),gold:mat(0xffb537,.58,.3),ice:mat(0xe4edf0,.28,.39),glass:mat(0x98cee7,.84,.11),wood:mat(0xcd9660,.03,.72),wood2:mat(0x906540,.04,.76),aqua:mat(0x049f9b,.2,.33),ray:new T.MeshBasicMaterial({color:0xff711c}),incoming:new T.MeshBasicMaterial({color:0x0084bf}),lens:mat(0x136080,.46,.14),pick:mat(0x00bab5,.17,.39)};
const cols={P01:'black',P02:'mid',P03:'orange',P04:'orange',P05:'black',P06:'orange',P07:'mid',P08:'black',P09:'gold',P10:'black',P11:'steel',P12:'orange',D01:'wood2',D02:'wood',D03:'wood',D04:'wood2',D05:'wood'};
function builder(model,S){
 let root=new T.Group(),{m,cad}=model,parts={},records=[],geos=new Set(),cg={},cache=new Map();
 const {D,F,r,R,d,u,p,H,z0,z1,z2,t,b,L,rod,rail,clip,off,theta,legs,pz,pitch,baseH,W}=m;
 for(let [k,g] of Object.entries(cad)){cg[k]=geom(g);geos.add(cg[k])}
 function get(key,fn){if(!cache.has(key)){let g=fn();geos.add(g);cache.set(key,g)}return cache.get(key)}
 function piece(parent,id,step,move=zero,pos=zero){
  let g=group(parent,...pos);g.name=id+' '+(model.list.find(a=>a.id===id)?.name||'');g.userData.id=id;
  let rec={g,id,step,move:V(...move),base:V(...pos)};records.push(rec);(parts[id]??=[]).push(rec);return g
 }
 function mesh(o,g,color,pos=zero){
  let a=new T.Mesh(g,materials[color]);a.userData.c=color;a.position.set(...pos);o.add(a);return a
 }
 function cyl(o,color,r,h,pos,axis='z',rr=r,seg=40){
  let g=get(['c',r,h,rr,seg].join(),()=>new T.CylinderGeometry(rr,r,h,seg));let a=mesh(o,g,color,pos);
  if(axis==='z')a.rotation.x=Math.PI/2;if(axis==='x')a.rotation.z=-Math.PI/2;return a
 }
 function box(o,col,w,h,l,pos){return mesh(o,get(['b',w,h,l].join(),()=>new T.BoxGeometry(w,h,l)),col,pos)}
 function line(o,col,r,a,b,seg=12){let v=V(...a),w=V(...b),h=w.distanceTo(v),ob=cyl(o,col,r,h,v.clone().lerp(w,.5).toArray(),'y',r,seg);ob.quaternion.setFromUnitVectors(Y,w.sub(v).normalize());return ob}
 function ring(o,col,r1,r2,h,pos,axis='z'){
  let g=get(['a',r1,r2,h].join(),()=>{let shape=new T.Shape(),hole=new T.Path();shape.absarc(0,0,r1,0,Math.PI*2,false);hole.absarc(0,0,r2,0,Math.PI*2,true);shape.holes.push(hole);let g=new T.ExtrudeGeometry(shape,{depth:h,curveSegments:46,bevelEnabled:false});g.translate(0,0,-h/2);return toCreasedNormals(g,.39)});
  let a=mesh(o,g,col,pos);if(axis==='y')a.rotation.x=-Math.PI/2;if(axis==='x')a.rotation.y=Math.PI/2;return a
 }
 function printed(o,id,step,move,pos,rot=zero){let a=piece(o,id,step,move,pos);mesh(a,cg[id],cols[id]).rotation.set(...rot.map(x=>x*RD),'ZYX');return a}
 function screw(o,pos,axis='z',radius=4,col='steel'){return cyl(o,col,radius,4,pos,axis,radius,6)}
 function dial(g,rad,z,ang='z'){
  let holder=group(g);if(ang==='y')holder.rotation.x=-Math.PI/2;
  cyl(holder,'chrome',rad,15,[0,0,z]);for(let i=0;i<60;i++){let line=box(holder,i%5?'mid':'black',i%5?.78:1.6,1,i%5?5:11,[...pol(rad,i*6),z]);line.rotation.z=(90+i*6)*RD}
 }
 let eq=group(root),dob=group(root),ota=group(root),free=group(root),coupon=group(root);
 let trig=piece(eq,'E01',7,[0,-90,0]);
 cyl(trig,'black',72,45,[0,610,0],'y',78);cyl(trig,'orange',75,6,[0,630,0],'y');
 for(let i=0;i<3;i++){
  let h=group(trig);h.rotation.y=(180+120*i)*RD;
  let a=[0,605,59],b=[0,16,390],v=V(...b).sub(V(...a)),g=group(h,...a);g.quaternion.setFromUnitVectors(Y,v.clone().normalize());let len=v.length();
  for(let [r,l,y,col] of [[26,len*.61,len*.305,'steel'],[28,70,26,'black'],[26,20,70,'orange'],[19,len*.39,len*.805,'chrome'],[28,48,len*.61,'black'],[23,30,len-4,'rubber']])cyl(g,col,r,l,[0,y,0],'y');
  cyl(g,'mid',14,21,[30,len*.61,0],'x');cyl(g,'black',9,14,[40,len*.61,0],'x');
  cyl(h,'steel',11,70,[0,602,69],'x');screw(h,[36,602,69],'x',8);line(h,'mid',7,[0,403,0],[0,357,198]);box(h,'black',28,25,29,[0,358,196]);
 }
 cyl(trig,'mid',11,260,[0,492,0],'y');cyl(trig,'black',115,9,[0,403,0],'y');cyl(trig,'orange',24,23,[0,386,0],'y');
 let base=piece(eq,'E02',7,[0,0,0]);cyl(base,'steel',69,20,[0,644,0],'y');cyl(base,'black',64,46,[0,675,0],'y',51);
 for(let side of [-1,1]){let x=side*62;box(base,'ice',17,83,79,[x,704,0]);cyl(base,'ice',39.5,17,[x,745,0],'x');cyl(base,'steel',23,12,[x+side*12,745,0],'x');cyl(base,'black',15,17,[x+side*22,745,0],'x');cyl(base,'orange',12,5,[x+side*31,745,0],'x');cyl(base,'black',10,35,[side*70,657,0],'x')}
 let tilt=group(eq,0,745,0),polar=piece(tilt,'E03',8,[0,0,88]);
 cyl(polar,'ice',49,156,[0,0,12]);for(let [z,rad,l,col] of [[-75,48,20,'black'],[-94,35,22,'mid'],[-108,30,10,'black'],[80,50,8,'orange'],[108,38,26,'black'],[123,32,12,'steel']])cyl(polar,col,rad,l,[0,0,z]);
 dial(polar,50,93);box(polar,'ice',95,58,102,[0,-2,7]);cyl(polar,'black',16,61,[47,0,47],'x');cyl(polar,'orange',19,15,[78,0,47],'x');box(polar,'black',11,52,10,[77,-20,47]);
 let ra=group(tilt,0,0,178),decUnit=piece(ra,'E04',8,[0,0,203]);cyl(decUnit,'ice',53,182,[0,0,0],'y');cyl(decUnit,'mid',54,16,[0,-83,0],'y');cyl(decUnit,'black',37,20,[0,-101,0],'y');dial(decUnit,54,88,'y');
 cyl(decUnit,'black',46,20,[0,106,0],'y');cyl(decUnit,'orange',47,6,[0,117,0],'y');
 cyl(decUnit,'mid',16,47,[61,31,0],'x');cyl(decUnit,'black',21,18,[88,31,0],'x');cyl(decUnit,'orange',14,6,[99,31,0],'x');
 let dec=group(ra),saddle=piece(dec,'E05',8,[0,82,203]);box(saddle,'mid',95,28,124,[0,134,0]);box(saddle,'black',18,12,114,[-31,154,0]);box(saddle,'black',17,12,114,[31,154,0]);for(let z of [-34,34]){cyl(saddle,'steel',5,24,[43,143,z],'x');cyl(saddle,'orange',13,24,[61,143,z],'x',13,18)}
 let cwrod=piece(ra,'E07',9,[0,-111,203]);cyl(cwrod,'chrome',10,293,[0,-256,0],'y');cyl(cwrod,'orange',18,9,[0,-405,0],'y');cyl(cwrod,'black',13,10,[0,-414,0],'y');
 let slider=group(ra),weight=piece(slider,'E08',9,[0,-310,203]);let wr=Math.min(87,61*Math.cbrt(m.cw/4)),wh=1000000*m.cw/(7.85*Math.PI*(wr*wr-11*11));
 ring(weight,'black',wr,11,wh,[0,0,0],'y');for(let s of [-1,1])ring(weight,'mid',wr-5,11,6,[0,s*(wh/2+3),0],'y');
 cyl(weight,'steel',5,24,[wr,0,0],'x');cyl(weight,'orange',14,21,[wr+17,0,0],'x',14,14);
 let az=group(dob,0,46,0),alt=group(az,0,baseH,0),dmain=piece(dob,'D06',7,[0,-17,0]);
 printed(dob,'D05',7,[0,-35,0],[0,24,0],[-90,0,0]);printed(az,'D04',7,[0,0,0],[0,-6,0],[-90,0,0]);
 for(let a of [0,120,240]){let [x,z]=pol(W/2-25,a);cyl(dmain,'black',18,18,[x,9,z],'y');cyl(dmain,'ice',11,4,[x,32,z],'y')}
 cyl(dmain,'steel',6,42,[0,34,0],'y');screw(dmain,[0,49,0],'y',12);
 printed(alt,'D01',9,[0,140,0],[0,-R-6,0],[-90,0,0]);
 for(let side of [-1,1]){
  printed(az,'D03',8,[side*116,50,0],[side*(R+32),baseH,0],[0,90,0]);printed(alt,'D02',9,[side*53,147,0],[side*(R+16),0,0],[0,90,0]);
  let h=piece(alt,'D06',10,[side*183,109,0]);cyl(h,'steel',5,55,[side*(R+28),0,0],'x');ring(h,'ice',32,5.5,4,[side*(R+24),0,0],'x');cyl(h,'black',24,17,[side*(R+47),0,0],'x');cyl(h,'orange',13,6,[side*(R+58),0,0],'x');
  let angle=piece(az,'D07',8,[side*116,55,0]);for(let z of [-70,70]){box(angle,'mid',20,3,24,[side*(R+48),1.5,z]);box(angle,'mid',3,30,24,[side*(R+39.5),15,z]);screw(angle,[side*(R+52),5,z],'y')}
 }
 let dov=piece(ota,'E06',10,[0,-60,0],[0,-R-7.5,m.cg]);
 box(dov,'orange',42,15,210,[0,0,0]);for(let s of [-1,1]){box(dov,'gold',4,11,210,[20*s,-1,0]).rotation.z=s*.23;box(dov,'black',44,4,10,[0,-9,s*98])}
 let da=piece(ota,'E09',10,[0,-80,0]);for(let x of [-10,10])for(let z of [-55,55])screw(da,[x,-R-14,m.cg+z],'y',4,'black');
 printed(ota,'P01',2,[0,0,-227],[0,0,z0]);printed(ota,'P02',1,[0,0,-136],[0,0,-t-10.5]);
 let glass=piece(ota,'O01',1,[0,0,-53]);
 cyl(glass,'lens',r,t,[0,0,-t/2],'z',r,96);
 let profile=Array.from({length:25},(_,i)=>{let x=i*r/24;return new T.Vector2(x,x*x/(4*F))});
 let mirror=new T.LatheGeometry(profile,112);geos.add(mirror);mesh(glass,mirror,'glass',[0,0,.06]).rotation.x=Math.PI/2;
 ring(glass,'chrome',r,r-.9,m.sag+.12,[0,0,m.sag/2]);ring(glass,'rubber',4.6,3.4,.2,[0,0,.25]);
 for(let a of [0,120,240]){
  let dxy=pol(r+6.5,a),v=pol(78,a),z=-t-6;
  printed(ota,'P03',1,[...v,-117],[...dxy,z+clip/2],[0,0,a]);
  printed(ota,'P04',1,[...v,0],[...dxy,z+clip+2],[0,0,a]);
  let h=piece(ota,'H05',1,[...pol(102,a),20]);h.rotation.z=a*RD;for(let y of [-4.5,4.5]){cyl(h,'steel',1.5,clip+18,[r+6.5,y,z+clip/2-5]);screw(h,[r+6.5,y,z+clip+6],'z',3,'black')}
  let pad=piece(ota,'H06',1,[0,0,-84]);cyl(pad,'rubber',6,6,[...pol(r*.4,a),-t-3]);
  let screwG=piece(ota,'H04',2,[...pol(48,a+60),-240]);let xy=pol(r*.72,a+60);
  cyl(screwG,'steel',2,45,[...xy,z-22.5]);screw(screwG,[...xy,z+2]);cyl(screwG,'orange',10,9,[...xy,z0-11],'z',10,14);cyl(screwG,'black',8,5,[...xy,z0-17]);
  for(let i=0;i<5;i++)ring(screwG,'steel',5,3.7,1.35,[...xy,z0+7.35+i*2.32])
 }
 let railG=piece(ota,'T02',3,[0,-105,0]);box(railG,'mid',40,20,rail,[0,-p,(z0+z1)/2]);for(let s of [-1,1]){
  box(railG,'black',6,1,rail,[s*10,-R-.1,(z0+z1)/2]);box(railG,'black',1,5,rail,[s*20,-p,(z0+z1)/2]);
  let h=piece(ota,'H03',3,[0,-105,s*150]);for(let x of [-10,10])screw(h,[x,-p,(s<0?z0:z1)+s*8])
 }
 for(let {x,y,X,Y,a,q,ang} of legs){
  let move=[...pol(69,(a+q)*.5),0],axis=V(X-x,Y-y,z1-z0).normalize(),e=V(x,y,z0),f=V(X,Y,z1);
  let tube=piece(ota,'T01',3,move),A=e.clone().addScaledVector(axis,9.5/axis.z),B=f.clone().addScaledVector(axis,-9.5/axis.z);
  let wall=ring(tube,'steel',5,4,rod,A.clone().lerp(B,.5).toArray());wall.quaternion.setFromUnitVectors(Z,axis);
  for(let sign of [-1,1]){
   let ctr=sign<0?e:f,tip=sign<0?A:B;
   for(let s of [-1,1]){
    let at=ctr.clone().addScaledVector(axis,s*6/axis.z),w=printed(ota,'P09',3,[move[0],move[1],sign*(s===sign?183:131)],at.toArray(),[0,0,ang]);if(s<0)w.children[0].rotateY(Math.PI)
   }
   let plug=piece(ota,'H01',3,[move[0],move[1],sign*79]);let tubeEnd=ring(plug,'black',3.95,2.55,20,tip.clone().addScaledVector(axis,-sign*10).toArray());tubeEnd.quaternion.setFromUnitVectors(Z,axis);
   let bolt=piece(ota,'H02',3,[move[0],move[1],sign*228]);let head=ctr.clone().addScaledVector(axis,sign*12/axis.z);screw(bolt,head.toArray(),'z',4.5).quaternion.setFromUnitVectors(V(0,1,0),axis);line(bolt,'mid',2.45,head.toArray(),head.clone().addScaledVector(axis,-sign*30).toArray());
   let pin=piece(ota,'H13',3,[move[0]*1.24,move[1]*1.24,sign*48]);cyl(pin,'black',1,10,tip.clone().addScaledVector(axis,-sign*16).toArray(),'x')
  }
 }
 printed(ota,'P05',4,[0,0,103],[0,0,z1]);printed(ota,'P06',4,[0,0,355],[0,0,z2]);
 for(let a of [90,180,270]){
  let xy=pol(p,a),g=piece(ota,'T03',4,[...pol(36,a),200]);ring(g,'steel',5,2.5,100,[...xy,L+10]);
  let h=piece(ota,'H07',4,[...pol(71,a),214]);cyl(h,'mid',2,140,[...xy,L+10]);for(let zz of [z1-8,z2+8])screw(h,[...xy,zz])
 }
 let plate=printed(ota,'P07',4,[91,0,193],[p,0,L]);plate.children[0].quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(Y,Z,X));
 for(let s of [-1,1]){let h=piece(ota,'H08',4,[91,0,193+s*90]);for(let y of [-16,16])screw(h,[p,y,(s<0?z1:z2)+s*8])}
 printed(ota,'P08',5,[0,0,221],[0,0,L]);
 let sec=piece(ota,'O02',5,[0,0,139],[-off,0,L-off]);sec.rotation.y=-45*RD;
 cyl(sec,'lens',d/2,u,[0,0,u/2],'z',d/2,72).scale.x=Math.SQRT2;
 cyl(sec,'glass',d/2,.28,[0,0,-.14],'z',d/2,72).scale.x=Math.SQRT2;
 let pads=piece(ota,'H10',5,[0,0,181],[-off,0,L-off]);pads.rotation.y=-45*RD;for(let a of [0,120,240])cyl(pads,'ice',2,1.5,[...pol(6,a),u+.75]);
 let hub=piece(ota,'H09',5,[0,0,412]);for(let a of [0,120,240,360]){
  let xy=a===360?[0,0]:pol(10,a+60);cyl(hub,'steel',a===360?2:1.5,a===360?35:30,[...xy,L+62]);screw(hub,[...xy,L+79],'z',3.8,'black')
 }
 let foc=group(ota,p+5,0,L);foc.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(Y,Z,X));
 printed(foc,'P10',6,[0,191,168],zero);
 let slide=group(foc,0,0,H);printed(slide,'P11',6,[0,191,242],zero);
 let bolts=piece(foc,'H11',6,[0,191,210]);for(let i of [-1,1])for(let j of [-1,1]){screw(bolts,[i*pitch/2,j*pz/2,8]);cyl(bolts,'steel',2,25,[i*pitch/2,j*pz/2,-6.5])}
 for(let [par,y,z,to] of [[foc,28,H-25,168],[slide,28,-4,242]]){let h=piece(par,'H12',6,[0,240,to]);cyl(h,'black',5,7,[0,y,z],'y',5,10);cyl(h,'steel',2,12,[0,y-6,z],'y')}
 let ey=piece(slide,'O03',6,[0,191,347]);ring(ey,'chrome',15.875,13.5,27,[0,0,-13.5]);
 for(let [z,r,h,c] of [[2,20,4,'orange'],[9,21,10,'black'],[20,22,14,'rubber'],[29,21,6,'black'],[33,20,2,'gold'],[38,21,8,'black']])cyl(ey,c,r,h,[0,0,z]);
 ring(ey,'rubber',20,14,6,[0,0,45]);cyl(ey,'lens',14,1,[0,0,43]);
 let rays=group(ota);rays.name='Jalur sinar';
 for(let a=0;a<360;a+=45){
  let [x,y]=pol(.885*r,a+10),z=(x*x+y*y)/(4*F),t=(L+x-z)/(F-z+x),hit=[x*(1-t),y*(1-t),L+x*(1-t)];
  line(rays,'incoming',.95,[x,y,L+174],[x,y,z]);line(rays,'ray',1.25,[x,y,z],hit);line(rays,'ray',1.14,hit,[b,0,L])
 }
 printed(coupon,'P12',0,[0,0,0],zero);
 function apply(){
  let equ=S.mount==='eq',solo=S.scope==='ota',mount=S.scope==='mount',cut=S.step,ex=S.explode/100;
  eq.visible=equ&&!solo;dob.visible=!equ&&!solo;coupon.visible=S.iso==='P12';ota.visible=!mount;
  tilt.rotation.x=-Math.abs(S.lat)*RD;ra.rotation.z=S.ra*RD;dec.rotation.y=S.dec*RD;slider.position.y=-S.wt;slide.position.z=H+S.focus;
  az.rotation.y=S.az*RD;alt.rotation.x=-S.alt*RD;
  if(solo){free.add(ota);free.rotation.set(-28*RD,-48*RD,0,'YXZ');ota.position.set(0,0,-L/2)}
  else{let mount=equ?dec:alt;mount.add(ota);ota.position.set(0,(equ?m.arm:0)+(S.detach?220:0)+ex*(equ?230:144),-m.cg)}
  rays.visible=S.rays&&ex<.015&&cut>=6&&!S.iso;
  for(let q of records){
   let {g,id,step,base,move}=q;g.position.copy(base).addScaledVector(move,ex);
   if(id==='E06'||id==='E09')g.visible=equ&&cut>=10&&!mount;
   else g.visible=step<=cut;
   if(S.iso)g.visible=id===S.iso;if(S.hide.has(id))g.visible=false;
   for(let child of g.children)if(child.isMesh)child.material=materials[id===S.pick&&!S.iso?'pick':child.userData.c]
  }
  root.updateMatrixWorld(true);
 }
 return {root,records,parts,ota,eq,dob,ra,dec,rays,apply,dispose(){geos.forEach(x=>x.dispose())}}
}
export function studio(node,S,choose){
 let batches=null,scene=new T.Scene(),camera=new T.OrthographicCamera(-500,500,500,-500,1,30000);
 let renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setClearColor(0,0);
 const canvas=renderer.domElement;canvas.setAttribute('aria-label','Model 3D interaktif. Geser untuk memutar, cubit untuk zoom.');node.prepend(canvas);
 const controls=new OrbitControls(camera,canvas);controls.enableDamping=false;controls.zoomSpeed=1.23;controls.minZoom=.08;controls.maxZoom=50;controls.screenSpacePanning=true;
 camera.position.set(2500,1500,3700);controls.update();
 let reflection=studioLight();
 for(let mat of Object.values(materials)){if(mat.userData.metalness>.23){mat.envMap=reflection;mat.reflectivity=mat.userData.metalness>.7?.41:.039;mat.combine=T.MixOperation;mat.needsUpdate=true}}
 let key=new T.DirectionalLight(0xfff7f0,1.9);key.position.set(800,1500,1000);scene.add(key);
 let rim=new T.DirectionalLight(0xd9eaff,1.45);rim.position.set(-1500,1200,-1000);scene.add(rim);scene.add(new T.HemisphereLight(0xf0f6ff,0xc2c7d3,1.65));
 let raycaster=new T.Raycaster(),width=1,height=1,assembly=null,model=null,dirty=true,flag=0,down=null;
 let grid=new T.GridHelper(4000,40,0x8a9fb3,0x9aaec0);grid.material.opacity=.15;grid.material.transparent=true;grid.material.depthWrite=false;grid.position.y=-7;scene.add(grid);
 let shadecanvas=document.createElement('canvas');shadecanvas.width=shadecanvas.height=256;let ctx=shadecanvas.getContext('2d'),gradient=ctx.createRadialGradient(128,128,0,128,128,126);gradient.addColorStop(0,'rgba(32,49,78,.21)');gradient.addColorStop(.52,'rgba(43,67,100,.12)');gradient.addColorStop(1,'rgba(32,49,78,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256);
 let shadow=new T.Mesh(new T.PlaneGeometry(1200,1200),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadecanvas),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-6;scene.add(shadow);
 const ui=node.querySelector('.markers');
 function visible(o){while(o){if(!o.visible)return false;o=o.parent}return true}
 function crop(){
  let bb=new T.Box3();assembly.root.updateMatrixWorld(true);camera.updateMatrixWorld();
  let inv=camera.matrixWorldInverse;
  assembly.root.traverseVisible(o=>{if(!o.isMesh)return;let g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();bb.union(g.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)))});
  if(bb.isEmpty())return;
  let sz=bb.getSize(V()),center=bb.getCenter(V()).applyMatrix4(camera.matrixWorld),d=camera.position.clone().sub(controls.target).normalize();
  controls.target.copy(center);camera.position.copy(center).addScaledVector(d,7600);camera.zoom=1;controls.update();let gap=S.labels&&!S.iso&&width>550?.82:.91;
  let extra=Math.max(sz.x/(width*gap),sz.y/(height*(S.iso?.8:.91)),.03);
  camera.left=-width*extra/2;camera.right=width*extra/2;camera.top=height*extra/2;camera.bottom=-height*extra/2;camera.updateProjectionMatrix();
  grid.visible=shadow.visible=!S.iso&&S.scope!=='ota'&&S.explode<8&&S.step>=7;shadow.scale.setScalar(S.mount==='eq'?1:.53)
 }
 function view(mode='home'){
  let d=mode==='front'?V(.002,.01,1):mode==='side'?V(1,.01,0):mode==='top'?V(.001,1,.001):S.scope==='ota'?V(.34,.29,1):S.mount==='eq'?(S.scope==='mount'?V(1.24,.24,.35):V(.38,.37,1.04)):V(.86,.44,.7);
  if(mode==='axial'){assembly.root.updateMatrixWorld(true);d=Z.clone().applyQuaternion(assembly.ota.getWorldQuaternion(new T.Quaternion()))}
  if(mode!=='fit'){camera.position.copy(controls.target).addScaledVector(d.normalize(),7600);controls.update()}
  crop();draw()
 }
 function paintLabels(){
  if(!S.labels||S.iso||!assembly||width<270){ui.innerHTML='';return}
  let arr=S.scope==='ota'?[['O01','Primer'],['T01','Pipa rangka'],['P06','Spider'],['P10','Focuser']]:S.mount==='eq'?[['O01','Primer'],['P10','Focuser'],['E03','Sumbu RA'],['E08','Pemberat'],['E01','Tripod'],['E04','Sumbu DEC']]:[['O01','Primer'],['P10','Focuser'],['D02','Sadel'],['D03','Rocker'],['D05','Alas']];
  if(S.pick)arr.unshift([S.pick,model.list.find(a=>a.id===S.pick)?.name||S.pick]);
  let points=[],line='',labels='',limit=width<540?3:6;
  for(let [id,caption] of arr){
   if(points.some(p=>p.id===id)||points.length>=limit)continue;
   let obj=assembly.parts[id]?.find(({g})=>visible(g))?.g;if(!obj)continue;
   let center=new T.Box3().setFromObject(obj).getCenter(V());if(id==='E01')center=V(171,357,99).applyMatrix4(obj.matrixWorld);if(id==='P06')center=V(0,6,0).applyMatrix4(obj.matrixWorld);
   center.project(camera);let x=(center.x+1)*width/2,y=(1-center.y)*height/2;if(x<0||x>width||y<0||y>height)continue;
   let side=x>width/2?1:-1,small=width<540,ty=y+(side===1?-24:22),w=Math.min(small?105:174,(small?5.3:6.15)*caption.length+(small?16:47)),pad=small?8:23;
   let tx=side===1?Math.min(width-w-pad,Math.max(x+44,width*.74)):Math.max(pad,Math.min(x-42-w,width*.24-w));
   if(S.scope==='ota'&&!S.explode){
    if(id==='P06'){ty=y-height*.23;tx=width*.11}
    if(id==='O01'){ty=y-height*.28}
    if(id==='T01'){ty=height*.84;tx=width*.38}
    if(id==='P10'){ty=height*.13;tx=width*.46}
    if(ty<64&&tx<180)ty=68;
    side=tx<x?-1:1
   }
   if(id==='E03')ty=y+61;if(id==='E08')ty=y+28;if(id==='P10'&&S.scope==='ota'&&width<540)ty=52;
   ty=Math.min(height-29,Math.max(25,ty));
   for(let j=0;j<5&&points.some(v=>Math.abs(v.y-ty)<33&&v.s===side);j++)ty+=ty>height*.6?-36:36;
   if(tx<58&&ty>height*.5-118&&ty<height*.5+118)tx=width<540?45:64;if(ty<15||ty>height-18||points.some(v=>Math.abs(v.y-ty)<30&&v.s===side))continue;
   let end=tx+(side<0?w:0);line+='<path d="M'+x+' '+y+' L'+(end-16*side)+' '+ty+' H'+end+'"/><circle cx="'+x+'" cy="'+y+'" r="3.2"/>';
   labels+='<button data-id="'+id+'" class="tag '+(id===S.pick?'selected':'')+'" style="top:'+ty+'px;left:'+tx+'px;width:'+w+'px">'+(small?'':'<b>'+id+'</b>')+caption+'</button>';
   points.push({id,y:ty,s:side})
  }
  ui.innerHTML='<svg width="100%" height="100%">'+line+'</svg>'+labels
 }
 function batching(root){
  let pool=new Map(),meshSet=new T.Group();scene.add(meshSet);
  root.traverse(o=>{
   if(!o.isMesh)return;
   let k=o.geometry.uuid+o.userData.c;
   if(!pool.has(k))pool.set(k,{geo:o.geometry,regular:materials[o.userData.c],n:0});
   let p=pool.get(k);p.n++;o.batch=p
  });
  for(let bucket of pool.values()){
   let instance=new T.InstancedMesh(bucket.geo,bucket.regular,bucket.n);
   instance.instanceMatrix.setUsage(T.DynamicDrawUsage);instance.frustumCulled=false;
   bucket.normal=instance;meshSet.add(instance)
  }
  function update(){
   for(let p of pool.values()){p.normal.count=0;if(p.mark)p.mark.count=0}
   root.traverseVisible(o=>{
    if(!o.isMesh)return;
    let p=o.batch,highlight=o.material===materials.pick;
    if(highlight&&!p.mark){p.mark=new T.InstancedMesh(p.geo,materials.pick,p.n);p.mark.frustumCulled=false;p.mark.count=0;meshSet.add(p.mark)}
    let i=highlight?p.mark:p.normal;i.setMatrixAt(i.count++,o.matrixWorld)
   });
   for(let b of meshSet.children){b.visible=b.count>0;if(b.visible)b.instanceMatrix.needsUpdate=true}
  }
  return {update,dispose(){scene.remove(meshSet);meshSet.children.forEach(x=>x.dispose())}}
 }
 function draw(){if(flag)return;flag=requestAnimationFrame(()=>{flag=0;renderer.render(scene,camera);paintLabels()})}
 function resize(){let w=node.clientWidth,h=node.clientHeight;if(!(w*h))return;width=w;height=h;renderer.setSize(w,h,false);if(assembly)crop();draw()}
 new ResizeObserver(resize).observe(node);resize();controls.addEventListener('change',draw);
 canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
 canvas.addEventListener('pointerup',e=>{
  if(!down||!assembly||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;down=null;
  let b=canvas.getBoundingClientRect();raycaster.setFromCamera({x:(e.clientX-b.x)/b.width*2-1,y:1-(e.clientY-b.y)/b.height*2},camera);
  let hits=raycaster.intersectObject(assembly.root,true).filter(i=>visible(i.object)&&i.object.parent.userData.id);if(hits.length)choose(hits[0].object.parent.userData.id)
 });
 ui.addEventListener('click',e=>{let el=e.target.closest('[data-id]');if(el)choose(el.dataset.id)});
 return {
  set(m){if(assembly){batches.dispose();assembly.dispose()}model=m;assembly=builder(m,S);batches=batching(assembly.root);assembly.apply();batches.update();view()},
  refresh(fit=false){assembly.apply();batches.update();if(fit)crop();draw()},view,
  zoom(x){camera.zoom=T.MathUtils.clamp(camera.zoom*x,.08,50);camera.updateProjectionMatrix();draw()},
  has:id=>!!assembly.parts[id],where:id=>assembly.parts[id]?.[0]?.step,
  turn(x,y){let v=camera.position.clone().sub(controls.target),s=new T.Spherical().setFromVector3(v);s.theta+=x;s.phi+=y;s.makeSafe();camera.position.copy(controls.target).add(v.setFromSpherical(s));controls.update()},
  snapshot(){renderer.render(scene,camera);let cc=document.createElement('canvas');cc.width=canvas.width;cc.height=canvas.height;let c=cc.getContext('2d');c.fillStyle=S.night?'#101d2d':'#eef3f6';c.fillRect(0,0,cc.width,cc.height);c.drawImage(canvas,0,0);cc.toBlob(b=>download(b,'Newton-P1.png','image/png'))},
  async glb(){let g=new T.Group();g.scale.setScalar(.001);let copy=assembly.root.clone(),mats={};copy.traverse(o=>{if(!o.isMesh||!o.userData.c)return;let key=o.userData.c,a=materials[key];mats[key]??=new T.MeshStandardMaterial({color:a.color,...a.userData,side:T.DoubleSide});o.material=mats[key]});g.add(copy);let data=await new GLTFExporter().parseAsync(g,{binary:true,onlyVisible:true});download(data,'Newton-'+model.m.D+'-'+model.m.F+'.glb','model/gltf-binary')},
  get direction(){return Z.clone().applyQuaternion(assembly.ota.getWorldQuaternion(new T.Quaternion())).toArray()},
  get assembly(){return assembly}
 }
}
