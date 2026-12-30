import {drawing} from './plan.js';
import Module from 'manifold-3d';
import {studio} from './scene.js';
import {fields,def,solve,fmt as n,configFrom,configText,presets,RD} from './model.js';
import {make,download,table,datum,archive,stl,svg} from './files.js';
import {stepsOTA,eqSteps,dobSteps} from './bom.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const icons={
 book:'M12 6Q6 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',home:'M3 10 12 3l9 7v10H3zm6 10v-7h6v7',fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 8h8v8H8z',plus:'M4 12h16M12 4v16',minus:'M4 12h16',full:'M8 3H3v5m0-5 6 6m7-6h5v5m0-5-6 6M3 16v5h5m-5 0 6-6m12 1v5h-5m5 0-6-6',tag:'M4 3h9l9 9-10 10-9-9V3zm4 4h.1v.1H8z',sun:'M2 6h6L17 16h5M2 12h6l9-6h5M2 18h6l9-7h5',moon:'M20 15a9 9 0 1 1-11-11A9 9 0 0 0 20 15z',layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',move:'M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3',tune:'M3 6h7m4 0h7M3 12h12m4 0h2M3 18h2m4 0h12M10 4h4v4h-4zm5 6h4v4h-4zM5 16h4v4H5z',list:'M3 4h6v6H3zm0 10h6v6H3zm10-9h8m-8 4h6m-6 6h8m-8 4h6',close:'M5 5l14 14M5 19 19 5',play:'M6 3v18l15-9z',pause:'M7 4v16m10-16v16',arrow:'M4 12h15m-6-6 6 6-6 6',cube:'m12 2 9 5v10l-9 5-9-5V7zm0 20V12l9-5M3 7l9 5',file:'M5 2h10l5 5v15H5zm10 0v6h5M9 12h7m-7 4h7',reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',split:'M9 6l-6 6 6 6m6-12 6 6-6 6M3 12h6m6 0h6',attach:'M3 7l5 5-5 5M21 7l-5 5 5 5M12 3v18',photo:'M3 7h5l1-3h6l1 3h5v14H3zM16 14a4 4 0 1 0-8 0 4 4 0 0 0 8 0'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+icons[k]+'"/></svg>';
