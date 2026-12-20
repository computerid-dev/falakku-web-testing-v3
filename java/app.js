/* Logika tampilan dan interaksi */
(function(){
'use strict';
 document.getElementById('appName').textContent=APP_NAME; document.title=APP_NAME;
var $=function(i){return document.getElementById(i)};
var pos={lat:-6.2088,lon:106.8456,real:false};var setLoc,jl=[],bm=0,bd=new Date();
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}

/* Tab */
$('nav').addEventListener('click',function(e){var bt=e.target.closest('button'),t=bt&&bt.getAttribute('data-t');if(!t)return;
 [].forEach.call(document.querySelectorAll('section'),function(s){s.classList.toggle('on',s.id===t)});
 [].forEach.call(document.querySelectorAll('nav button'),function(b){b.classList.toggle('on',b===bt)});});

/* Lokasi */
setLoc=function(){ $('loc').textContent=(pos.real?'Lokasi: ':'Lokasi bawaan (Jakarta): ')+pos.lat.toFixed(3)+', '+pos.lon.toFixed(3); renderKiblat(); renderJam(); };
if(navigator.geolocation){navigator.geolocation.getCurrentPosition(function(p){pos={lat:p.coords.latitude,lon:p.coords.longitude,real:true};setLoc()},function(){setLoc()},{timeout:10000,maximumAge:600000});}else setLoc();

/* Matahari */
function renderJam(){
 var now=new Date(), b=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 var s=sun(b.getFullYear(),b.getMonth(),b.getDate(),pos.lat,pos.lon);
 if(now<s.rise){b.setDate(b.getDate()-1);s=sun(b.getFullYear(),b.getMonth(),b.getDate(),pos.lat,pos.lon);}
 var n=new Date(b);n.setDate(n.getDate()+1);var s2=sun(n.getFullYear(),n.getMonth(),n.getDate(),pos.lat,pos.lon);
 var start=CH.indexOf(RULER[b.getDay()]), dl=(s.set-s.rise)/12, nl=(s2.rise-s.set)/12, cur=-1, list=[];
 for(var k=0;k<24;k++){var a=k<12?+s.rise+k*dl:+s.set+(k-12)*nl, z=k<12?a+dl:a+nl;
  var on=now>=a&&now<z; if(on)cur=k; list.push({p:CH[(start+k)%7],a:new Date(a),z:new Date(z),on:on,k:k});}
 function row(x){return '<div class="hr'+(x.on?' now':'')+'" data-k="'+x.k+'" tabindex="0" role="button"><span><i class="gl">'+GL[x.p]+'</i>'+x.p+' <span class="ar">'+AR[x.p]+'</span></span><span class="mu">'+hm(x.a)+' - '+hm(x.z)+'</span></div>'}
 jl=list;$('jSiang').innerHTML=list.slice(0,12).map(row).join(''); $('jMalam').innerHTML=list.slice(12).map(row).join('');
 $('jDay').textContent='Hari '+HARI[b.getDay()]+' | pemilik hari: '+RULER[b.getDay()]+' | terbit '+hm(s.rise)+', terbenam '+hm(s.set);
 if(cur>=0){$('jNow').textContent='Jam '+list[cur].p;$('jSub').textContent='Berakhir pukul '+hm(list[cur].z)+' | berikutnya '+list[(cur+1)%24].p;}
}
setInterval(renderJam,15000);

/* Hijriah */
function renderHij(){var d=new Date();
 try{$('hNow').textContent=hijri(d);}catch(e){$('hNow').textContent='Browser belum mendukung kalender Hijriah'}
 $('hMas').textContent=d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 $('hTgl').value=d.toISOString().slice(0,10);showTgl();}
function showTgl(){var v=$('hTgl').value;if(!v){$('hRes').textContent='-';return}
 var p=v.split('-');try{$('hRes').textContent=hijri(new Date(+p[0],+p[1]-1,+p[2],12))}catch(e){$('hRes').textContent='-'}}
$('hTgl').addEventListener('change',showTgl);

/* Kiblat */
var kBear=0,heading=null;
function renderKiblat(){var f1=pos.lat*rad,f2=21.4225*rad,dl=(39.8262-pos.lon)*rad;
 kBear=(Math.atan2(Math.sin(dl)*Math.cos(f2),Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl))/rad+360)%360;
 $('kDeg').textContent=kBear.toFixed(1)+'\u00B0 dari utara';drawNdl();}
