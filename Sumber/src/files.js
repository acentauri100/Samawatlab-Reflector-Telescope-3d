import {drawing} from './plan.js';
import {zipSync,strToU8} from 'fflate';
import {scad,designs,evaluate} from './parts.js';
import {solve,configText,fmt as f} from './model.js';
import {inventory,stepsOTA,eqSteps,dobSteps} from './bom.js';
export function make(c,M){
 let m=solve(c);if(m.errors.length)throw Error(m.errors.join(' '));
 let parts=designs(m),list=inventory(m,parts),cad={};
 for(let a of parts){
  let s=evaluate(a.shape,M),g=s.getMesh(),b=s.boundingBox(),zSlice=({P08:18,P09:1,P10:3,P11:-14})[a.id]??0,q=s.slice(zSlice);
  if(s.status()!=='NoError'||!g.triVerts.length)throw Error('Tidak bisa membentuk '+a.id);
  let dims=b.max.map((v,i)=>v-b.min[i]);
  cad[a.id]={v:g.vertProperties.slice(),index:g.triVerts.slice(),b,dims,vol:s.volume(),poly:q.toPolygons(),zSlice,a};
  if(!cad[a.id].poly.length)throw Error('Penampang kosong '+a.id);q.delete();s.delete();
 }
 return {c,m,cad,list,parts}
}
export const round=v=>Number(v.toFixed(5)),vec=v=>v.map(round).join(' ');
export function stl(g){
 let {v,index,b}=g,buf=new ArrayBuffer(84+50*index.length/3),dv=new DataView(buf),cursor=84;
 new Uint8Array(buf).set(strToU8('SamawatLab Newton P1 / '+g.a.id+' / mm'));dv.setUint32(80,index.length/3,true);
 for(let i=0;i<index.length;i+=3){
 let [a,h,k]=[index[i],index[i+1],index[i+2]].map(id=>[v[3*id],v[3*id+1],v[3*id+2]-b.min[2]]);
 let u=h.map((val,j)=>val-a[j]),w=k.map((val,j)=>val-a[j]),normal=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...normal)||1;
 for(let x of [...normal.map(x=>x/l),...a,...h,...k]){dv.setFloat32(cursor,x,true);cursor+=4}cursor+=2
 }return new Uint8Array(buf)
}
function title(a){return a.id+'_'+a.name.normalize('NFD').replace(/[^A-Za-z0-9]+/g,'_').replace(/_*$/,'')+'_x'+a.count}
export function svg(g){
 let w=Math.ceil(Math.max(g.dims[0]+24,190)),h=Math.ceil(g.dims[1]+54),dx=w/2-(g.b.max[0]+g.b.min[0])/2,dy=23+g.b.max[1];
 let pad=g.a.id.startsWith('D'), paths=g.poly.map(p=>'<path d="M'+p.map(v=>vec(v)).join('L')+'Z"/>').join('\n');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}"><title>${g.a.id} • ${g.a.name.replaceAll('&','&amp;')}</title>
 <g id="IDENTITY" font-family="sans-serif" fill="#162537"><text x="9" y="9" font-size="4.8" font-weight="bold">SamawatLab  /  ${g.a.id}  ·  ${g.a.name.replaceAll('&','&amp;')}  × ${g.a.count}</text><text x="9" y="16" font-size="3.5">${pad?'Potong multipleks 12 mm • pusat lintasan • perhitungkan kerf':'Irisan XY di z = '+(g.zSlice)+' mm lokal • untuk inspeksi saja, gunakan STL untuk mencetak'}</text></g>
 <g id="${pad?'CUT':'SECTION'}" fill="none" stroke-width="0.18" stroke="#112035" transform="translate(${dx} ${dy}) scale(1 -1)">${paths}</g>
 <g id="CALIBRATION" transform="translate(10 ${h-14})"><path d="M0 -3V3M0 0H100M100 -3V3" fill="none" stroke="#006a70" stroke-width="0.25"/><text x="0" y="8" font-size="3.5" font-family="sans-serif">100 mm  ·  1:1  ·  cetak 100%  ·  matikan penyesuaian halaman</text></g></svg>`
}
export const csv=rows=>'\uFEFF'+rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(';')).join('\r\n');
export function table(model){let {list,cad}=model;return csv([['Kode','Komponen','Jumlah','Kelompok','Bahan / modul','Ukuran nominal dalam mm kecuali ditandai','Keterangan','Volume padat per unit cm³','Batas X × Y × Z mm'],...list.map(a=>[a.id,a.name,a.count,a.kind,a.note,a.size,a.use,cad[a.id]?f(cad[a.id].vol/1000):'',cad[a.id]?cad[a.id].dims.map(x=>f(x,3)).join(' × '):''])])}
export function datum({m}){
 let {D,F,z0,z1,z2,t,b,L,R,p,d,off,theta,rod,rail,cg,leg,legs}=m;
 return csv([['Fitur','X mm','Y mm','Z mm','Catatan'],['Vertex primer',0,0,0,'Arah +Z ke langit, +X ke focuser, −Y ke profil'],['Pusat pantul sekunder',0,0,L,'Bidang z = L + x'],['Pusat elips',-off,0,L-off,'Offset pendekatan'],['Fokus',b,0,L,'Referensi bahu okuler, cek field stop'],['P01',0,0,z0,'Pusat tebal'],['P02',0,0,-t-10.5,'Pusat tebal'],['P05',0,0,z1,'Pusat tebal'],['P06',0,0,z2,'Pusat tebal'],['Pusat panel optik',p,0,L,'Pusat lubang'],['Awal profil',0,-p,z0+6,'Panjang '+rail],['Akhir profil',0,-p,z1-6,'Lurus'],['Sumbu titik keseimbangan',0,0,cg,'Perkiraan'],...legs.flatMap((x,j)=>[['Pipa '+(j+1)+' di P01',x.x,x.y,z0,'Sudut '+x.a+'°'],['Pipa '+(j+1)+' di P05',x.X,x.Y,z1,'Sudut '+x.q+'°'],['Arah miring '+(j+1),'','','','Azimut XY '+x.ang+'°, kemiringan '+theta+'° dan panjang potong '+rod]])])
}
export function manifest(model,legal=''){
 let {m,cad,c}=model,out={},put=(k,s)=>out[k]=strToU8(s);
 for(let [id,g] of Object.entries(cad)){
  let name=title(g.a);
  if(id[0]==='P')out['STL/'+name+'.stl']=stl(g);
  put('CAD/'+name+'.scad','// SamawatLab Newton P1. mm. '+g.a.use+'\n'+scad(g.a.shape));
  put((id[0]==='D'?'Kayu-1banding1/':'Irisan-cek/')+name+'.svg',svg(g))
 }
 put('Geometri-optik.svg',drawing(m));put('Daftar.csv',table(model));put('Koordinat.csv',datum(model));put('Newton.json',configText(c));
 put('BACA-DULU.txt',`SAMAWATLAB INSTRUMENT STUDIO  /  NEWTON P1  /  ${m.D}-${m.F}
