/* Rumus dan data: matahari, salat, hijriah, weton, zodiak, abjad */
'use strict';
var rad=Math.PI/180;
var GL={Matahari:'\u2609\uFE0E',Bulan:'\u263D\uFE0E',Mars:'\u2642\uFE0E',Merkurius:'\u263F\uFE0E',Jupiter:'\u2643\uFE0E',Venus:'\u2640\uFE0E',Saturnus:'\u2644\uFE0E'};
var AR={Matahari:'الشمس',Bulan:'القمر',Mars:'المريخ',Merkurius:'عطارد',Jupiter:'المشتري',Venus:'الزهرة',Saturnus:'زحل'};
function sun(y,m,d,lat,lon){
 var base=Date.UTC(y,m,d), N=Math.floor((base-Date.UTC(y,0,0))/864e5), g=2*Math.PI/365*(N-1);
 var eqt=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
 var dc=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
 var c=Math.cos(90.833*rad)/(Math.cos(lat*rad)*Math.cos(dc))-Math.tan(lat*rad)*Math.tan(dc);
 c=Math.max(-1,Math.min(1,c)); var ha=Math.acos(c)/rad;
 return{rise:new Date(base+(720-4*(lon+ha)-eqt)*6e4),set:new Date(base+(720-4*(lon-ha)-eqt)*6e4)};
}
var CH=['Saturnus','Jupiter','Mars','Matahari','Venus','Merkurius','Bulan'];
var RULER=['Matahari','Bulan','Mars','Merkurius','Jupiter','Venus','Saturnus'];
var HARI=['Ahad','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
function hm(d){return d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace('.',':')}

var HB=['Muharram','Safar','Rabiul Awal','Rabiul Akhir','Jumadil Awal','Jumadil Akhir','Rajab','Syaban','Ramadan','Syawal','Dzulkaidah','Dzulhijjah'];
var HKOR=(typeof HIJRI_KOREKSI==='number')?HIJRI_KOREKSI:0;
function hijri(d){var p={};new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(new Date(d.getTime()+HKOR*864e5)).forEach(function(x){p[x.type]=x.value});return +p.day+' '+HB[+p.month-1]+' '+p.year+' H'}

function sp(y,m,d){var N=Math.floor((Date.UTC(y,m,d)-Date.UTC(y,0,0))/864e5),g=2*Math.PI/365*(N-1);
 return{e:229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g)),
 d:0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g)};}
function hang(lat,dc,alt){var c=(Math.sin(alt*rad)-Math.sin(lat*rad)*Math.sin(dc))/(Math.cos(lat*rad)*Math.cos(dc));return Math.acos(Math.max(-1,Math.min(1,c)))/rad*4;}

var NH=[5,4,3,7,8,6,9],PS=['Legi','Pahing','Pon','Wage','Kliwon'],NP=[5,9,7,4,8];
function weton(v){var p=v.split('-'),dt=new Date(Date.UTC(+p[0],+p[1]-1,+p[2])),days=Math.round((dt-Date.UTC(2000,0,1))/864e5),pi=((days%5)+5)%5,hi=dt.getUTCDay();
 return{h:HARI[hi],p:PS[pi],n:NH[hi]+NP[pi]};}

var ZS=['Aquarius','Pisces','Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagitarius','Capricorn'],ZC=[20,19,21,20,21,21,23,23,23,23,22,22];
var ZU={Aries:'Api',Leo:'Api',Sagitarius:'Api',Taurus:'Tanah',Virgo:'Tanah',Capricorn:'Tanah',Gemini:'Udara',Libra:'Udara',Aquarius:'Udara',Cancer:'Air',Scorpio:'Air',Pisces:'Air'};
function zod(v){var p=v.split('-'),m=+p[1]-1,d=+p[2],z=d>=ZC[m]?ZS[m]:ZS[(m+11)%12];return{z:z,u:ZU[z]};}

var V={'\u0627':1,'\u0623':1,'\u0625':1,'\u0622':1,'\u0671':1,'\u0628':2,'\u062C':3,'\u062F':4,'\u0647':5,'\u0629':5,'\u0648':6,'\u0624':6,'\u0632':7,'\u062D':8,'\u0637':9,'\u064A':10,'\u0649':10,'\u0626':10,'\u0643':20,'\u06A9':20,'\u0644':30,'\u0645':40,'\u0646':50,'\u0633':60,'\u0639':70,'\u0641':80,'\u0635':90,'\u0642':100,'\u0631':200,'\u0634':300,'\u062A':400,'\u062B':500,'\u062E':600,'\u0630':700,'\u0636':800,'\u0638':900,'\u063A':1000};
var UN=['Air','Api','Tanah','Udara'];