function drawNdl(){var r=heading===null?kBear:kBear-heading;$('ndl').style.transform='rotate('+r+'deg)';}
function onOri(e){var h=typeof e.webkitCompassHeading==='number'?e.webkitCompassHeading:(e.alpha!==null&&e.alpha!==undefined?360-e.alpha:null);
 if(h!==null){heading=h;drawNdl();$('kInfo').textContent='Putar badan sampai jarum menghadap atas.';}}
$('kBtn').addEventListener('click',function(){
 function go(){window.addEventListener('deviceorientationabsolute',onOri,true);window.addEventListener('deviceorientation',onOri,true);}
 if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){
  DeviceOrientationEvent.requestPermission().then(function(r){if(r==='granted')go()}).catch(function(){});}
 else go();});

/* Tasbih */
var cnt=0,tot=+(store('fk_tot')||0);
$('tTgt').value=store('fk_tgt')||33;
function drawT(){$('tas').textContent=cnt;$('tInfo').textContent='Total semua sesi: '+tot;}
$('tas').addEventListener('click',function(){cnt++;tot++;store('fk_tot',String(tot));
 var t=+$('tTgt').value;if(t>0&&cnt>=t){if(navigator.vibrate)navigator.vibrate([120,60,120]);cnt=0;}
 else if(navigator.vibrate)navigator.vibrate(15);drawT();});
$('tRst').addEventListener('click',function(){cnt=0;drawT();});
$('tTgt').addEventListener('change',function(){store('fk_tgt',$('tTgt').value)});
drawT();

/* Abjad */
$('aIn').addEventListener('input',function(){var s=this.value,t=0,d=[];
 for(var i=0;i<s.length;i++){var v=V[s[i]];if(v){t+=v;d.push(s[i]+'='+v)}}
 $('aTot').textContent=t;$('aUn').textContent=t?'Unsur: '+UN[t%4]+' (sisa '+(t%4)+')':'Unsur: -';$('aDet').textContent=d.join('  ');});

/* Salat */
function renderSalat(){var n=new Date(),y=n.getFullYear(),m=n.getMonth(),d=n.getDate(),q=sp(y,m,d),b=Date.UTC(y,m,d),t=720-4*pos.lon-q.e;
 var ash=Math.atan(1/(1+Math.tan(Math.abs(pos.lat*rad-q.d))))/rad;
 var L=[['Subuh',t-hang(pos.lat,q.d,-20)],['Terbit',t-hang(pos.lat,q.d,-0.833)],['Dzuhur',t+2],['Ashar',t+hang(pos.lat,q.d,ash)+2],['Maghrib',t+hang(pos.lat,q.d,-0.833)+2],['Isya',t+hang(pos.lat,q.d,-18)+2]],nx=null;
 var h=L.map(function(x){var dt=new Date(b+x[1]*6e4);if(!nx&&dt>n&&x[0]!=='Terbit')nx=[x[0],dt];return '<div class="hr"><span>'+x[0]+'</span><span class="mu">'+hm(dt)+'</span></div>'}).join('');
 $('sTbl').innerHTML=h;$('sNext').textContent=nx?nx[0]+' '+hm(nx[1]):'Subuh besok';}
renderSalat();setInterval(renderSalat,30000);
var _sl=setLoc;setLoc=function(){_sl();renderSalat()};

/* Weton */
$('wDt').addEventListener('change',function(){if(!this.value){$('wRes').textContent='-';return}var w=weton(this.value);
 $('wRes').textContent=w.h+' '+w.p;$('wDet').textContent='Neptu hari + pasaran = '+w.n;});

