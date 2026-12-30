import {pol,RD,fmt as n} from './model.js'
const O=[0,0,0],cy=(r,h,x=0,y=0,z=0,N=r>40?160:r>12?96:r>5?64:36)=>['c',r,h,[x,y,z],N],box=(x,y,z,a=0,b=0,c=0)=>['b',[x,y,z],[a,b,c]],tr=(o,p=O,a=O)=>['t',p,a,o],sub=(x,...y)=>['d',x,...y],add=(...y)=>['u',...y];
const loop=(k,f,angle=0)=>Array.from({length:k},(_,i)=>f(360*i/k+angle,i));
const cut=(r,a,d,h=30)=>cy(d/2,h,...pol(r,a));
export function designs(m){
 let {r,R,p,D,L,H,d,u,fit,theta,legs,clip,z0,z1,z2,pitch,pz,port,off,cg,W,baseH}=m;
 let arr=[],part=(id,name,count,size,use,shape,kind='Cetak',note='PETG / ASA')=>arr.push({id,name,count,size,use,shape,kind,note});
 const mount=()=>[-10,10].map(x=>cy(2.8,20,x,-p));
 const pipes=(upper)=>legs.map(({x,y,X,Y,ang})=>tr(cy(2.9,24),upper?[X,Y,0]:[x,y,0],[0,theta,ang]));
 const posts=[90,180,270].map(a=>cut(p,a,4.6));
 const focus=[-16,16].map(y=>cy(2.3,22,p,y));
 const pc=loop(3,a=>cut(.72*r,a,4.6),60);
 const clips=loop(3,a=>[-4.5,4.5].map(k=>tr(cy(1.75,20,r+6.5,k),O,[0,0,a]))).flat();
 part('P01','Pelat dasar primer',1,'Ø'+n(2*R)+' × 12 · bukaan Ø'+n(r*.84),'Menghubungkan pangkal delapan pipa, profil dan tiga penyetel primer. Sisi dalam menghadap cermin.',sub(cy(R,12),cy(.42*r,18),...pipes(false),...mount(),...pc,...loop(6,a=>cut(.60*r,a,.31*r),30)));
 part('P02','Sel cermin apung',1,'Ø'+n(2*r+26)+' × 9 · PCD '+n(1.44*r),'Sisi rata di Y −'+n(r+8)+' mm menghadap profil. Pasang bantalan pada radius '+n(r*.4)+' mm, sudut 0°, 120°, 240°. Baut kolimasi pada 60°, 180°, 300°.',sub(cy(r+13,9),box(2*r+40,20,20,0,-r-18),cy(.22*r,18),...pc,...clips,...loop(3,a=>cut(.76*r,a,.31*r))));
 const pair=(l)=>[-4.5,4.5].map(y=>cy(1.75,l,0,y));
 part('P03','Pilar klip tepi',3,'11 × 16 × '+n(clip),'Tepi dalam berjarak 1 mm dari kaca. Tambahkan bantalan lateral tipis sesuai hasil ukur. Dua lubang Ø3,5 berjarak 9 mm.',sub(box(11,16,clip),...pair(clip+4)));
 part('P04','Klip pengaman primer',3,'16 × 16 × 4','Ujung panjang menghadap pusat. Sisakan celah 0,65 mm terhadap tepi kaca, tanpa menekan lapisan cermin.',sub(box(16,16,4,-2.5),...pair(10)));
 part('P05','Cincin bawah sekunder',1,'Ø'+n(2*R)+' / '+n(D+18)+' × 12','Lubang miring untuk ujung atas pipa. Tiga spacer dan dinding focuser menghubungkan cincin depan.',sub(cy(R,12),cy(r+9,20),...pipes(true),...mount(),...posts,...focus));
 part('P06','Cincin depan & spider',1,'Ø'+n(2*R)+' / '+n(D+18)+' × 12','Empat bilah 1,8 mm dan hub Ø30 menyatu. Lubang tarik Ø4,6 dan tiga pilot M3 Ø2,5 pada radius 10 mm. Tap ulir setelah cetak.',sub(add(sub(cy(R,12),cy(r+9,22)),...([30,120].map(a=>tr(box(2*r+26,1.8,12),O,[0,0,a]))),cy(15,12)),cy(2.3,18),...loop(3,a=>cut(10,a,2.5),60),...posts,...focus));
 // local x = tangential (+Y), y = axial (+Z), z = outward (+X)
 const fholes=(l)=>[-1,1].flatMap(a=>[-1,1].map(b=>cy(2.25,l,a*pitch/2,b*pz/2)));
 part('P07','Panel focuser',1,'70 × 100 × 10 · Ø'+n(port),'Pusat lubang 40 mm dari sisi bawah. Pola M4 '+n(pitch)+' × '+n(pz)+' mm. Empat pilot Ø3,3 di ujung untuk tap M4, kedalaman 13 mm.',sub(box(70,100,10,0,10),cy(port/2,20),...fholes(20),...[-16,16].flatMap(x=>[-34,54].map(y=>tr(cy(1.65,14),[x,y,0],[90,0,0])))));
 // stem top is at 50 above L. Plane z = x + (glass + pad)*sqrt(2).
 let xf=-off-(u+1.5)/Math.SQRT2, k=(u+1.5)*Math.SQRT2;
 part('P08','Dudukan diagonal 45°',1,'Hub Ø29 · batang Ø20 · bidang 45°','Pilot Ø3,3 dari atas. Tap M4 dan uji tarikan. Pusat alas miring berada pada X '+n(xf)+' mm. Tambahkan pengaman sekunder independen.',sub(add(sub(cy(10,66,xf,0,12),tr(box(140,140,120,0,0,-60),[0,0,k],[0,-45,0])),cy(14.5,9,0,0,45.5)),cy(1.65,20,0,0,43)));
 part('P09','Ring baji pipa',32,'Ø15 × 3,5 tengah · '+n(theta,3)+'°','Empat per pipa. Permukaan datar ke pelat, permukaan miring ke pipa atau kepala baut. Lubang Ø5,8 segaris sumbu pipa.',sub(cy(7.5,10,0,0,5),tr(box(40,40,20,0,0,10),[0,0,3.5],[0,theta,0]),tr(cy(2.9,30),O,[0,theta,0])));
 part('P10','Rumah focuser geser',1,'68 × 74 · tinggi '+n(H-18)+' · ID '+n(40+fit),'Alternatif focuser beli. Tabung geser dikunci dengan M4 nilon. Tap pilot Ø3,3 pada leher. Periksa gesekan sebelum memasang okuler.',sub(add(box(68,74,6,0,0,3),cy(25,H-18,0,0,(H-18)/2)),cy((40+fit)/2,2*H),...fholes(20),tr(cy(1.65,18),[0,22,H-25],[90,0,0])));
 part('P11','Tabung geser 1¼″',1,'Ø40 / '+n(31.75+fit)+' · panjang '+n(H+8),'Bibir Ø48 × 8. Gunakan sekrup nilon M4 pada pilot radial Ø3,3. Langkah simulasi ±8 mm. Balik agar bibir menumpu alas saat dicetak.',sub(add(cy(20,H+8,0,0,-(H+8)/2),cy(24,8,0,0,-4)),cy((31.75+fit)/2,2*H+24),tr(cy(1.65,18),[0,20,-4],[90,0,0])));
 part('P12','Kupon uji toleransi',1,'92 × 50 × 6','Uji Ø3,5 / 4,6 / 5,8 serta pasangan focuser '+n(31.75+fit)+' dan '+n(40+fit)+' mm. Periksa dimensi X serta Y dan kompensasi lubang di slicer.',sub(box(92,50,6),cy((40+fit)/2,12,-22),cy((31.75+fit)/2,12,24,5),...[3.5,4.6,5.8].map((d,i)=>cy(d/2,12,11+i*12,-18))));
 // D01/D02 wood cradle. Local geometry (x,y,z) in sheet space
 const wood=(id,name,count,size,use,shape)=>part(id,name,count,size,use,shape,'Potong','Multipleks 12 mm');
 const side=R+10, len=160;
 wood('D01','Dasar sadel Dobson',1,n(2*side+24)+' × 160 × 12','Empat baut ke T-nut profil. Titik pusat x ±10 dan z ±55. Pasang pipi D02 dengan siku logam.',sub(box(2*side+24,len,12),...[-10,10].flatMap(x=>[-55,55].map(y=>cy(2.8,18,x,y)))));
 wood('D02','Pipi sadel',2,'160 × '+n(R+36)+' × 12','Pusat poros Ø10,5 pada 36 mm dari atas. Pasang satu di tiap sisi sadel.',sub(box(len,R+36,12,0,(36-R)/2),cy(5.25,20)));
 wood('D03','Tiang rocker',2,'210 × '+n(baseH+44)+' × 12','Poros Ø10,5 berjarak 44 mm dari atas. Pasang dengan siku logam dan penguat segitiga pada D04.',sub(box(210,baseH+44,12,0,(44-baseH)/2),cy(5.25,20)));
 wood('D04','Meja azimut',1,n(W)+' × '+n(W)+' × 12','Pusat M10 dan tiga bantalan PTFE di atas D05. Cek sapuan ujung primer sebelum dipakai.',sub(box(W,W,12),cy(5.25,18)));
 wood('D05','Papan kaki',1,'Ø'+n(W)+' × 12','Tiga kaki karet pada radius '+n(W/2-25)+' mm dan satu poros azimut M10.',sub(cy(W/2,12),cy(5.25,18)));
 return arr;
}
export function evaluate(node,M){
 const [op,a,b,c,d]=node;
 let s;
 if(op==='c'||op==='b'){
  let primitive=op==='c'?M.cylinder(b,a,a,d,true):M.cube(a,true);
  s=primitive.translate(op==='c'?c:b);primitive.delete()
 }else if(op==='t'){
  let primitive=evaluate(c,M),ro=primitive.rotate(b);s=ro.translate(a);ro.delete();primitive.delete()
 }else{
  let xs=node.slice(1).map(x=>evaluate(x,M));s=op==='d'?M.difference(xs):M.union(xs);xs.forEach(x=>x.delete())
 }
 return s
}
export function scad(node){
 let [op,a,b,c,d]=node;
 if(op==='c')return 'translate(['+c+']) cylinder(r='+a+',h='+b+',$fn='+d+',center=true);';
 if(op==='b')return 'translate(['+b+']) cube(['+a+'],center=true);';
 if(op==='t')return 'translate(['+a+']) rotate(['+b+']) '+scad(c);
 return (op==='d'?'difference':'union')+'(){\n'+node.slice(1).map(scad).join('\n')+'\n}';
}
