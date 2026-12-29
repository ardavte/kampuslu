// Davutpaşa'daki G33'ün (Yıldız) yerini tutar, motorun beklediği arayüz aynıdır. Çizim, yürüme, rota, iç mekân ve kayıt motordan
// gelir; burada yalnız şehre özgü kurallar var: M2, teleferik, yürüyüş, yer adları, şehirde okunan bölümlerin dersleri.
const G33=(()=>{
 const S=SEHIR,B=Y40.B,yok=()=>false;
 const ADA={t:{ad:'Taşkışla',ek:'Taşkışla’ya',de:'Taşkışla’da',den:'Taşkışla’dan'},m:{ad:'Maçka',ek:'Maçka’ya',de:'Maçka’da',den:'Maçka’dan'},g:{ad:'Gümüşsuyu',ek:'Gümüşsuyu’na',de:'Gümüşsuyu’nda',den:'Gümüşsuyu’ndan'},a:{ad:'Ayazağa',ek:'Ayazağa’ya',de:'Ayazağa’da',den:'Ayazağa’dan'}};
 const spots={},yer=(k,x,y,ada,nm,short,b)=>{const q=freeNear(x,y,0)||{x,y};spots[k]={x:q.x,y:q.y,ada,nm,short:short||nm,b:b==null?-1:b}};
 [['t_dur','Taşkışla durağı · Taksim yönü','Durak'],['t_kapi','Taşkışla ana girişi','Ana giriş'],['t_avlu','Taşkışla avlusu','Avlu'],['t_park','Taşkışla Parkı','Park'],['m_dur','Maçka durağı','Durak'],['m_park','Maçka Demokrasi Parkı','Park'],['g_dur','Gümüşsuyu kapısı','Kapı'],['g_saha','Gümüşsuyu halı sahası','Halı saha']].forEach(([k,nm,sh])=>{const q=S.yer[k];yer(k,q[0],q[1],q[2],nm,sh)});
 [['tt','t','Teleferik · Taşkışla','Teleferik'],['kah','t','Taşkışla Kahvecisi','Kahveci'],['bil','t','İTÜ Bilim Merkezi','Bilim Merkezi'],['kul','t','Kulüp Odaları','Kulüp odaları'],['tas','t','Taşkışla · Mimarlık Fakültesi','Taşkışla'],['tm','m','Teleferik · Maçka','Teleferik'],['sil','m','Maçka Silahhanesi','Silahhane'],['isl','m','İşletme Fakültesi','İşletme'],['cal','m','Çalgı ve Ses Eğitimi','Konservatuvar'],['muz','m','Müzik Teknolojileri ve Müzikoloji','Müzikoloji'],['sos','m','Maçka Sosyal Tesisleri','Sosyal tesisler'],['gum','g','Gümüşsuyu Kışlası · Makina Fakültesi','Makina'],['gyu','g','Gümüşsuyu Karma Öğrenci Yurdu','Yurt'],['ger','g','Yüksek Gerilim Laboratuvarı','Gerilim lab.']].forEach(([k,a,nm,sh])=>{const d=bDoor(B[k]);yer(k,d.x,d.y,a,nm,sh,B[k])});
 const M2=metroCikis();
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),here=()=>!!(P&&P.y>=Y40.H0),nerde=()=>here()?Y40.ada(P.x,P.y).id:'a',alias=b=>Kampus128.alias?.[b]??b;
 const state=()=>LF.sehir68??={visits:{},done:{}};
 // Fakültesi şehirde olan bölümler (bolumler.js: G3FK sırası)
 const FK={'Mimarlık Fakültesi':'tas','Makina Fakültesi':'gum','Tekstil Teknolojileri ve Tasarımı Fakültesi':'gum','İşletme Fakültesi':'isl'};
 const major=p=>p&&FK[G3FK[p[1]]]||'',home=()=>GAMECFG?.bolum&&major(g3Prog())||'',homeB=()=>home()?B[home()]:-1;
 const enrolled=()=>!!home()&&here()&&P.inside>=0&&alias(P.inside)===alias(homeB());
 const venueOf=b=>b<0?'':Object.keys(B).find(k=>B[k]===b||B[k]===alias(b))||'';
 // ---------- yolculuk: dakika, saat aralığı, hava
 // Teleferik 08.00–19.00 arası çalışır; sert rüzgârda ve karda durur (gerçekte de öyle). Rüzgârlı gün kayıtlı günden hesaplanır.
 const ruzgar=()=>SEAS!=='yaz'&&hash(LF.day,68,7)<(SEAS==='kis'?.22:.12),telAcik=()=>!ruzgar()&&LF.weather!=='kar'&&CLOCK>=480&&CLOCK<1140;
 const telNeden=()=>ruzgar()?'Sert rüzgâr nedeniyle bugün sefer yok.':LF.weather==='kar'?'Kar nedeniyle sefer yok.':CLOCK<480?'İlk sefer 08.00’de.':CLOCK>=1140?'Son sefer 19.00’daydı.':'';
 const DK={a:{t:25,g:25,m:30},t:{a:25,g:8,m:18},g:{a:25,t:8,m:22},m:{a:30,t:18,g:22}};
 const DUR={t:'t_dur',m:'m_dur',g:'g_dur'};
 const brush=g=>(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const button=(txt,k,ok)=>'<button class="wb ybtn '+(ok?'ok':'')+'" data-yop="'+k+'">'+txt+'</button>';
 function menu(title,info,opts){mgOpen(title,'<p class="mgp">'+info+'</p><div class="cbtns">'+opts.map(([t],i)=>button(t,i,i===0)).join('')+'</div>');document.querySelectorAll('#mgbody [data-yop]').forEach(b=>b.onclick=()=>{mgClose();opts[+b.dataset.yop][1]()})}
 const dialog33=(t,x)=>menu(t,x,[['Tamam',()=>{}]]);
 function stop(){tapStop();JS.on=false;for(const k in K)K[k]=0}
 function respawn(){for(const n of NPC)npcTasi(n,false)}
 function teleport(x,y){stop();const f=freeNear(x,y,0)||{x,y};P.x=f.x;P.y=f.y;P.inside=-1;cam.x=P.x;cam.y=P.y;LFX=LFY=null;lastPlace='';placeT=0;ACT=null;const e=$$('eta');if(e)e.style.display='none';respawn()}
 const engel=()=>{if(RIDE||INTRO||PRL.on||LF.bike){toast('Önce yolculuğunu bitir ya da bisikletten in.');return true}if(ODA){toast('Şehir kampüslerine geçmek için önce çok oyunculu odadan çık.');return true}return $$('mg').style.display==='flex'};
 // hedef: a|t|m|g; araç: metro|tel|yuru; dk: süre
 function git(hedef,arac,dk,sonra){
  const end=CLOCK+dk,kacan=LF.sched.filter(l=>!l.att&&!l.miss&&CLOCK<=l.t+10&&end>l.t+10);
  if(end>=1410)return toast('Bu saatte yola çıkarsan gün yolda biter.');
  if(kacan.length&&!sonra)return menu('Yolculuk uyarısı','Varış '+fmtT(end)+'. '+kacan.map(l=>l.ders).join(', ')+' dersini kaçırabilirsin.',[['Geri dön',()=>{}],['Yine de git',()=>git(hedef,arac,dk,true)]]);
  const nr=nerde();stop();WP=null;CLOCK=Math.max(CLOCK,end);sfx('psst');
  const p=hedef==='a'?M2:spots[arac==='tel'?(hedef==='t'?'tt':'tm'):DUR[hedef]];teleport(p.x,p.y);checkQuests();clockNow();
  const s=state(),ilk=hedef!=='a'&&!s.visits['ada_'+hedef];if(ilk){s.visits['ada_'+hedef]=LF.day;LF.xp+=10;dlog('gun',ADA[hedef].ad+' kampüsünü ilk kez gördün')}
  saveGame();
  const c0=arac==='metro'?'M2 Metrosu':arac==='tel'?'TF1 Teleferik':'Yürüyüş';
  mgOpen(c0+' · '+ADA[hedef].ad,'<canvas class="ytrip" width="320" height="150"></canvas><div class="ytlbl"><span>'+ADA[nr].ad+'</span><span>'+ADA[hedef].ad+'</span></div><div class="cbtns">'+button((arac==='yuru'?'Vardın':'İn')+' · '+fmtT(CLOCK),'in',true)+'</div>',()=>{if(ilk)setTimeout(()=>tanit(hedef),250);else if(typeof sonra==='function')sonra()});
  document.querySelector('[data-yop=in]').onclick=mgClose;sehirSahne(document.querySelector('.ytrip'),arac,nr,hedef,mgClose)
 }
 const TANIT={t:'Taşkışla, 1846–1852 arasında tıp okulunun hastanesi olarak yapıldı, sonra kışla oldu. Bugün Mimarlık Fakültesi burada. Ortasındaki avluya binanın içinden geçilir. Parkın üst ucunda Maçka teleferiği var.',
  m:'Maçka’da iki tarihî bina yan yana: 1870’lerde silah deposu olarak yapılan Silahhane ve eskiden karakol olan İşletme Fakültesi. Arkalarında konservatuvarın binaları var, bazen pencereden ud sesi gelir.',
  g:'Gümüşsuyu Kışlası’nda bir zamanlar saray bandosu ders görürdü. Bugün Makina Fakültesi burada. Binanın içinde iki avlu, yanında yurt ve halı saha var.'};
 const tanit=k=>storySay('Rehber',TANIT[k],null);
 // Bir duraktan ya da istasyondan gidilebilecek yerler
 function travel(dest){
  if(engel())return;const n=nerde();
  if(n==='a'){const d=Math.hypot(P.x-M2.x,P.y-M2.y),yuru=d<14?0:Math.ceil(d/75);
   if(yuru)return menu('Şehir kampüsleri','M2 istasyonu Arı Kapı’nın önünde, buradan yaklaşık '+yuru+' dakika.',[['📍 Metroya rota çiz',()=>{WP={x:M2.x,y:M2.y,nm:'M2 · İTÜ–Ayazağa',bi:-1,auto:false};wpRoute();sfx('coin')}],['Taşkışla’ya git · '+(DK.a.t+yuru)+' dk',()=>git('t','metro',DK.a.t+yuru)],['Gümüşsuyu’na git · '+(DK.a.g+yuru)+' dk',()=>git('g','metro',DK.a.g+yuru)],['Maçka’ya git · '+(DK.a.m+yuru)+' dk',()=>git('m','metro',DK.a.m+yuru)]]);
   return menu('🚇 M2 · İTÜ–Ayazağa','Taksim’de inersen Taşkışla ve Gümüşsuyu, Osmanbey’de inersen Maçka yürüme mesafesinde.',[['Taşkışla · 25 dk',()=>git('t','metro',25)],['Gümüşsuyu · 25 dk',()=>git('g','metro',25)],['Maçka · 30 dk',()=>git('m','metro',30)]])}
  const o=[];if(n==='t')o.push(['🚶 Gümüşsuyu · 8 dk',()=>git('g','yuru',8)],['🚶 Maçka · 18 dk',()=>git('m','yuru',18)]);if(n==='g')o.push(['🚶 Taşkışla · 8 dk',()=>git('t','yuru',8)],['🚶 Maçka · 22 dk',()=>git('m','yuru',22)]);if(n==='m')o.push(['🚶 Taşkışla · 18 dk',()=>git('t','yuru',18)],['🚶 Gümüşsuyu · 22 dk',()=>git('g','yuru',22)]);
  o.unshift(['🚇 Ayazağa · '+DK[n].a+' dk',()=>git('a','metro',DK[n].a)]);
  menu('Nereye gidiyorsun?',ADA[n].den+' M2 ile Ayazağa’ya dönebilir ya da öbür kampüslere yürüyebilirsin.'+(n!=='g'?' Teleferik 08.00–19.00 arası '+(n==='t'?'Maçka':'Taşkışla')+' tarafına çalışır.':''),o)
 }
 function teleferik(){
  if(engel())return;const n=nerde(),h=n==='t'?'m':'t';if(!telAcik())return menu('🚡 TF1 Teleferik',telNeden()+'<br>'+ADA[h].ek+' yürüyerek 18 dakikada varırsın.',[['Yürü · 18 dk',()=>git(h,'yuru',18)],['Vazgeç',()=>{}]]);
  menu('🚡 TF1 · Taşkışla–Maçka','Demokrasi Parkı’nın üstünden '+ADA[h].ek+' 3,5 dakikada geçer. Kabin 6 kişilik.',[['Bin · 5 dk',()=>git(h,'tel',5)],['Vazgeç',()=>{}]])
 }
 function go(k){
  if(k==='home')k=home();const p=spots[k];if(!p)return;
  if(nerde()!==p.ada){if(!here())return travel();return toast(p.nm+' '+ADA[p.ada].de+'. Önce oraya geç.')}
  WP={x:p.x,y:p.y,bi:p.b,nm:p.short,auto:false};wpRoute();sfx('coin');G52.bildir('📍 '+p.short+' · '+Math.round(WP.L||0)+' m')
 }
 function places(){const n=nerde();menu(ADA[n].ad,'Bir yer seç, rotası haritada ve yolda görünsün.<br><small>© OpenStreetMap katkıda bulunanlar · ODbL</small>',Object.keys(spots).filter(k=>spots[k].ada===n).map(k=>[(k===home()?'★ ':'')+spots[k].short,()=>go(k)]))}
 // ---------- binalarda bir kerelik küçük sorular
 const SORU={tas:['Taşkışla','Bu bina 1846’da ne olarak yapılmaya başlandı?','Tıp okulunun hastanesi','Tren garı'],sil:['Silahhane','Bina İTÜ’ye geçmeden önce ne için kullanılıyordu?','Silah deposu','Postane'],isl:['Eski karakol','İşletme Fakültesi’nin binası eskiden neydi?','Karakol','Tiyatro'],
  gum:['Gümüşsuyu Kışlası','Osmanlı döneminde burada hangi topluluk ders görüyordu?','Saray bandosu','Denizciler'],cal:['Ses provası','Udu bağlamadan ayıran şey nedir?','Udun perdesi yoktur','Udun teli yoktur'],muz:['Kayıt odası','Bir oktav yukarıdaki sesin frekansı ne olur?','İki katına çıkar','Aynı kalır'],
  ger:['Yüksek gerilim','Gerilimin birimi hangisi?','Volt','Amper'],bil:['Bilim Merkezi','Prizmadan geçen beyaz ışığa ne olur?','Renklerine ayrılır','Söner']};
 function useRoom(k){
  const s=state();if(!s.visits[k]){s.visits[k]=LF.day;LF.xp+=5;sfx('coin');dlog('gun',spots[k]?.nm||k)}
  if(home()===k){
   const exam=termDay()===MID_DAY&&LF.midScore==null?630:!LF.termDone&&termDay()>=TERM_LEN?570:null,t=next126(),at=Math.min(t?.t??Infinity,exam??Infinity),o=[];
   if(Number.isFinite(at)&&at>CLOCK)o.push(['Bekle · '+fmtT(at),()=>{CLOCK=at;clockNow();saveGame()}]);o.push(['Derslerim',()=>openBook(2)]);
   return menu(spots[k].nm,(exam?'Sınav · '+fmtT(exam)+'<br>':'')+(t?fmtT(t.t)+' · '+t.ders:'Bugün başka dersin yok.'),o)}
  const q=SORU[k];if(!q)return;if(s.done[k])return toast('Buranın sorusunu bildin.');
  const o=[[q[2],()=>{state().done[k]=true;LF.xp+=12;saveGame();sfx('coin');toast('Doğru · +12 XP')}],[q[3],()=>toast('Tekrar dene.')]];menu(q[0],q[1],hash(LF.day,k.length,3)<.5?o:o.reverse())
 }
 // ---------- eylem düğmesi
 const NOT={t_avlu:'Avluda maket kartonu taşıyanlar, çimde eskiz çizenler var. Duvarların arkasında şehrin sesi kesiliyor.',t_park:'Ağaçların arasından teleferiğin halatı geçiyor. Kabin Maçka’ya doğru süzülüyor.',m_park:'Parkın aşağısı vadi. Karşı yamaçta Taşkışla’nın ağaçları görünüyor.',g_saha:'Halı sahada makinacılarla tekstilciler maç yapıyor. Skoru kimse tutmamış.'};
 // ---------- bina içindeki küçük işler (sehir_ic.js: acts k='s68')
 const JURI=['“Kesit güzel ama merdiven kimseyi yukarı çıkarmıyor.”','“Işığı nereden alıyorsun? Bana güneşi göster.”','“Maket konuşuyor, pafta susuyor.”','“Bu duvarı neden buraya koydun? Kendine sordun mu?”','“Ölçek yazmayan pafta duvardan iner.”','“Fikir burada, gerisi temizlik.”'];
 const vakit=dk=>{const l=(LF.sched||[]).find(l=>!l.att&&!l.miss&&l.t>=CLOCK-10&&l.t<CLOCK+dk);if(l){toast(l.ders+' dersin '+fmtT(l.t)+'’de. Önce ona git.');return false}return true};
 const gecir=(dk,en)=>{CLOCK+=dk;LF.energy=Math.max(0,LF.energy-en);clockNow();checkQuests();saveGame()};
 const ISLER={
  venus:()=>dialog33('Milo Venüsü','Bu heykelin aslı Paris’te, Louvre Müzesi’nde. Kolları bulunduğunda da yoktu. Mimar Paul Bonatz burada ders verirken heykelin eskizini çizmiş.<br>“Heykelin önünde buluşalım” diyen herkes burayı kastediyor.'),
  studyo:()=>{if(LF.today.eskiz68)return toast('Bugünkü eskizini çizdin. Yarın yeni sayfa.');if(LF.energy<8)return toast('Çizmek için çok yorgunsun.');if(!vakit(30))return;
   timingGame('✏️ Eskiz masası','Kalem yeşil alana gelince bas. 5 çizgi, 30 dakika.',5,2.1,h=>{LF.today.eskiz68=1;LF.xp+=4+h*3;gecir(30,6);sfx('quest');toast(h>=4?'✏️ Temiz bir kesit çizdin · +'+(4+h*3)+' XP':h>=2?'✏️ Fikir belli oldu · +'+(4+h*3)+' XP':'✏️ Sayfa buruşturuldu, ama el ısındı · +'+(4+h*3)+' XP');dlog('gun','Taşkışla’da eskiz çizdin')})},
  juri:()=>{if(LF.today.juri68)return toast('Bugünkü jüri bitti.');menu('📐 Açık jüri','Üçüncü sınıflar projelerini anlatıyor. Herkes arkadan izleyebilir.',[['İzle · 20 dk',()=>{if(!vakit(20))return;LF.today.juri68=1;LF.xp+=10;gecir(20,3);dialog33('📐 Açık jüri','Jüriden bir hoca paftaya yaklaşıyor: '+JURI[Math.floor(hash(LF.day,68,9)*JURI.length)]+'<br>Defterine not aldın · +10 XP')}],['Vazgeç',()=>{}]])},
  piyano:()=>{const c=AC,ses=LF.sfx!==false&&c&&c.state==='running',G=[261.6,293.7,329.6,392,440,523.3,587.3,659.3];if(ses){let q=3,t=c.currentTime+.05;for(let i=0;i<14;i++){q=Math.max(0,Math.min(7,q+Math.round(hash(LF.day*3+i,CLOCK|0,68)*4-2)));const dk=i%4===3?.5:.25;for(const [k,v] of [[1,.16],[2,.05],[3,.02]]){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=G[i===13?0:q]*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+dk*3.2);o.connect(g);g.connect(SG||c.destination);o.start(t);o.stop(t+dk*3.4)}t+=dk}}
   if(LF.today.piyano68)return toast('🎹 Bir parça daha çaldın.');LF.today.piyano68=1;LF.xp+=6;saveGame();toast('🎹 Aklına gelen bir ezgiyi çaldın · +6 XP')},
  kayit:()=>{if(LF.today.kayit68)return toast('Bugünkü kaydın bitti.');if(!vakit(20))return;timingGame('🎙️ Kayıt stüdyosu','Metronom yeşil alandayken gir. 4 vuruş.',4,2.3,h=>{LF.today.kayit68=1;LF.xp+=3+h*3;gecir(20,4);toast(h>=3?'🎙️ Tek seferde aldılar · +'+(3+h*3)+' XP':'🎙️ Üçüncü denemede oldu · +'+(3+h*3)+' XP')})},
  deney:()=>{const D=['Prizma beyaz ışığı renklerine ayırır. En çok mor kırılır, en az kırmızı.','Newton beşiğinde bir bilye vurunca öbür uçtan bir bilye kalkar: momentum korunur.','Plazma küresine dokununca akım parmağına yönelir, çünkü vücudun iletkendir.','Diyapazonun titreşimi suya değince dalgaya dönüşür: ses, titreşimdir.','Boş bir borunun ucuna vurursan boyu kısaldıkça sesi incelir.'],i=(LF.today.deney68||0);if(i<3){LF.today.deney68=i+1;LF.xp+=4;saveGame()}dialog33('🔬 Bilim Merkezi',D[(LF.day+i)%D.length]+(i<3?'<br>+4 XP':''))},
  gerilim:()=>{sfx('quest');const ilk=!LF.today.volt68;if(ilk){LF.today.volt68=1;LF.xp+=8;saveGame()}dialog33('⚡ Yüksek Gerilim Salonu','Kondansatörler tek tek doluyor, sonra hepsi birden boşalıyor. Camın arkasından bile saç diplerin karıncalanıyor.'+(ilk?'<br>+8 XP':''))},
  atolye:()=>{if(LF.today.maket68)return toast('Bugün maketini kestin.');menu('Lazer kesici','Karton maket için 20₺ ve 25 dakika gerekiyor.',[['Maketi kes · 20₺',()=>{if(LF.money<20)return toast('Bakiyen yetmiyor.');if(!vakit(25))return;LF.money-=20;LF.today.maket68=1;LF.xp+=14;gecir(25,5);sfx('coin');toast('Maketin parçaları hazır · +14 XP')}],['Vazgeç',()=>{}]])}};
 const icIs=()=>{const I=INT[P.inside];let e=null,d=1.9;for(const q of I&&I.acts||[])if(q.k==='s68'&&ISLER[q.n]){const u=dist(q,P);if(u<d){d=u;e=q}}return e&&{t:e.t,f:ISLER[e.n]}};
 const act0=computeAct;
 computeAct=function(){
  if(RIDE||INTRO)return act0();
  if(!here()){if(P.inside<0&&dist(P,M2)<4.5)return {t:'🚇 M2 · Şehir kampüsleri',f:()=>travel()};return act0()}
  if(P.inside>=0){const iş=icIs();if(iş)return iş;const k=venueOf(P.inside),a=act0();if(a||!k)return a;if(k===home())return {t:'🗓️ Ders programı',f:()=>useRoom(k)};return SORU[k]&&!state().done[k]?{t:'💡 Etrafa bak',f:()=>useRoom(k)}:null}
  const n=nerde();
  for(const k of ['tt','tm'])if(spots[k].ada===n&&dist(P,spots[k])<4)return {t:'🚡 Teleferik · '+(n==='t'?'Maçka':'Taşkışla'),f:teleferik};
  if(dist(P,spots[DUR[n]])<5)return {t:'🚇 '+(n==='m'?'Osmanbey':'Taksim')+' · Yolculuk',f:()=>travel()};
  const a=act0();if(a)return a;
  for(const k in NOT)if(spots[k].ada===n&&dist(P,spots[k])<4.5)return {t:'👀 Etrafa bak',f:()=>dialog33(spots[k].nm,NOT[k])};
  return null
 };
 // yön oku öbür bölgedeki bir yeri gösteremez: önce metroyu gösterir
 const ok0=drawGuideArrow;drawGuideArrow=function(p,ad){if((P.y>=Y40.H0)===(p.y>=Y40.H0)&&(!here()||Y40.ada(p.x,p.y).id===nerde()))return ok0(p,ad);const q=here()?spots[DUR[nerde()]]:M2,d=dist(P,q);if(d>5)ok0(q,'Metro · '+Math.round(d)+' m')};
 const place0=place;
 place=function(){const r=place0();if(!here())return r;return /^(Ayazağa Kampüsü|Kampüs içi yol|Koru|Spor sahası|Otopark|Park|Meydan)$/.test(r)||!r?ADA[nerde()].ad+' · '+(nerde()==='g'?'Beyoğlu':'Şişli'):r};
 // ---------- kalabalık: herkes oyuncunun bulunduğu kampüste doğar
 const WA={a:[],t:[],m:[],g:[]};for(const i of WALKC){const x=i%GW,y=(i/GW)|0;WA[y<Y40.H0?'a':Y40.ada(x,y).id].push(i)}
 const spawn0=spawnNPC;spawnNPC=function(far){const k0=WALKC;WALKC=WA[nerde()];try{return spawn0(far)}finally{WALKC=k0}};
 const SOZ={t:['Jüri yarın, maketin yarısı yok.','Avluda beş dakika, sonra stüdyoya.','Karton almaya Karaköy’e indim.','Koridorda yine paftalar asılmış.','Bu tavan yüksekliğinde yankı normal.','Çizim masasını kapan kazanır.','Teleferikle geldim, sıra yoktu.','Uykusuz üçüncü gece, ama çizim güzel oldu.','Taksim’den yürüdüm, yokuş bitirdi.','Kesiti yine ters asmışım.'],
  m:['Pencereden kanun sesi geliyor.','Sunum için takım elbise giydim, terledim.','Teleferik bugün çalışıyor mu?','Nişantaşı’ndan yürüdüm.','Konservatuvarın provasına girelim mi?','Vaka analizi grup işiymiş, grup yok.','Ud dersinden çıktım, parmaklarım acıyor.','Parkta oturup slaytları bitirelim.','Bu bina eskiden karakolmuş.','Kantinde yer var mı?'],
  g:['Torna atölyesinden çıktım, ellerim yağlı.','Halı saha akşam altıda bizim.','Avludan geçelim, daha kısa.','Termodinamik yine bildiğin gibi.','Yurttan derse üç dakikada geldim.','Kumaş numunelerini kim almış?','İnönü Caddesi yine kilit.','Stadyumda maç var, yol kapanır.','Pencereden Boğaz görünüyor.','Çizimi AutoCAD’e geçirdim, bitti.']};
 if(typeof g37Npc==='function'){const n0=g37Npc;g37Npc=function(n){if(here()){const L=SOZ[nerde()];return L[Math.floor(Math.random()*L.length)]}return n0(n)}}
 // ---------- büyük harita yalnız bulunduğun kampüsü gösterir
 function region(){if(!here())return{x0:0,y0:0,x1:GW,y1:Y40.H0};const a=Y40.ada(P.x,P.y);return{x0:a.x0-4,y0:a.y0-4,x1:a.x1+4,y1:a.y1+4}}
 const LEG=()=>$$('mleg'),leg0={h:null};
 const tm0=toggleMap;toggleMap=function(){tm0();if(mapOn){const L=LEG();if(L){if(leg0.h==null)leg0.h=L.innerHTML;L.innerHTML=here()?'Haritaya dokun: işaret koy · İşarete dokun: kaldır · İki parmak: yakınlaştır<br>Mor: rotan · Sarı: sıradaki ders<br>Harita © OpenStreetMap katkıda bulunanlar · ODbL':leg0.h}const r=region();MV.s=here()?Math.min(innerWidth/(r.x1-r.x0),innerHeight/(r.y1-r.y0))*1.5:Math.max(innerWidth/GW,innerHeight*.9/Y40.H0)*1.6;MV.x=P.x;MV.y=P.y;drawMap()}};
 $$('mapb').onclick=toggleMap;$$('mclose').onclick=toggleMap;
 const map0=drawMap;
 drawMap=function(){const r=region();
  // şehirde harita bölgenin dışına kaymaz; bölge ekrandan darsa ortalanır
  if(here()){const k=(u,v,q,en)=>v-u<=en?(u+v)/2:Math.max(u+en/2,Math.min(v-en/2,q));MV.x=k(r.x0,r.x1,MV.x,innerWidth/MV.s);MV.y=k(r.y0,r.y1,MV.y,innerHeight/MV.s)}
  else{MV.x=Math.max(r.x0,Math.min(r.x1,MV.x));MV.y=Math.max(r.y0,Math.min(r.y1,MV.y))}map0();
  const g=mc.getContext('2d'),s=MV.s*DPR,X0=(r.x0-MV.x)*s+VW/2,X1=(r.x1-MV.x)*s+VW/2,Y0=(r.y0-MV.y)*s+VH/2,Y1=(r.y1-MV.y)*s+VH/2;
  g.fillStyle='#1b2a1b';g.fillRect(0,0,VW,Math.max(0,Y0));g.fillRect(0,Y1,VW,Math.max(0,VH-Y1));g.fillRect(0,Y0,Math.max(0,X0),Y1-Y0);g.fillRect(X1,Y0,Math.max(0,VW-X1),Y1-Y0)};
 // ---------- avlular: dokunulan ya da içinde durulan avlunun yolu, onu çevreleyen binadan geçer
 const avlu=new Map(),bs0=bsFor;
 function avluHaritasi(a){
  if(avlu.has(a.id))return avlu.get(a.id);
  const w=a.x1-a.x0+1,h=a.y1-a.y0+1,L=new Int16Array(w*h).fill(-1),S=new Uint8Array(w*h),d=spots[DUR[a.id]],q=[];
  const acik=(x,y)=>{const i=x+y*GW;return BI[i]<0&&!BLK[i]&&T[i]};
  const yay=(sx,sy)=>{const k0=q.length=0,say={};q.push(sx+sy*GW);S[sx-a.x0+(sy-a.y0)*w]=1;for(let k=k0;k<q.length;k++){const x=q[k]%GW,y=(q[k]/GW)|0;for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+u,Y=y+v;if(X<a.x0||X>a.x1||Y<a.y0||Y>a.y1)continue;const j=X+Y*GW,s=X-a.x0+(Y-a.y0)*w;if(BI[j]>=0)say[BI[j]]=(say[BI[j]]||0)+1;if(!S[s]&&acik(X,Y)){S[s]=1;q.push(j)}}}return say};
  yay(Math.floor(d.x),Math.floor(d.y));
  for(let y=a.y0;y<=a.y1;y++)for(let x=a.x0;x<=a.x1;x++){if(S[x-a.x0+(y-a.y0)*w]||!acik(x,y))continue;const say=yay(x,y),b=Object.keys(say).sort((m,n)=>say[n]-say[m])[0];if(b!=null&&q.length>30)for(const i of q)L[i%GW-a.x0+(((i/GW)|0)-a.y0)*w]=+b}
  const r={L,w,a};avlu.set(a.id,r);return r
 }
 function avluBina(x,y){if(y<Y40.H0||x<0||x>=GW||y>=GH)return -1;const a=Y40.ada(x,y);if(x<a.x0||x>a.x1||y<a.y0||y>a.y1)return -1;const m=avluHaritasi(a);return m.L[Math.floor(x)-a.x0+(Math.floor(y)-a.y0)*m.w]}
 bsFor=function(tb){const r=bs0(tb);if(!here())return r;const s=new Set(r);
  for(const q of [P,typeof TP2!=='undefined'&&TP2.on&&TP2.goal,typeof WP!=='undefined'&&WP])if(q&&q.x!=null){const b=avluBina(q.x,q.y);if(b>=0)for(const c of Kampus128.chain(b))s.add(c)}
  for(const b of s)if(!INT[b])interior(b);return [...s]};
 // ---------- karakter ekranında ve hazırlıkta: bölümün hangi kampüste okunduğu yazar
 (function(){const sel=$$('cbolum');if(!sel||!sel.dataset.g3)return;sel.querySelectorAll('optgroup').forEach(og=>{const k=FK[og.label];if(k)og.label+=' · '+ADA[spots[k].ada].ad});
  const not=()=>{const n=$$('g3not'),p=PROG[+sel.value],k=major(p);if(n&&k&&!n.textContent.includes('Dersler'))n.textContent+=(progHz(p)?' · Hazırlık Ayazağa’da. Dersler ':' · Dersler ')+ADA[spots[k].ada].de+'.'};sel.addEventListener('change',not);not()})();
 const haber=()=>{const p=GAMECFG&&GAMECFG.prog!=null?PROG[GAMECFG.prog]:null,k=major(p);if(!k||GAMECFG.bolum||state().haber||!hzMod())return;state().haber=1;msgPush('YDYO',progTaban(p)+' bölümü '+ADA[spots[k].ada].de+'. Hazırlık yılın burada, Ayazağa’da geçecek. Hazırlığı bitirince derslerin orada başlayacak, istersen şimdiden M2 ile gidip gezebilirsin.')};
 // ---------- ders, rota ve gün dönüşü
 const css=document.createElement('style');css.textContent='#mgbody .ytrip{width:100%;image-rendering:pixelated;border:3px solid #273347;border-radius:6px;background:#273347}.ytlbl{display:flex;justify-content:space-between;font:700 13px Pixelify Sans,monospace;color:#5a3316;margin:4px 2px 0}.ytlbl span:first-child::before{content:"● ";color:#ff7a5a}.ytlbl span:last-child::after{content:" ●";color:#6ab0ff}#mgbody button.ybtn{padding:8px 5px;font:700 14px KDig,Pixelify Sans,monospace;min-height:38px;line-height:1.12}';document.head.append(css);
 const schedule=rollSched,load=lifeStart,morning=newDay,agenda=today126,click=book126.onclick,label0=campusLabel,route0=campusRoute,exam0=inExamRoom,class0=goClass;
 function tag(list){const h=home();if(!h)return list;list.forEach((l,i)=>{if(l.exam)return;l.y33=h;l.b=homeB();let ad='';try{const L=interior(homeB()).cls||[],tur=/Stüdyo|Proje|Tasarımı|Resim/.test(l.ders)?/Stüdyo|Teknik Resim/:/Programlama|CBS|Görselleştirme/.test(l.ders)?/Bilgisayar/:/Derslik|Salonu?$|Amfi/,U=L.filter(c=>tur.test(c.nm)),S=U.length?U:L;if(l.rk&&S.some(c=>c.nm===l.rk))ad=l.rk;else if(S.length)ad=l.rk=S[(LF.day*3+i)%S.length].nm}catch(e){}l.room=spots[h].short+(ad?' · '+ad:'')});return list}
 rollSched=function(){return tag(schedule())};
 campusLabel=function(){return home()?spots[home()].nm:label0()};
 inExamRoom=function(){return home()?enrolled():!here()&&exam0()};
 function toSchool(){$$('phone').style.display='none';const h=home();if(nerde()!==spots[h].ada)return travel();if(enrolled())return useRoom(h);go('home')}
 goClass=function(i){if(home())return nerde()===spots[home()].ada?class0(i):toSchool();if(here())return travel();return class0(i)};
 campusRoute=function(b,n){if(home()&&n===campusLabel())return toSchool();if(b!=null&&b>=0&&(b>=Y40.first)!==here())return travel();return route0(b,n)};
 // Mor rota her karede yeniden istenir: hedef öbür bölgedeyse menü açılmaz, en yakın istasyona çizilir
 const guide0=guideRoute126;
 guideRoute126=function(){const h=home(),n=nerde();if(h?spots[h].ada===n:!here())return guide0();const st=here()?spots[DUR[n]]:M2;if(Math.hypot(P.x-st.x,P.y-st.y)<5)return;WP={x:st.x,y:st.y,nm:here()?(n==='m'?'Osmanbey':'Taksim')+' · M2':'M2 · İTÜ–Ayazağa',bi:-1,auto:true};wpRoute()};
 const pin0=nextClass;nextClass=function(){const r=pin0();if(!r)return r;return here()===(r.y>=Y40.H0)?r:null};
 const tip0=transitTip;transitTip=function(a,b,L){return here()||b.y>=Y40.H0?null:tip0(a,b,L)};
 lifeStart=function(save){const r=load(save);tag(LF.sched||[]);setTimeout(()=>{try{haber()}catch(e){}},9000);return r};
 newDay=function(first){const r=morning(first);if(!first){
   if(home()&&!ODA&&!LF.bike&&LF.lisans8?.passed.length!==8){const p=spots[DUR[spots[home()].ada]];teleport(p.x,p.y);msgPush('Kampüs','Bugün '+ADA[spots[home()].ada].de+'sın. Ajanda → Bugün → Yerler ile bölümüne yürüyebilirsin.')}
   else if(here())teleport(M2.x,M2.y);saveGame()}return r};
 today126=function(){const n=nerde(),h=here();
  return tile126(h?ADA[n].ad:'Şehir kampüsleri',btn126(h?'Yolculuk':'Metroyla git','s68git','go')+(h?btn126('Yerler','s68yer')+btn126('Günü bitir','s68gun'):'')+(home()?btn126('Fakültem','s68okul'):'')+'<small>'+(h?'Teleferik: '+(telAcik()?'çalışıyor':telNeden()):'Taşkışla · Maçka · Gümüşsuyu')+'</small>','kfull')+agenda()};
 function localClue(q){if(q?.name!=='Fakülte'||!home())return false;const d=spots[home()];return nerde()===d.ada&&(enrolled()||dist(P,d)<5)}
 book126.onclick=function(e){const el=e.target.closest('[data-do]'),k=el?.dataset.do;if(!k||el.disabled)return;
  if(k==='s68git'){closeBook();return travel()}if(k==='s68yer'){closeBook();return places()}if(k==='s68gun'){closeBook();return endDayAsk('home')}
  if(k==='s68okul'||(k==='wait'||k==='exam')&&home()&&!enrolled()){closeBook();return toSchool()}
  if(here()&&(/^(find:|g8route|g8site|g9:git|g10:go|g36:route|g4:go)/.test(k)||!home()&&k==='wait')){closeBook();return travel()}
  return click.call(this,e)};
 const host=g14Kur,join=g14Katil,cok=(fn,a)=>here()?toast('Çok oyunculu odaya katılmak için önce Ayazağa’ya dön.'):fn(...a);
 g14Kur=function(...a){return cok(host,a)};g14Katil=function(...a){return cok(join,a)};
 return {here,home,enrolled,localClue,inPark:yok,travel,teleport,togglePark:yok,discover:yok,useRoom,go,places,state,spots,secrets:[],venueOf,nerde,avluBina,teleferik,telAcik,ruzgar,git,ADA,M2,tanit}
})();
