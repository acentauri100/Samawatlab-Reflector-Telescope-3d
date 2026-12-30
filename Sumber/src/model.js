export const RD=Math.PI/180, DEG=180/Math.PI;
export const def={D:150,F:750,t:18,d:35,u:6,H:45,pitch:52,pz:54,port:44,bed:220,fit:0.45,ep:25,af:50,cg:220,mm:4,cw:4,lat:-7};
export const fields=[
['Optik utama',['D','Diameter primer','mm',110,200,0.1],['F','Fokus primer','mm',450,1250,0.1],['t','Tebal di pusat','mm',12,30,.1],['d','Sumbu kecil sekunder','mm',28,55,.1],['u','Tebal sekunder','mm',4,10,.1]],
['Dudukan focuser',['H','Tinggi ke bidang fokus','mm',40,80,.1],['port','Lubang lewat','mm',42,48,.1],['pitch','Jarak baut melintang','mm',48,57,.1],['pz','Jarak baut memanjang','mm',48,65,.1]],
['Cetak & keseimbangan',['bed','Sisi alas persegi','mm',160,420,1],['fit','Kelonggaran diameter','mm',.2,.8,.05],['cg','Titik tumpu dari primer','mm',100,540,1],['mm','Massa teleskop','kg',1,12,.1],['cw','Massa pemberat','kg',1,12,.1]],
['Pengamatan',['lat','Lintang (LS negatif)','°',-90,90,.1],['ep','Fokus okuler','mm',4,40,.1],['af','Bidang semu okuler','°',30,82,1]]
];
export const presets=[[114,500,15,35,175],[130,650,16,35,200],[150,750,18,35,220]];
export const fmt=(n,d=2)=>Number.isFinite(n)?(+n.toFixed(d)).toString().replace('.',','):'—';
export const pol=(r,a)=>[r*Math.cos(a*RD),r*Math.sin(a*RD)];
export function solve(c){
 let errors=[],warn=[];
 for(let [, ...rows] of fields)for(let[k,n,unit,lo,hi] of rows)if(!Number.isFinite(c[k])||c[k]<lo||c[k]>hi)errors.push(n+' harus '+fmt(lo)+'–'+fmt(hi)+' '+unit+'.');
 let {D,F,t,d,u,H,cg,af,ep,bed,fit,mm,cw,lat}=c,r=D/2,R=r+30,p=r+20,b=p+5+H,L=F-b,f=F/D,sag=r*r/(4*F),off=d/(4*f),minor=D*b/F,lit=(F*d-D*b)/L,z0=-t-33,z1=L-46,z2=L+66,span=z1-z0,rail=span-12,a0=Math.max(18,Math.asin(29/p)/RD),delta=2*p*Math.sin((36.5-a0)*RD/2),theta=Math.atan2(delta,span)/RD,rod=(rail-7)/Math.cos(theta*RD),clip=t+6+sag+.65,eye=F/ep,pupil=D/eye,field=af/eye,arm=148+R+15,bal=arm*mm/cw,baseH=Math.ceil(Math.hypot(cg-z0+25,R+27)+35),W=2*R+122;
 const legs=[];for(let j=0;j<4;j++)for(let s of [-1,1]){let a=j*90+s*a0,q=j*90+s*36.5,[x,y]=pol(p,a),[X,Y]=pol(p,q),ang=Math.atan2(Y-y,X-x)/RD;legs.push({a,q,x,y,X,Y,ang})}
 if(f<3.99||f>9.1)errors.push('Di luar rancangan f/4–f/9. Sesuaikan fokus atau diameter.');
 if(d<minor+0.5)errors.push('Sekunder terlalu kecil. Perlu sedikitnya '+fmt(minor+.5)+' mm termasuk cadangan 0,5 mm.');
 if(rail<320||cg-105<z0+6||cg+105>z1-6)errors.push('Rel 210 mm harus berada di antara pelat. Ubah titik tumpu atau fokus.');
 if(c.port<40+fit+1)errors.push('Lubang focuser menghalangi tabung geser.');
 if(d>0.38*D)warn.push('Obstruksi linear melebihi 38%. Periksa kembali pilihan sekunder.');
 if(lit<5)warn.push('Bidang terang penuh di bawah 5 mm. Periksa peredupan tepi atau besarkan sekunder.');
 if(2*R+10>bed)warn.push('Pelat Ø'+fmt(2*R)+' mm membutuhkan alas '+fmt(2*R+10)+' mm jika margin 5 mm tiap sisi. Cetak pelat besar di luar bila perlu.');
 if(Math.abs(lat)<15)warn.push('Lintang rendah. Pastikan kepala EQ dapat dimiringkan ke '+fmt(Math.abs(lat))+'° dan pemberat bebas kaki tripod.');
 if(bal<145||bal>345)warn.push('Titik imbangan ideal di luar jangkauan contoh 145–345 mm. Ubah massa pemberat.');
 if(rail>800)warn.push('Bentang panjang. Uji lentur profil dan pipa sebelum memasang kaca.');
 if(af*ep*RD>27)warn.push('Bidang semu ini mungkin terpotong oleh barrel 1¼ inci.');
 if(r<63)warn.push('Periksa jarak kepala baut terhadap ujung profil. Pasang baut pipa sebelum mengencangkan profil.');
 return {...c,r,R,p,b,L,f,sag,off,minor,lit,z0,z1,z2,span,rail,a0,delta,theta,rod,clip,eye,pupil,field,arm,bal,baseH,W,legs,errors,warn};
}
export function configFrom(o){if(o?.schema!=='samawat.newton.1')throw Error('Skema JSON tidak cocok.');let r={};for(let k of Object.keys(def)){if(!Number.isFinite(o.params?.[k]))throw Error('Angka tidak valid pada '+k);r[k]=o.params[k]}return r}
export const configText=c=>JSON.stringify({schema:'samawat.newton.1',params:c},null,2);