/* Zodiak */
function zRen(){var a=$('zA').value,b=$('zB').value,A=a?zod(a):null,B=b?zod(b):null;
 $('zAr').textContent=A?A.z+' ('+A.u+')':'-';$('zBr').textContent=B?B.z+' ('+B.u+')':'-';
 if(!A||!B){$('zCmp').textContent='Isi dua tanggal untuk lihat kecocokan';return}
 var k=[A.u,B.u].sort().join('-'),r=A.u===B.u?'Selaras: unsur sama, mudah saling paham':(k==='Api-Udara'||k==='Air-Tanah')?'Saling melengkapi: unsur saling mendukung':'Perlu penyesuaian: unsur berbeda, butuh pengertian';
 $('zCmp').textContent=r;}
$('zA').addEventListener('change',zRen);$('zB').addEventListener('change',zRen);

/* Utama */
$('dvN').textContent=DEV.name;var wl=$('dvW');wl.textContent='WhatsApp '+DEV.wa;wl.href='https://wa.me/62'+DEV.wa.replace(/^0/,'');
var ML=[['jam','Jam Planet'],['bln','Manzilah Bulan'],['hkm','Hikmah Hari'],['hij','Hijriah'],['kib','Kiblat'],['tsb','Tasbih'],['abj','Hisabul Jummal'],['sal','Jadwal Salat'],['wet','Weton'],['zod','Zodiak']];
var SG=['Cari Hari Baik','FalakApp Pro','Hitungan Orang Sakit',"Hitung Asma'ul Husna",'Hitung Kemenangan','Hitung Pernikahan','Keadaan Alam','Keberuntungan','Kompas Rijalul Ghoib','Majmuah Saah Khobar','Selamatan Meninggal','Syaroful Kawakib','Tafsir Mimpi','Wafaq & Azimat','Wafaq Bintang','Wafaq Hirzul Ghosilah','Wafaq Kholil Wasath','Wafaq Lafdzi','Zodiac Ruhany'];
$('uMenu').innerHTML=ML.map(function(m){return '<button data-go="'+m[0]+'">'+m[1]+'</button>'}).join('');
$('uSegera').innerHTML=SG.map(function(n){return '<span class="chip">'+n+'</span>'}).join('');
$('utm').addEventListener('click',function(e){var b=e.target.closest('[data-go]'),g=b&&b.getAttribute('data-go');if(g)document.querySelector('nav button[data-t="'+g+'"]').click();});
function two(n){return n<10?'0'+n:''+n}
function renderUtama(){var n=new Date(),w=weton(n.getFullYear()+'-'+two(n.getMonth()+1)+'-'+two(n.getDate()));
 $('uHij').textContent=n.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 try{$('uTgl').textContent='Hijriah: '+hijri(n)}catch(e){}
 var mz=manzilah(n);$('uMnz').textContent=mz.ar+' | '+mz.nama;$('uFase').textContent='Fase: '+mz.fase+' | Cahaya: '+mz.cahaya.toFixed(1)+'%';$('uWet').textContent='Weton '+w.h+' '+w.p+' | Neptu '+w.n;
 $('uJam').textContent=$('jNow').textContent.replace('Jam ','');$('uSal').textContent=$('sNext').textContent;}
var _s2=setLoc;setLoc=function(){_s2();renderUtama()};
setInterval(renderUtama,15000);
/* Donasi */
$('dnList').innerHTML=DONASI.map(function(d,i){var e=!d.nomor;return '<div class="hr" style="display:block"><div class="mu">'+d.judul+(d.nama?' - '+d.nama:'')+'</div><div class="big" style="font-size:1.4rem">'+(e?'Belum diisi':d.nomor)+'</div><div class="mu">'+(d.an?'a.n. '+d.an:'&nbsp;')+'</div><button data-i="'+i+'"'+(e?' disabled':'')+' style="margin-top:6px">Salin</button></div>'}).join('');
function salin(t,b){function ok(){b.textContent='Tersalin';setTimeout(function(){b.textContent='Salin'},1500)}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){})}
 else{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(x){}document.body.removeChild(a)}}