/* Manzilah bulan (28 manzilah, zodiak sidereal Lahiri) */
var MN=[['Ash-Sharatan','الشرطان'],['Al-Buthain','البطين'],['Ats-Tsurayya','الثريا'],['Ad-Dabaran','الدبران'],["Al-Haq'ah",'الهقعة'],["Al-Han'ah",'الهنعة'],["Adz-Dzira'",'الذراع'],['An-Nathrah','النثرة'],['Ath-Tharf','الطرف'],['Al-Jabhah','الجبهة'],['Az-Zubrah','الزبرة'],['Ash-Sharfah','الصرفة'],["Al-Awwa'",'العواء'],['As-Simak','السماك'],['Al-Ghafr','الغفر'],['Az-Zubana','الزبانى'],['Al-Iklil','الإكليل'],['Al-Qalb','القلب'],['Asy-Syaulah','الشولة'],["An-Na'am",'النعائم'],['Al-Baldah','البلدة'],["Sa'd adz-Dzabih",'سعد الذابح'],["Sa'd Bula'",'سعد بلع'],["Sa'd as-Su'ud",'سعد السعود'],["Sa'd al-Akhbiyah",'سعد الأخبية'],['Al-Fargh al-Muqaddam','الفرغ المقدم'],["Al-Fargh al-Mu'akhkhar",'الفرغ المؤخر'],['Ar-Risha','الرشاء']];
var FS=['Bulan Baru','Sabit Awal','Perbani Awal','Cembung Awal','Purnama','Cembung Akhir','Perbani Akhir','Sabit Akhir'];
var ZN=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagitarius','Capricorn','Aquarius','Pisces'];
function jdn(d){return d.getTime()/864e5+2440587.5}
function nrm(x){return((x%360)+360)%360}
function sunLon(d){var n=jdn(d)-2451545,g=(357.528+0.9856003*n)*rad;return nrm(280.460+0.9856474*n+1.915*Math.sin(g)+0.020*Math.sin(2*g))}
function moonLon(d){var n=jdn(d)-2451545,M=(134.963+13.064993*n)*rad,D=(297.850+12.190749*n)*rad,S=(357.529+0.98560028*n)*rad,F=(93.272+13.229350*n)*rad;
 return nrm(218.316+13.176396*n+6.289*Math.sin(M)+1.274*Math.sin(2*D-M)+0.658*Math.sin(2*D)+0.214*Math.sin(2*M)-0.186*Math.sin(S)-0.114*Math.sin(2*F))}
function ayan(d){return 23.857+0.0139*((jdn(d)-2451545)/365.25)}
function manzilah(d){var ml=moonLon(d),el=nrm(ml-sunLon(d)),i=Math.floor(nrm(ml-ayan(d))/(360/28));
 return{i:i,nama:MN[i][0],ar:MN[i][1],fase:FS[Math.floor((el+22.5)/45)%8],cahaya:(1-Math.cos(el*rad))/2*100,lon:ml,zn:ZN[Math.floor(ml/30)],dg:ml%30}}
/* Keterangan jam planet (ringkasan tradisi, tulisan sendiri) */
var JT={
Matahari:{w:'Terang, berwibawa, dan memimpin.',c:'Urusan dengan pimpinan atau pejabat, mengambil keputusan, tampil di depan umum.',h:'Bersikap sombong atau memaksakan kehendak.'},
Bulan:{w:'Lembut, perasa, dan mudah berubah.',c:'Urusan keluarga dan rumah, bepergian, membersihkan diri, menenangkan hati.',h:'Memutuskan hal besar saat suasana hati sedang labil.'},
Mars:{w:'Tegas, berani, dan panas.',c:'Olahraga, pekerjaan yang butuh tenaga dan keberanian, membela yang benar.',h:'Bertengkar, mengambil keputusan saat emosi, dan berkendara ugal-ugalan.'},
Merkurius:{w:'Cerdas, lincah, dan komunikatif.',c:'Belajar, menulis, berdagang, menghitung, mengurus surat dan administrasi.',h:'Menandatangani perjanjian tanpa membaca teliti.'},
Jupiter:{w:'Bijak, dermawan, dan penuh kebaikan.',c:'Menuntut ilmu, meminta nasihat, urusan hukum, bersedekah, memulai usaha baik.',h:'Berlebihan dan boros karena terlalu optimis.'},
Venus:{w:'Indah, ramah, dan penuh kasih.',c:'Silaturahmi, urusan hati dan keluarga, seni, berhias, mempererat hubungan.',h:'Terlena oleh kesenangan sampai lupa kewajiban.'},
Saturnus:{w:'Disiplin, sabar, dan penuh perhitungan.',c:'Pekerjaan berat dan jangka panjang, merapikan urusan, belajar bersabar.',h:'Tergesa-gesa dan memulai sesuatu tanpa persiapan.'}};

/* Waktu masuk dan keluar manzilah (dicari dengan langkah waktu lalu bisection) */
function mzIdx(t){return Math.floor(nrm(moonLon(t)-ayan(t))/(360/28))}
function mzSpan(i,t){var st=12e5,a=t.getTime(),b=a,k,lo,hi,m;
 for(k=0;k<200&&mzIdx(new Date(a-st))===i;k++)a-=st;
 for(k=0;k<200&&mzIdx(new Date(b+st))===i;k++)b+=st;
 lo=a-st;hi=a;for(k=0;k<18;k++){m=(lo+hi)/2;if(mzIdx(new Date(m))===i)hi=m;else lo=m}
 var ent=hi;lo=b;hi=b+st;for(k=0;k<18;k++){m=(lo+hi)/2;if(mzIdx(new Date(m))===i)lo=m;else hi=m}
 return{a:new Date(ent),b:new Date(lo)}}
function mzNext(i,d){var t=d.getTime();for(var k=0;k<720;k++,t+=36e5)if(mzIdx(new Date(t))===i)return new Date(t);return null}

/* Hikmah hari */
var HARI_AR=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var NK=['Syams','Qamar','Mirrikh',"'Utharid",'Musytari','Zuhrah','Zuhal'];