for(let el of $$('[data-ico]')){el.insertAdjacentHTML('afterbegin',icon(el.dataset.ico));if(el.title)el.setAttribute('aria-label',el.title)}
const S={guided:false,scope:'all',mount:'eq',tab:'build',explode:0,step:10,detach:false,pick:null,iso:null,hide:new Set(),rays:false,labels:true,night:false,lat:def.lat,ra:-51,dec:-64,az:17,alt:41,focus:0,wt:268,filter:'all',query:'',axis:false};
let follow=true,app,model,M,legal='__LEGAL__',timer=null,track=0,last=0,toastTimer,run=0,target=null,gl=true,formCopy=null;
const panel=$('#panel'),modal=$('#modal');
const toast=x=>{clearTimeout(toastTimer);$('#toast').textContent=x;toastTimer=setTimeout(()=>$('#toast').textContent='',4200)};
const btn=(a,t,c='',ico='')=>'<button data-act="'+a+'" class="'+c+'">'+(ico?icon(ico):'')+t+'</button>';
const met=rows=>'<div class="metrics">'+rows.map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>';
const cal=(name,label,lo,hi,tick,unit)=>'<div class="control"><label class="spread" for="rng-'+name+'">'+label+'<output id="out-'+name+'">'+n(S[name])+unit+'</output></label><input type="range" data-key="'+name+'" data-unit="'+unit+'" id="rng-'+name+'" min="'+lo+'" max="'+hi+'" step="'+tick+'" value="'+S[name]+'"></div>';
function syncSlider(el){let k=el.dataset.key,v=S[k];el.value=v;el.style.setProperty('--bar',((v-el.min)/(el.max-el.min)*100)+'%');$('#out-'+k).textContent=n(v,1)+el.dataset.unit}
function sync(){
 let m=model.m;
 $('#title').innerHTML=n(m.D)+' / '+n(m.F)+' <small>mm</small>';
 $('#status').textContent=S.iso?'Isolasi '+S.iso:S.rays?'Masuk biru · Pantulan jingga':'f/'+n(m.f)+'   ·   '+n(m.eye)+'×   ·   '+(S.scope==='mount'?'Dudukan':S.scope==='ota'?'Tabung terbuka':S.detach?'Terpisah':'Rakitan 3D');
 for(let [k,sel] of [['scope','scope'],['mount','m'],['tab','tab']])for(let node of $$('[data-'+sel+']')){let on=S[k]===node.dataset[sel];node.classList.toggle('active',on);node.setAttribute('aria-pressed',String(on))}
 for(let id of ['labels','rays','night']){$('#'+id).classList.toggle('active',S[id]);$('#'+id).setAttribute('aria-pressed',String(S[id]))}
 $('#float').innerHTML=S.iso?btn('uniso','Kembali ke rakitan','primary','reset'):S.hide.size?btn('unhide','Tampilkan '+S.hide.size+' bagian','primary'):S.detach&&S.scope==='all'?btn('combine','Gabungkan','primary','attach'):'';
 for(let el of $$('input[data-key]'))syncSlider(el);if($('#tip'))tip();if($('#balance'))balance()
}
function setScope(k){stop();S.guided=false;Object.assign(S,{scope:k,iso:null,pick:null,step:10,detach:false,explode:0,rays:false});S.hide.clear();if(k!=='all'&&S.tab==='design')S.tab='build';app.refresh();app.view();render()}
function clearChoice(){S.iso=null;S.pick=null;S.hide.clear()}
function choose(id){
 if(!model.list.some(a=>a.id===id))return;stop();let fromIso=S.iso;
 S.iso=null;S.pick=id;S.hide.delete(id);
 if(id[0]==='D'&&S.mount!=='dob')S.mount='dob';
 if(id[0]==='E'&&S.mount!=='eq')S.mount='eq';
 if(id[0]==='D'&&S.scope==='ota'||id[0]==='E'&&S.scope!=='all'||!['E','D'].includes(id[0])&&S.scope==='mount')S.scope='all';
 if(app.where(id)>S.step)S.step=app.where(id);
 if(id==='P12'){S.iso=id;S.explode=0}
 if(S.tab!=='parts')S.tab='build';app.refresh(true);if(fromIso||S.iso)app.view();render()
}
function picked(){
 let a=model.list.find(x=>x.id===S.pick);if(!a)return '';
 return '<div class="picked"><div class="spread"><span class="code">'+a.id+' &nbsp; / &nbsp; '+a.kind+' × '+a.count+'</span>'+btn('clear',icon('close'),'link')+'</div><h3>'+a.name+'</h3><div class="small strong">'+a.size+'</div><p>'+a.use+'</p><div class="row wrap">'+(app.has(a.id)&&a.id!=='P12'?btn(S.iso?'uniso':'solo',S.iso?'Semua':'Isolasi','compact primary','cube')+(S.iso?'':btn('hide','Lepas','compact')):'')+(model.cad[a.id]?btn('one',a.id[0]==='P'?'STL':'SVG','compact','download'):'')+'</div></div>'
}
const getSteps=()=>[...stepsOTA,...(S.mount==='eq'?eqSteps:dobSteps)];
function tip(){let a=getSteps()[S.step-1];if(!a)return;
 if(S.step===10&&!timer&&!S.guided){let m=model.m;
  $('#tip').innerHTML='<div class="spread"><span class="code">'+(S.mount==='eq'?'EKUATORIAL JERMAN':'DOBSONIAN MEJA')+'</span><span class="pill on">10 langkah</span></div><h3 style="margin-top:8px">Mulai dari sel cermin</h3><p class="desc">Periksa pelat Ø'+n(m.R*2)+' mm dan kupon uji sebelum mencetak. Gunakan beban tiruan saat mencoba dudukan.</p><div class="row equal">'+btn('next','Langkah 1','compact','arrow')+btn('toParts','Lihat bahan','compact','list')+'</div>';return}
 $('#tip').innerHTML='<div class="spread"><span class="code">LANGKAH '+String(S.step).padStart(2,0)+' / 10</span><span class="pill on">'+a[1]+'</span></div><h3 style="margin-top:7px">'+a[0]+'</h3><p class="desc">'+a[2]+'</p><div class="row equal">'+btn('prev','Sebelumnya','compact')+btn('next',S.step===10?'Dari awal':'Berikutnya','compact','arrow')+'</div>'}