$('dnList').addEventListener('click',function(e){var i=e.target.getAttribute('data-i');if(i!==null)salin(DONASI[+i].nomor,e.target)});
$('uDon').addEventListener('click',function(){$('ov').classList.add('on')});
$('ovX').addEventListener('click',function(){$('ov').classList.remove('on')});

/* Bulan */
function renderBulan(d){var m=manzilah(d);bm=m.i;bd=d;
 $('bTgl').textContent=d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+' | '+two(d.getHours())+':'+two(d.getMinutes());
 $('bAr').textContent=m.ar;$('bNm').textContent=m.nama+' (manzilah ke-'+(m.i+1)+' dari 28)';
 $('bFs').textContent='Fase: '+m.fase+' | Cahaya: '+m.cahaya.toFixed(1)+'%';
 $('bZd').textContent='Posisi bulan: '+m.dg.toFixed(2)+'\u00B0 '+m.zn+' (bujur '+m.lon.toFixed(2)+'\u00B0)';
 $('bList').innerHTML=MN.map(function(x,i){return '<div class="hr'+(i===m.i?' now':'')+'" data-i="'+i+'" tabindex="0" role="button"><span>'+(i+1)+'. '+x[0]+'</span><span class="ar">'+x[1]+'</span></div>'}).join('');}