Prototipe digital, semua panjang dalam mm. Tidak untuk Matahari. Uji beban tiruan dahulu.
Buka Daftar.csv (UTF-8 pemisah titik koma) dan Koordinat.csv. Kode P dicetak. Kode D01–D05 dipotong hanya untuk Dobson. Nama xN adalah jumlah salinan, bukan faktor skala.
Mulai P12. Periksa dimensi dengan kaliper, kompensasi lubang dan tap setelah tes. Coba PETG atau ASA, 4–6 perimeter sebagai titik awal. P11 dan P08 dapat dibalik pada slicer. Sangga overhang sesuai kebutuhan. Cek orientasi lapisan terhadap tarikan. Ukur lagi sesudah terkena suhu kerja. Tidak ada rating beban.
P01, P05, P06 Ø${2*m.R}. Alas ${m.bed}. Margin tiap sisi ${f((m.bed-2*m.R)/2)}. Jangan skala seluruh STL agar pas. P09 gunakan 4 per pipa. Labeli orientasi baji.
Fokus nominal ${m.F}. Sekunder berada di z ${m.L}. Bidang fokus pada x ${m.b}. Profil 2040 ${f(m.rail,3)}, 8 pipa Ø10/8 masing-masing ${f(m.rod,3)}. Konfirmasi fokus dengan jig sementara. Nilai desimal hasil matematika, bukan toleransi bengkel.
P10 dan P11 adalah focuser manual. O04 hanya alternatif. D dan E adalah pilihan mounting terpisah. E01–E05, E07 dan E08 contoh bagian paket EQ beli. Cek kompatibilitas rel, beban dan lintang. Jangan mencetak poros atau penjepit penahan beban dari model tampilan.
STL biner mm, CAD OpenSCAD memuat bentuk pada ukuran aktif. Ubah parameter lewat HTML dan ekspor kembali. SVG P adalah irisan pemeriksaan, SVG D pola kayu 1:1.
${m.warn.join('\n')}
\nRAKITAN\n${[...stepsOTA,...eqSteps,...dobSteps].map(([title,id,desc])=>id+'   '+title+' — '+desc).join('\n')}
\nAcuan konsep La 3ème dimension, https://la3emedim.fr/en/blog/smallest/ dan https://la3emedim.fr/assets/SMALLEST%20-%20README.pdf . Geometri P1 dirancang mandiri, tidak dijamin dapat ditukar dengan kit OST. Kredit proyek Muhammad Thoyfur / SamawatLab.`);
 if(legal)put('Lisensi-pustaka.txt',legal);return out
}
export const archive=(model,legal)=>zipSync(manifest(model,legal),{level:5});
export function download(data,name,type='application/octet-stream'){
 let a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)
}