function buildPanel(){
 let steps=getSteps();
 return picked()+'<div class="spread"><h2>Bongkar pasang</h2>'+btn('reset','Reset','link','reset')+'</div><p>Urai komponen atau ikuti langkah perakitan.</p>'+
 '<div class="row equal">'+btn('explode',S.explode>49?'Rakit semua':'Urai semua','primary',S.explode>49?'attach':'split')+btn('separate',S.detach?'Gabungkan':'Lepas tabung','','layers')+'</div>'+
 cal('explode','Jarak antarbagian',0,100,1,'%')+
 '<div class="spread mini"><span>Terpasang</span><span>Terurai</span></div><div class="section" style="margin-top:21px"><div class="spread"><h3>Urutan perakitan</h3>'+btn('play',timer?'Jeda':'Putar','compact',timer?'pause':'play')+'</div><div class="box" id="tip"></div><div class="steps">'+steps.map(([name,id],i)=>(i===0?'<div class="sub mb">TELESKOP</div>':i===6?'<div class="sub mt mb">MOUNTING '+(S.mount==='eq'?'EKUATORIAL':'DOBSONIAN')+'</div>':'')+'<button data-step="'+(i+1)+'" class="'+(i+1===S.step?'active':i+1<S.step?'done':'')+'"><i>'+String(i+1).padStart(2,'0')+'</i>'+name+'<span class="code">'+id+'</span></button>').join('')+'</div></div><div class="section"><h3>Sudut pandang</h3><div class="row wrap mt">'+[['axial','Dari mulut'],['side','Samping'],['top','Atas'],['front','Depan']].map(([k,v])=>btn('view-'+k,v,'compact')).join('')+'</div></div><p class="mini">P1 · Prototipe digital. Geometri pengikat perlu diuji. Jangan arahkan ke Matahari.</p>'
}
function motionPanel(){
 let eq=S.mount==='eq',m=model.m;
 return '<div class="spread"><h2>Latihan membidik</h2>'+btn('resetMotion','Awal','link','reset')+'</div><p>'+(eq?'Geser poros RA dan DEC. Sudut di sini adalah putaran mekanis relatif terhadap posisi awal poros.':'Putar alas untuk azimut dan naikkan tabung pada dua poros ketinggian.')+'</p>'+
 (eq?cal('ra','Putaran RA',-180,180,.1,'°')+cal('dec','Putaran DEC',-180,180,.1,'°')+cal('lat','Lintang lokasi',-90,90,.5,'°')+'<div class="mini" id="pole"></div><div class="row equal mt">'+btn('track',track?'Jeda langit':'Langit 240×','primary',track?'pause':'play')+btn('polar','Posisi kutub')+'</div><label class="row mt desc"><input type="checkbox" style="width:19px;min-height:19px;accent-color:var(--sea)" id="follow" '+(follow?'checked':'')+'>Ikuti bintang dengan sumbu RA</label><p class="mini mt">Laju sideris dipercepat. Matikan pelacakan untuk melihat target bergeser di okuler. Nol DEC mekanis sejajar poros polar.</p>':cal('az','Azimut',0,360,.5,'°')+cal('alt','Ketinggian',0,90,.5,'°'))+
 '<div class="section"><div class="spread"><h3>Fokus okuler</h3><span class="pill">'+n(m.ep)+' mm · '+n(m.eye)+'×</span></div><canvas id="eyepiece" width="580" height="300"></canvas>'+cal('focus','Geser tabung',-8,8,.1,' mm')+'<div class="row equal">'+btn('target','Pusatkan target','compact')+btn('zeroFocus','Fokus nol','compact')+'</div><p class="mini mt">Saat waktu dijeda, bintang tetap pada arah yang Anda tandai. Gerakkan poros sedikit lalu kembalikan target. Kabur dan retikel bersifat ilustratif.</p>'+met([['Pupil keluar',n(m.pupil)+' mm'],['Bidang perkiraan',n(m.field)+'°']])+'</div>'+
 (eq?'<div class="section"><h3>Imbangan RA</h3>'+cal('wt','Jarak beban dari RA',145,345,1,' mm')+'<div id="balance"></div>'+btn('balance','Atur titik perkiraan','wide')+'<p class="mini mt">Massa contoh dapat diubah di Ukuran. Model momen mengabaikan kepala, batang, aksesori tambahan dan gesekan. Tahan alat saat menyetel.</p></div>':'')+'<p class="call">Gerak layar tidak membatasi benturan. Periksa kaki, rel, pemberat dan tabung pada semua posisi sebelum dipakai.</p>'
}
function balance(){
 let m=model.m,diff=m.mm*m.arm-m.cw*S.wt;$('#balance').innerHTML='<p class="desc">Teleskop '+n(m.mm)+' kg × '+n(m.arm)+' mm. Pemberat '+n(m.cw)+' kg. Selisih momen massa '+n(diff)+' kg·mm. '+(Math.abs(diff)<3?'Hampir seimbang.':diff>0?'Sisi tabung lebih berat.':'Sisi pemberat lebih berat.')+'</p>';if($('#pole'))$('#pole').textContent='Kutub '+(S.lat<0?'selatan':'utara')+' · elevasi '+n(Math.abs(S.lat))+'°'+(Math.abs(S.lat)<15?' · cek rentang lintang EQ':'')
}
function reticle(reset=false){
 let el=$('#eyepiece');if(!el)return;let u=app.direction;if(reset||!target)target=u;let c=el.getContext('2d'),m=model.m;
 let length=Math.hypot(target[2],target[0]),a=length>1e-6?[target[2]/length,0,-target[0]/length]:[1,0,0],b=[target[1]*a[2],target[2]*a[0]-target[0]*a[2],-target[1]*a[0]],dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
 let err=Math.acos(Math.min(1,Math.max(-1,dot(u,target))))/RD,x=-dot(u,a)*268/(m.field*RD),y=dot(u,b)*268/(m.field*RD);
 c.clearRect(0,0,580,300);c.save();c.translate(165,150);c.beginPath();c.arc(0,0,134,0,Math.PI*2);c.fillStyle='#050e19';c.fill();c.strokeStyle='#527288';c.lineWidth=3;c.stroke();c.clip();c.strokeStyle='#368c9e';c.lineWidth=1;c.beginPath();c.moveTo(-134,0);c.lineTo(134,0);c.moveTo(0,-134);c.lineTo(0,134);c.stroke();
 let blur=6+Math.abs(S.focus)*5.1;
 if(err<90)for(let i=0;i<17;i++){
 let X=x+(i?Math.sin(i*170.11)*134:0),Y=y+(i?Math.cos(i*28.36)*148:0),r=blur*(i?.42:1.5),g=c.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,i?'#a6c0e0':'#fff7ce');g.addColorStop(.25,i?'#88bce793':'#ffc171c9');g.addColorStop(1,'#9edcff00');c.fillStyle=g;c.fillRect(X-r,Y-r,r*2,r*2)}
 c.restore();c.fillStyle='#b1c8d5';c.font='21px Arial';c.fillText('JARAK SUDUT',330,85);c.font='bold 38px Arial';c.fillStyle='#fff';c.fillText(n(err,2)+'°',330,136);c.font='22px Arial';c.fillStyle='#89e1ce';c.fillText(err<=m.field/2?'Dalam bidang':'Di luar bidang',330,186);c.fillStyle='#bdcfda';c.fillText(Math.abs(S.focus)<.1?'Fokus nominal':'Defokus '+n(S.focus)+' mm',330,223)
}
function result(m){
 return '<h3>Ukuran turunan</h3><div class="diagram">'+drawing(m)+'</div>'+met([['Primer ke sekunder',n(m.L)+' mm'],['Sekunder ke fokus',n(m.b)+' mm'],['Pipa aluminium ×8',n(m.rod,3)+' mm'],['Profil tumpuan',n(m.rail)+' mm'],['Diameter cincin',n(2*m.R)+' mm'],['Margin tiap sisi',n((m.bed-2*m.R)/2)+' mm'],['Sekunder minimum¹',n(m.minor)+' mm'],['Bidang terang penuh',n(m.lit)+' mm'],['Offset per arah',n(m.off)+' mm'],['Obstruksi linear',n(100*m.d/m.D,1)+'%'],['Sudut pipa',n(m.theta,3)+'°'],['Kedalaman parabola',n(m.sag,3)+' mm']])+'<div class="mini">¹ Nilai paraaksial untuk pusat tanpa cadangan. Satuan mm. Desimal merupakan hasil hitung, bukan toleransi fabrikasi.</div>'+m.warn.map(w=>'<div class="call">'+w+'</div>').join('')
}
function designPanel(){
 let c=formCopy||model.c;
 return '<div class="spread"><h2>Ukuran kustom</h2>'+btn('default','150/750','link','reset')+'</div><p>Pilih ukuran awal atau masukkan hasil pengukuran Anda.</p><div class="row equal mb">'+presets.map(([D,F],i)=>btn('preset-'+i,D+'/'+F,'compact '+(D===c.D&&F===c.F?'active':''))).join('')+'</div><form id="config">'+fields.map(([h,...fs])=>'<div class="section"><h3 class="mb">'+h+'</h3><div class="grid">'+fs.map(([k,label,unit,min,max,step])=>'<label class="field">'+label+' <span>('+unit+')</span><input type="number" name="'+k+'" value="'+c[k]+'" min="'+min+'" max="'+max+'" step="any" required inputmode="'+(k==='lat'?'text':'decimal')+'"></label>').join('')+'</div>'+(h==='Dudukan focuser'?'<p class="mini mt">Ukur tinggi dari muka luar panel ke bidang fokus pada langkah tengah. Jarak baut diukur antarpusat.</p>':h==='Cetak & keseimbangan'?'<p class="mini mt">Massa dan titik tumpu adalah asumsi hingga ditimbang. “Kelonggaran” menambah diameter lubang geser, bukan radius.</p>':'')+'</div>').join('')+'<div id="result">'+result(model.m)+'</div><div class="footer row">'+btn('import','Impor JSON')+'<button class="primary" type="submit" style="flex:1">Terapkan ukuran</button></div></form>'
}
function matchList(){
 let q=S.query.toLowerCase(),f=S.filter;
 let matches=model.list.filter(a=>(a.name+' '+a.size+' '+a.id+' '+a.note).toLowerCase().includes(q)&&(f==='all'||f===a.id[0]||f==='buy'&&a.kind==='Beli'||f==='cut'&&a.kind==='Potong'));
 $('#parts').innerHTML='<div class="notice">'+matches.length+' dari '+model.list.length+' jenis · pilih untuk detail</div>'+matches.map(a=>'<button data-part="'+a.id+'" class="part '+(S.pick===a.id?'active':'')+'"><span class="code">'+a.id+'</span><span><strong>'+a.name+'</strong><small>'+a.size+'</small><small>'+a.kind+' · '+a.note+'</small></span><span class="count">×'+a.count+'</span></button>').join('')
}
function partsPanel(){
 return picked()+'<div class="spread"><h2>Daftar komponen</h2>'+btn('csv','CSV','compact','download')+'</div><p>Ukuran dalam mm. Pilih satu jenis mounting. O04 bisa menggantikan P10 dan P11.</p><div class="row mb"><input type="search" id="search" placeholder="Cari nama atau kode" aria-label="Cari komponen" style="flex:1"><select id="filter" aria-label="Kelompok komponen" style="width:43%">'+Object.entries({all:'Semua',P:'Cetak 3D',O:'Optik & alat',T:'Rangka',H:'Pengikat',E:'Ekuatorial',D:'Dobsonian',buy:'Beli',cut:'Potong'}).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'</select></div><div id="parts"></div>'
}
function render(keep=false){
 let y=panel.scrollTop;panel.innerHTML=({build:buildPanel,motion:motionPanel,design:designPanel,parts:partsPanel})[S.tab]();
 if($('#search')){$('#search').value=S.query;$('#filter').value=S.filter;matchList()}
 if($('#config')){$('#config').onsubmit=e=>{e.preventDefault();let c=currentForm();if(setModel(c))toast('Ukuran, model dan daftar potong diperbarui.')};$('#config').querySelectorAll('button[data-act]').forEach(el=>el.type='button')}
 sync();panel.scrollTop=keep?y:0;reticle()
}
function currentForm(){return Object.fromEntries([...$('#config').querySelectorAll('input')].map(x=>[x.name,x.valueAsNumber]))}
function report(errors){$('#result').innerHTML='<div class="call error">'+errors.join('<br>')+'</div>';$('#result').scrollIntoView({block:'nearest'})}
function setModel(c){
 let m=solve(c);if(m.errors.length){if($('#result'))report(m.errors);else toast(m.errors[0]);return false}
 try{let data=make(c,M);stop();clearChoice();Object.assign(S,{lat:c.lat,wt:Math.min(345,Math.max(145,Math.round(m.bal))),focus:0,step:10,explode:0,detach:false});app.set(data);model=data;target=null;formCopy=null;render();return true}catch(e){console.error(e);toast('Model gagal dibentuk. '+e.message);return false}
}
function stop(){clearInterval(timer);timer=null;cancelAnimationFrame(track);track=0;cancelAnimationFrame(run);run=0}
function stage(i){
 S.guided=true;S.step=i;S.explode=0;S.detach=false;S.scope=i<=6?'ota':i<=9?'mount':'all';clearChoice();app.refresh();app.view();render(true)
}
function animate(t){
 let dt=Math.min(.15,(t-last)/1000);last=t;
 let rot=dt*(S.lat<0?1:-1)*360*240/86164.09;
 if(target){
 let a=[0,Math.sin(Math.abs(S.lat)*RD),Math.cos(Math.abs(S.lat)*RD)],v=target,h=rot*RD,cs=Math.cos(h),sn=Math.sin(h),dot=a[1]*v[1]+a[2]*v[2];
 target=v.map((x,i)=>x*cs+sn*(a[(i+1)%3]*v[(i+2)%3]-a[(i+2)%3]*v[(i+1)%3])+a[i]*dot*(1-cs))
 }
 if(follow)S.ra+=rot;if(S.ra>180)S.ra-=360;if(S.ra< -180)S.ra+=360;
 if(follow)app.refresh();if($('#rng-ra'))syncSlider($('#rng-ra'));reticle();track=requestAnimationFrame(animate)
}
function explode(){
 stop();S.guided=false;clearChoice();S.step=10;S.detach=false;S.rays=false;
 let start=S.explode,end=start<50?100:0,now=performance.now();
 function frame(t){let p=Math.min(1,(t-now)/730);S.explode=Math.round(start+(end-start)*(1-Math.cos(p*Math.PI))/2);app.refresh(true);if($('#rng-explode'))syncSlider($('#rng-explode'));if(p<1)run=requestAnimationFrame(frame);else{run=0;render(true)}}
 run=requestAnimationFrame(frame)
}
function popup(title,html){$('#modalTitle').textContent=title;$('#content').innerHTML=html;modal.showModal();modal.scrollTop=0}
const action=(k,t,d,ico,pr=false)=>'<button class="export '+(pr?'primary':'')+'" data-act="'+k+'">'+icon(ico)+'<span>'+t+'<small>'+d+'</small></span></button>';
function exportUI(){
 let m=model.m;
 popup('Ekspor proyek','<p>Ukuran aktif <strong>'+n(m.D)+' / '+n(m.F)+' mm</strong>. Terapkan perubahan sebelum mengekspor. Berkas dibuat langsung di perangkat Anda.</p>'+
 action('zip','Paket fabrikasi · ZIP','12 STL, CAD OpenSCAD, pola kayu, CSV dan JSON sesuai ukuran aktif.','download',true)+
 action('glb','Rakitan yang terlihat · GLB','Model presentasi 3D dalam meter. Buka di Blender atau penampil glTF.','cube')+
 action('plan','Skema jalur cahaya · SVG','Bidang XZ skala 1:1, fokus dan posisi pelat.','sun')+
 action('csv','Daftar komponen · CSV','Nama, bahan, kuantitas, dimensi dan keterangan.','list')+
 action('datum','Koordinat dan panjang · CSV','Posisi optik, datum tiap pelat dan ujung pipa.','tune')+
 action('json','Simpan ukuran · JSON','Impor kembali di studio. Tidak menyimpan kamera.','file')+
 action('import','Impor ukuran · JSON','Muat konfigurasi proyek yang sudah disimpan.','reset')+
 action('png','Gambar model · PNG','Simpan sudut kamera aktif tanpa panel dan label.','photo')+
 '<div class="call">Jangan cetak rakitan GLB sebagai alat fungsional. Bagian cetak bertanda P. Pastikan margin alas dan ukuran kupon uji. '+(m.bed<2*m.R+10?'Pelat melebihi area dengan margin 5 mm.':'')+'</div>')
}
function help(){
 let m=model.m;
 popup('Panduan Newton P1',`<div class="sub">MUHAMMAD THOYFUR · SAMAWATLAB INSTRUMENT STUDIO</div>
 <p>Reflektor visual bongkar pasang dengan dua pilihan dudukan. Gunakan untuk belajar susunan alat, mencocokkan komponen dan menguji ukuran.</p>
 <div class="call"><b>Hanya untuk langit malam.</b> Jangan arahkan teleskop atau pembidik ke Matahari. Uji dengan pengganti kaca yang tidak pecah. Pasang tali pengaman, tahan pemberat, dan periksa semua sambungan sebelum melepas tangan.</div>
 <h3>Menjelajah model</h3><ul><li>Geser untuk memutar. Cubit atau gulir untuk zoom. Dua jari atau tombol kanan untuk menggeser bidang. Ketuk bagian untuk membaca spesifikasi.</li>
 <li>Tekan <b>Urai semua</b> atau geser jarak antarbagian. Pilih <b>Lepas tabung</b> untuk memisahkan kedua modul. Mode Gerak akan merakit alat kembali.</li>
 <li>Pilih bagian di Komponen untuk menyorot, mengisolasi atau melepasnya. Bagian pembelian kecil dapat diwakili satu kelompok. Gunakan tombol panah saat area 3D aktif, tombol Home untuk sudut awal.</li>
 <li>Aktifkan Sinar untuk melihat jalur cahaya. Biru masuk dari langit, jingga memantul melalui diagonal ke okuler. Delapan sinar contoh mengabaikan penghalang kecil.</li></ul>
 <h3>Memilih rancangan hemat</h3><p>Ukur pasangan cermin lebih dahulu. Gunakan P10 dan P11 atau focuser datar O04. Profil 2040 menahan rel sehingga rangka dapat dipindah ke dudukan lain. Untuk Dobsonian, potong D01–D05. Untuk ekuatorial, gunakan kepala dan tripod logam satu paket yang sesuai beban serta lintang. Lihat Komponen untuk detail pengikat.</p>
 <h3>Memeriksa ukuran</h3><p>Masukkan diameter dan fokus cermin, tebal di pusat, diagonal, tinggi bidang fokus dan lubang focuser. Klik Terapkan ukuran lalu Ekspor. Cetak kupon P12 pada skala 100% sebelum mencetak bagian besar. Uji panjang rangka memakai jig sementara dan bintang, lalu kolimasi ulang setiap selesai merakit.</p>
 <h3>Koordinat dan batas model</h3><p>Vertex primer di z = 0. Langit di +Z, focuser di +X, tumpuan di −Y. Untuk ukuran aktif, b = D/2 + 25 + H = ${n(m.b)} mm. L = F − b = ${n(m.L)} mm. Sumbu kecil minimum pada pusat ≈ Db/F. Diameter terang penuh ≈ (Fd − Db)/(F − b). Offset mendekati d/(4f), dengan f = F/D. Pembesaran = F dibagi fokus okuler. Perhitungan paraaksial belum memperhitungkan bevel, klip, vinyet tabung geser dan aberasi.</p>
 <p>RA dan DEC di panel adalah putaran mekanis bertanda menurut tangan kanan. Nol RA berarti pemberat ke bawah saat lintang 0°. Nol DEC mengikuti poros kutub terangkat. Langit 240× menggerakkan target dan dapat mengikuti dengan RA berdasarkan satu hari sideris rata-rata. Latihan tidak memakai katalog langit dan tidak memeriksa tabrakan fisik.</p>
 <h3>Asal rancangan</h3><p>Konsep delapan pipa merujuk OST 150/750 karya La 3ème dimension. Model P1 menggunakan geometri mandiri, pipa Ø10/8, profil 2040, focuser geser, rocker kayu dan opsi kepala ekuatorial. Komponen P1 belum diuji silang dengan STL asli. Ukuran kepala EQ sebatas ilustrasi.</p>
 <ul>${sources.map(([u,l])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+u+'">'+l+'</a></li>').join('')}</ul>
 <details><summary>Lisensi pustaka perangkat lunak</summary><pre id="legal" style="white-space:pre-wrap;font-size:11px;overflow-wrap:anywhere"></pre></details>`);
 $('#legal').textContent=legal
}
const sources=[
 ['https://www.printables.com/model/1325533-ost-open-smallest-telescope-newton-150750','OST 150/750 di Printables'],
 ['https://la3emedim.fr/en/blog/smallest/','La 3ème dimension • konsep Smallest'],
 ['https://la3emedim.fr/assets/SMALLEST%20-%20README.pdf','Panduan resmi Smallest • daftar bahan dan sketsa, hlm. 2–6'],
 ['https://la3emedim.fr/product/miroir-150-750/','Set cermin 150/750 dan 35 mm'],
 ['https://atmsite.udjat.nl/contrib/Carlin/collimation/','Nils Olof Carlin • kolimasi, offset dan bidang terang'],
 ['https://www.celestron.com/blogs/knowledgebase/astronomy-glossary-of-terms','Celestron • pembesaran, pupil dan bidang'],
 ['https://inter-static.skywatcher.com/downloads/eqm-35_manual.pdf','Sky-Watcher EQM-35 • prinsip sumbu dan imbangan, §2'],
 ['https://aa.usno.navy.mil/data/siderealtime','USNO • waktu sideris'],
 ['https://eclipse.aas.org/eye-safety/optics-filters','AAS • keselamatan optik']
];
function setTab(t){
 if(t!==S.tab)stop();S.tab=t;
 if(t==='motion'){Object.assign(S,{scope:'all',detach:false,step:10,explode:0});clearChoice();app.refresh(true);target=null}
 if(t==='design')formCopy=null;render()
}
function controls(id){
 let m=model.m;
 if(id.startsWith('preset-')||id==='default'){
  let [D,F,t,d,cg]=presets[id==='default'?2:+id.slice(7)];let next={...def,D,F,t,d,cg,bed:model.c.bed};if(setModel(next))toast('Preset '+D+'/'+F+' diterapkan.');return
 }
 if(id.startsWith('view-')){app.view(id.slice(5));return}
 if(['one','plan','glb','csv','datum','zip','json','png','import'].includes(id)){
  if(modal.open)modal.close();let name='Newton-'+m.D+'-'+m.F;
  if(id==='one'){let g=model.cad[S.pick];download(S.pick[0]==='P'?stl(g):svg(g),name+'-'+S.pick+'-x'+g.a.count+(S.pick[0]==='P'?'.stl':'.svg'))}
  if(id==='zip'){toast('Menyiapkan berkas…');setTimeout(()=>{download(archive(model,legal),name+'-Fabrication.zip','application/zip');toast('Paket fabrikasi dibuat.')},50)}
  if(id==='glb'){toast('Membuat model GLB…');app.glb().then(()=>toast('Model GLB dibuat.')).catch(e=>toast(e.message))}
  if(id==='plan')download(drawing(m),name+'-Optik.svg','image/svg+xml');
  if(id==='csv')download(table(model),name+'-Daftar.csv','text/csv;charset=utf-8');
  if(id==='datum')download(datum(model),name+'-Koordinat.csv','text/csv;charset=utf-8');
  if(id==='json')download(configText(model.c),name+'.json','application/json');
  if(id==='import')$('#load').click();if(id==='png')app.snapshot();return
 }
 if(id==='track'){if(track)stop();else{last=performance.now();track=requestAnimationFrame(animate)}render(true);return}
 if(id==='play'){if(timer){stop();render(true);return}stop();timer=setInterval(()=>{if(S.step===9){clearInterval(timer);timer=null}stage(S.step+1)},3100);stage(1);return}
 if(id==='next'||id==='prev'){stop();stage(id==='next'?S.step%10+1:Math.max(1,S.step-1));return}
 if(id==='explode'){explode();return}
 if(id==='toParts'){setTab('parts');return}
 if(id==='target'){reticle(true);return}
 if(id==='zeroFocus'){S.focus=0;sync();app.refresh();reticle();return}
 if(id==='balance'){S.wt=Math.max(145,Math.min(345,Math.round(model.m.bal)));if(Math.abs(S.wt-m.bal)>1)toast('Di luar jangkauan. Sesuaikan massa.');sync();app.refresh(true);return}
 stop();
 if(id==='reset'||id==='resetMotion'){Object.assign(S,{guided:false,ra:-51,dec:-64,az:17,alt:41,focus:0,lat:m.lat,wt:Math.max(145,Math.min(345,Math.round(m.bal))),scope:'all',rays:false,step:10,detach:false,explode:0});clearChoice();target=null}
 if(id==='polar'){S.ra=0;S.dec=0;target=null}
 if(id==='separate'||id==='combine'){clearChoice();S.explode=0;S.scope='all';S.guided=false;S.step=10;S.detach=id==='separate'&&!S.detach}
 if(id==='solo'){S.iso=S.pick;S.step=10;S.explode=0;S.detach=false}
 if(id==='uniso'){if(S.pick==='P12')S.pick=null;S.iso=null}
 if(id==='clear'){S.pick=null;S.iso=null}
 if(id==='hide'){S.hide.add(S.pick);S.pick=null}
 if(id==='unhide')S.hide.clear();
 app.refresh(true);if(['reset','resetMotion','solo','uniso','clear'].includes(id))app.view();render(id==='polar')
}
function setup(){
 $('#save').onclick=exportUI;$('#help').onclick=help;$('#close').onclick=()=>modal.close();
 $('#load').onchange=async e=>{let file=e.target.files[0];if(!file)return;try{if(file.size>1e5)throw Error('JSON terlalu besar.');let c=configFrom(JSON.parse(await file.text()));if(setModel(c))toast('Ukuran dimuat.')}catch(x){toast('Gagal memuat. '+x.message)}e.target.value=''};
 for(let id of ['home','fit'])$('#'+id).onclick=()=>app.view(id);
 $('#zoomIn').onclick=()=>app.zoom(1.28);$('#zoomOut').onclick=()=>app.zoom(1/1.28);$('#full').onclick=()=>document.body.classList.toggle('big');
 $('#night').onclick=()=>{S.night=document.body.classList.toggle('night');sync()};
 $('#labels').onclick=()=>{S.labels=!S.labels;sync();app.refresh()};
 $('#rays').onclick=()=>{stop();S.rays=!S.rays;if(S.rays){S.scope='ota';clearChoice();S.explode=0;S.step=10;S.tab='build';S.detach=false}app.refresh();app.view();render()};
 document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('big');if(document.activeElement!==$('#area'))return;let k={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowDown:[0,.1],ArrowUp:[0,-.1]}[e.key];if(k){e.preventDefault();app.turn(...k)}if(e.key==='Home')app.view()});
 document.addEventListener('click',e=>{
  let el=e.target.closest('button');if(!el)return;let q=el.dataset;
  if(q.scope)setScope(q.scope);
  if(q.m){S.mount=q.m;target=null;setScope(S.scope==='ota'?'all':S.scope)}
  if(q.tab)setTab(q.tab);
  if(q.part)choose(q.part);
  if(q.act)controls(q.act);
  if(q.step){stop();stage(+q.step)}
 });
 panel.addEventListener('input',e=>{
  let el=e.target,k=el.dataset.key;
  if(el.id==='follow'){follow=el.checked;return}
  if(el.id==='search'){S.query=el.value;matchList();return}
  if(el.id==='filter'){S.filter=el.value;matchList();return}
  if(el.closest('#config')){let m=solve(currentForm());$('#result').innerHTML=m.errors.length?'<div class="call error">'+m.errors.join('<br>')+'</div>':result(m);return}
  if(!k)return;S[k]=+el.value;
  if(k==='explode'){stop();S.guided=false;S.step=10;S.detach=false;S.iso=null;S.rays=false;if(S.pick==='P12')S.pick=null;let btn=$('[data-act=explode]');btn.innerHTML=icon(S.explode>49?'attach':'split')+(S.explode>49?'Rakit semua':'Urai semua');$('#float').innerHTML=''}
  if(k==='lat'){model.c.lat=S.lat;model.m.lat=S.lat;model.m.warn=solve(model.c).warn;let e=model.list.find(a=>a.id==='E02');e.size='Contoh Ø138 · sudut '+n(Math.abs(S.lat))+'°';e.use='Arahkan poros ke kutub '+(S.lat<0?'selatan':'utara')+'. Cek rentang kepala EQ.'}
  if(k==='ra'&&track){stop();$('[data-act=track]').innerHTML=icon('play')+'Langit 240×'}
  syncSlider(el);app.refresh(k==='explode');if($('#balance'))balance();reticle()
 });
 panel.addEventListener('change',e=>{if(e.target.dataset.key==='explode')render(true);if(['ra','dec','az','alt','lat'].includes(e.target.dataset.key))app.refresh(true)})
}
async function start(){
 let wasm=Uint8Array.from(atob('__WASM__'),x=>x.charCodeAt(0)),mo=await Module({wasmBinary:wasm});mo.setup();M=mo.Manifold;
 try{app=studio($('#area'),S,choose)}catch(e){gl=false;console.error(e);const noop=()=>{};app={set:noop,refresh:noop,view:noop,has:()=>false,where:()=>0,zoom:noop,turn:noop,direction:[0,0,1],glb:async()=>{throw Error('WebGL tidak aktif')},snapshot:()=>toast('WebGL tidak aktif')};$('#loading').textContent='Tampilan 3D memerlukan WebGL. Buka index.html di Chrome atau Edge dengan akselerasi grafis aktif. Ukuran, daftar dan STL tetap dapat digunakan.'}
 setup();if(!setModel({...def}))throw Error('Model tidak selesai dibuat');if(gl)$('#loading').remove();
 document.body.dataset.ready='1';
 /*TEST*/
}
start().catch(e=>{console.error(e);if($('#loading'))$('#loading').textContent='Studio tidak dapat dibuka. Coba Chrome atau Edge terbaru. '+e.message});