function bulanNow(){var n=new Date();$('bDt').value=n.getFullYear()+'-'+two(n.getMonth()+1)+'-'+two(n.getDate())+'T'+two(n.getHours())+':'+two(n.getMinutes());renderBulan(n);}
$('bDt').addEventListener('change',function(){if(this.value)renderBulan(new Date(this.value))});
$('bNow').addEventListener('click',bulanNow);bulanNow();
/* Keterangan manzilah */
function fdt(t){return t.toLocaleString('id-ID',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}
function bukaMz(i){var st=360/28,ay=ayan(bd),cur=(i===bm),t0=cur?bd:mzNext(i,bd),sp=t0?mzSpan(i,t0):null,x=MN[i],dz=MZD[i];
 $('mzT').innerHTML='<span class="ar" style="font-size:1.5rem;margin:0">'+x[1]+'</span> <span class="mu">'+x[0]+'</span>';
 $('mzS').textContent='Manzilah ke-'+(i+1)+' dari 28'+(dz&&dz.arti?' | Arti: '+dz.arti:'');
 var h='<h3>Rentang posisi</h3><div>Sidereal '+(i*st).toFixed(2)+'\u00B0 - '+((i+1)*st).toFixed(2)+'\u00B0</div><div class="mu">Setara bujur tropis sekitar '+nrm(i*st+ay).toFixed(2)+'\u00B0 - '+nrm((i+1)*st+ay).toFixed(2)+'\u00B0 (ayanamsa '+ay.toFixed(2)+'\u00B0)</div>';
 if(sp)h+='<h3>'+(cur?'Waktu manzilah ini':'Bulan masuk berikutnya')+'</h3><div>Masuk: '+fdt(sp.a)+'</div><div>Keluar: '+fdt(sp.b)+'</div>';
 if(dz&&dz.watak)h+='<h3>Watak astrologi</h3><div>'+(dz.sifat?'<span class="ac">'+dz.sifat+'</span> | ':'')+dz.watak+'</div><h3>Bulan Suryani / Rumi</h3><div>'+dz.bulan+'</div><h3>Sistem Anwa\' (iklim dan tani)</h3><div>'+dz.anwa+'</div><h3>Pepatah falak</h3><div class="mu">\u201C'+dz.pepatah+'\u201D</div>';
 else h+='<h3>Keterangan</h3><div class="mu">Keterangan manzilah ini belum diisi.</div>';
 $('mzB').innerHTML=h;$('ovMz').classList.add('on');}
function pickMz(e){var r=e.target.closest('.hr');if(r&&r.getAttribute('data-i')!==null)bukaMz(+r.getAttribute('data-i'))}
$('bList').addEventListener('click',pickMz);$('bList').addEventListener('keydown',function(e){if(e.key==='Enter')pickMz(e)});
$('bKet').addEventListener('click',function(){bukaMz(bm)});
$('ovMzX').addEventListener('click',function(){$('ovMz').classList.remove('on')});
/* Keterangan jam */
function bukaJam(k){var x=jl[k];if(!x)return;var t=JT[x.p];
 $('jmT').innerHTML='<span class="gl">'+GL[x.p]+'</span>Jam '+x.p+' <span class="ar">'+AR[x.p]+'</span>';
 $('jmS').textContent=(k<12?'Siang':'Malam')+' (jam ke-'+(k%12+1)+') | '+hm(x.a)+' - '+hm(x.z)+(x.on?' | sedang aktif':'');
 $('jmB').innerHTML='<h3>Watak</h3><div>'+t.w+'</div><h3>Cocok untuk</h3><div>'+t.c+'</div><h3>Sebaiknya dihindari</h3><div>'+t.h+'</div><p class="mu">Keterangan ini pedoman tradisi, bukan kepastian. Tetap utamakan musyawarah, ikhtiar, dan doa.</p>';
 $('ovJam').classList.add('on');}
['jSiang','jMalam'].forEach(function(id){var el=$(id);
 function pick(e){var r=e.target.closest('.hr');if(r)bukaJam(+r.getAttribute('data-k'))}
 el.addEventListener('click',pick);el.addEventListener('keydown',function(e){if(e.key==='Enter')pick(e)});});
$('ovJX').addEventListener('click',function(){$('ovJam').classList.remove('on')});

/* Hikmah */
var kMode='r';
$('kDay').innerHTML=HARI.map(function(n,i){return '<option value="'+i+'">'+n+'</option>'}).join('');$('kDay').value=String(new Date().getDay());
function hRow(l,v){return v?'<h3>'+l+'</h3><div>'+v+'</div>':''}
function renderHikmah(){var di=+$('kDay').value,pl=RULER[di],d=HKM[di]||{};
 $('kNm').textContent=HARI[di];$('kAr').textContent=HARI_AR[di];$('kNs').textContent='Nisbat kawkab: '+NK[di]+' / '+pl;
 var h=hRow('Watak hari',JT[pl].w)+hRow('Asmak Suryani',d.asmak?d.asmak+(d.padanan?' ('+d.padanan+')':''):'')+hRow('Khodam ulwi',d.ulwi)+hRow('Khodam sufli',d.sufli);
 if(kMode==='d')h+=hRow('Planet dan unsur',d.planet?d.planet+' | Unsur: '+d.unsur:'')+hRow('Buhur / asapan',d.bukhur)+(d.qosam?'<h3>Qosam harian</h3><img class="qosam" src="'+d.qosam+'" alt="Lafaz qosam hari '+HARI[di]+'"><div class="mu" style="margin-top:8px">Artinya: '+d.artinya+'</div>':'')+(d.asmak?'<p class="mu">'+HKCAT+'</p>':'');
 $('kBody').innerHTML=h;$('kRs').className=kMode==='r'?'pri':'';$('kDt').className=kMode==='d'?'pri':'';}
$('kDay').addEventListener('change',renderHikmah);
$('kRs').addEventListener('click',function(){kMode='r';renderHikmah()});
$('kDt').addEventListener('click',function(){kMode='d';renderHikmah()});
$('kCp').addEventListener('click',function(){salin($('kNm').textContent+' ('+$('kAr').textContent+')\n'+$('kNs').textContent+'\n'+$('kBody').innerText,$('kCp'))});
renderHikmah();
try{var sk=localStorage.getItem('fk_hkor');if(sk!==null&&sk!=='')HKOR=+sk}catch(e){}
$('hKor').value=String(HKOR);
$('hKor').addEventListener('change',function(){HKOR=+this.value;store('fk_hkor',this.value);renderHij();renderUtama()});
renderHij();setLoc();renderUtama();
})();
