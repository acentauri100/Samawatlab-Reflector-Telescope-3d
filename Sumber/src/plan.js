import {fmt as f} from './model.js';
export function drawing(m){
 const {L,D,F,b,R,r,t,p,rail,rod,z0,z1,z2,sag,d,off,H}=m;
 let w=Math.ceil(L+315),h=Math.ceil(b+R+212),x0=139,cy=b+86,at=z=>x0+z,top=x=>cy-x;
 const text=(x,y,str,size=5,c='#142d45',anchor='start',wt=500)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" text-anchor="'+anchor+'" font-weight="'+wt+'">'+str+'</text>',
 line=(x,y,X,Y,color='#516577',s=.45,dash='')=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+color+'" stroke-width="'+s+'" fill="none" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>',
 rect=(x,y,w,h,c='#304762')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>',
 dim=(x1,x2,y,val)=>line(x1,y,x2,y)+line(x1-1.7,y+2,x1+1.7,y-2)+line(x2-1.7,y+2,x2+1.7,y-2)+text((x1+x2)/2,y-3,val,5.2,'#123d53','middle',650),
 vdim=(x,y1,y2,val)=>line(x,y1,x,y2)+line(x-2,y1+2,x+2,y1-2)+line(x-2,y2+2,x+2,y2-2)+'<g transform="translate('+(x+8)+' '+((y1+y2)/2)+') rotate(-90)">'+text(0,0,val,5.2,'#123d53','middle',650)+'</g>';
 let paths='',num='',part='',ticks='',bottom=cy+R;
 for(let z of [z0,z1,z2]){
  for(let j of [-1,1])part+=rect(at(z)-6,cy+(j===-1?-R:r+9),12,21,z===z2?'#cd6c23':'#304762');
  ticks+=line(at(z),cy-R-9,at(z),bottom+7,'#6f8795',.23,'3 1');
  num+=text(at(z),bottom+14,(z===z0?'P01':z===z1?'P05':'P06')+'   z '+f(z),4.6,'#384d60','middle')
 }
 part+=rect(x0-t-15,cy-r-13,9,2*r+21)+rect(at(z0)-6,cy-r-9,12,2*r+18,'#bac8d1')+rect(at(z0)+6,cy+r+10,rail,20,'#405b76')+
 '<path d="M'+(x0-t)+' '+top(r)+'H'+(x0+sag)+' Q'+(x0-sag)+' '+cy+' '+(x0+sag)+' '+top(-r)+' H'+(x0-t)+'Z" fill="#91bdca" stroke="#336482" stroke-width=".35"/>';
 let m1=-off-d/2,m2=-off+d/2;
 part+=line(at(L+m1),top(m1),at(L+m2),top(m2),'#017776',2.1);
 for(let j of [-1,1]){
   
  if(j===1)part+=rect(at(z1)+6,cy-p-5,40-m.port/2,10)+rect(at(L)+m.port/2,cy-p-5,60-m.port/2,10);
  part+=rect(at(L)+(j<0?-20:16),cy-b,4,H+8,'#8ca6ba')+rect(at(L)+(j<0?-25:20),cy-p-5-H+18,5,H-18,'#425669');
  let x=j*.87*r,z=x*x/(4*F),u=(L+x-z)/(F-z+x),xs=x*(1-u);
  paths+=line(at(z),top(x),at(L+111),top(x),'#3381ad',.52)+line(at(z),top(x),at(L+xs),top(xs),'#d3671e',.69)+line(at(L+xs),top(xs),at(L),top(b),'#d3671e',.69);
  paths+='<path fill="#3381ad" d="M'+at(L*.65)+' '+top(x)+'l7 -2v4z"/>';
 }
 ticks+=line(x0-45,cy,at(L+148),cy,'#5f7683',.33,'4 2')+line(at(L),cy+40,at(L),top(b)-22,'#5f7683',.33,'4 2')+line(at(L-23),top(b),at(L+24),top(b),'#058c7e',1.1);
 num+=text(at(L-30),top(b)+1,'Bidang fokus',5,'#007774','end',650)+text(at(L*.32),cy-8,'Sumbu optik    +Z →',5.3,'#2d5678','middle')+
 text(at(-t-18),cy-r-42,'O01    Ø'+f(D)+'   F '+f(F),5.3,'#164b67','middle',650)+text(at(L+29),cy+31,'O02    45°',5.2,'#007574')+
 text(at(L*.38),cy+R-8,'T02    Profil 2040    '+f(rail)+' mm',5.5,'#ffffff','middle',650)+text(at(0),bottom+14,'z = 0',4.6,'#19435a','middle');
 ticks+=line(at(0),cy-r-7,at(0),bottom+38,'#6c8498',.26,'2 2')+line(at(L),cy+34,at(L),bottom+38,'#6c8498',.26,'2 2')+dim(at(0),at(L),bottom+32,'L    '+f(L)+' mm   •   vertex ke titik pantul');
 ticks+=line(at(L+27),top(b),at(L+141),top(b),'#788994',.3)+vdim(at(L+133),top(b),cy,'b    '+f(b)+' mm')+line(at(-t),top(-r),35,top(-r))+line(at(-t),top(r),35,top(r))+vdim(36,top(r),top(-r),'Ø'+f(D)+' mm');
 let title=text(18,23,'SamawatLab    /    Newton '+f(D)+'–'+f(F)+'    •    P1',10,'#112837','start',720)+text(18,36,'Proyeksi XZ    ·    Arah +X ke okuler    ·    Semua jarak dalam mm    ·    Skala nominal 1:1',5.2);
 let foot=text(18,bottom+56,'F = L + b = '+f(L)+' + '+f(b)+' = '+f(F)+' mm     /     Sekunder '+f(d)+' × '+f(d*Math.SQRT2)+' mm     /     Offset '+f(off)+' mm per arah',5.4,'#17394f','start',650)
 +text(18,bottom+69,'8 pipa Ø10/8 × '+f(rod,3)+' mm    •    Sinar biru datang dari kanan. Sinar jingga dipantulkan ke okuler.',5)+text(18,bottom+81,'Skema optik. Garis sekunder mewakili muka pantul. Pengikat, bilah spider dan pipa di luar bidang disembunyikan.',4.6)+text(18,bottom+93,'Gunakan Koordinat.csv dan CAD untuk posisi sambungan. Uji fokus pada jig sementara sebelum potong final.',4.6)
 +line(18,bottom+108,118,bottom+108,'#02756f',.6)+line(18,bottom+105,18,bottom+111)+line(118,bottom+105,118,bottom+111)+text(126,bottom+110,'100 mm   /   Cetak 100%',4.5);
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'mm" height="'+h+'mm" viewBox="0 0 '+w+' '+h+'" font-family="Arial, sans-serif"><title>Optik Newton P1</title>'+rect(0,0,w,h,'white')+'<g id="IDENTITY">'+title+'</g><g id="ASSEMBLY">'+part+'</g><g id="RAYS">'+paths+'</g><g id="DIMENSIONS">'+ticks+num+'</g><g id="NOTES">'+foot+'</g></svg>'
}
