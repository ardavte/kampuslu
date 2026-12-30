"""Davutpaşa motorunu Ayazağa'ya çeviren yamalar. Çapalar oyna/index.html içindeki metinlerdir."""
import base64, json, os, re


def tayfa_logo():
    """Navigasyon ortağı İTÜ Tayfa'nın işareti. Logo değişecekse yalnız bu dosya değişir (kare, en az 64×64)."""
    return 'data:image/png;base64,' + base64.b64encode(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ortak', 'itu_tayfa.png'), 'rb').read()).decode()


def ortak_png(ad):
    return 'data:image/png;base64,' + base64.b64encode(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ortak', ad), 'rb').read()).decode()


def manzara(K, js):
    """Ana menü ve ajanda manzaraları: oyunun kendi Ayazağa görüntüleri."""
    K.r(r'var MANZ=\{[^}]*\}', 'var MANZ=' + js, 1)
    K.d("['rektorluk_yildizi','Rektörlük · Yıldızlı Meydan']", "['rektorluk_yildizi','Gölet']")


def yapi(K, harita, ek):
    """Harita ve koordinata/bina numarasına bağlı Davutpaşa kodu (metin çevirisinden ÖNCE)."""
    d, b = K.d, K.blok
    # --- harita verisi
    K.r(r'\nvar D=\{"W":1806.*?\};\n', '\nvar D=' + harita + ';\n', 1)
    b("// G2: A101'in doğu kanadındaki", '// ===== G40 · Yıldız', "const ROUTE95B=D.bld.findIndex(b=>b.nm=='Big Slice Pizza');\n")
    b('// ===== G40 · Yıldız ve koru', '// ===== G40 veri sonu =====',
      '/*SEHIR-VERI*/\n')  # Taşkışla, Maçka, Gümüşsuyu: icerik() içinde, metin çevirisinden sonra yazılır
    b('// Doğu terasını güneydeki yürüyüş yoluna bağla.', "D.lines.forEach(function(l){if(l.t=='fence'", '')
    b('// Doğu kapıları kuzey-güney yönünde iki hücre genişliğinde.', '// ---------- iç mekân: odalar', '')
    # --- kampüs kapıları
    b(" D.stops.forEach(function(s){if(!/Ana Giriş Kapısı|^Fakülte B Kapısı$/.test(s[2]))return", "\n", " kapiKur();")
    d("campusActors(L,tx0,tx1,ty0,ty1);NPC.forEach", "campusActors(L,tx0,tx1,ty0,ty1);kapiCiz(L,tx0,tx1,ty0,ty1);anitCiz(tx0,tx1,ty0,ty1);dogaCiz(L,tx0,tx1,ty0,ty1);ETK13.ciz(L,tx0,tx1,ty0,ty1);NPC.forEach")
    d("L.push({x:P.x,y:P.y+.05,k:'hero'})", "L.push({x:OTUR?OTUR.x:P.x,y:OTUR?OTUR.y+.05:P.y+.05,k:'hero'})")
    b("function gateList(){", "var GATES=null;", """function gateList(){var G=[];D.kapi.forEach(function(k){if(k.t=='yaya'){[-3,0,3].forEach(function(u){G.push({x:k.c[0]+u,y:k.c[1]+1,nm:k.nm})});return}var a=k.a*Math.PI/180,L=k.s.map(function(q){return q[0]});for(var u=Math.min.apply(0,L)-7.5;u<=Math.max.apply(0,L)+7.6;u+=3)G.push({x:k.c[0]-Math.sin(a)*u,y:k.c[1]+Math.cos(a)*u,nm:k.nm})});return G}
""")
    d('w:p.w,h:p.h,zy:p.zemin_y}}}})}', 'w:p.w,h:p.h,zy:p.zemin_y}}}for(var vk in PK)if(vk.indexOf("ring_gungoren_acik_mavi")==0){var vp=PK[vk];PK[vk.replace("ring_gungoren_acik_mavi","ring_vadi_yesil")]={img:yesilRing(vp.img,vp.x,vp.y,vp.w,vp.h),x:0,y:0,w:vp.w,h:vp.h,zy:vp.zy}}})}\n' + ek('kapi.js') + ek('ring_renk.js'))
    d("'kilit_parke_'+(hash(X>>5,Y>>5,57)<.5?'gri':'kirmizi')", "'kilit_parke_gri'")
    # --- YDYO: gerçek kat planı yok, genel iç mekân
    d("var YDB=D.bld.findIndex(function(b){return b.custom=='ydyo'});", "var YDB=D.bld.findIndex(function(b){return /^Yabancı Diller Yüksekokulu$/.test(b.nm||'')});")
    b('// kapılar: kuzeyde Giriş (saçak altı), güneyde Rampa', 'var YDN=YDN||null;', '')
    b('function ydyoPlan(o){', '// ===================== YOL ÇİZGİLERİ', 'function ydyoPlan(){return null}\n')
    d("function ydyoRooms(){if(!YROOMS){const I=interior(YDB);YROOMS=I.names.filter(n=>/^[DEN]2\\d\\d Derslik|^F0\\d Derslik/.test(n))}return YROOMS}",
      "function ydyoRooms(){if(!YROOMS){const I=interior(YDB),L=[...new Set((I.cls||[]).map(c=>c.nm))];if(!L.length)return['Derslik'];YROOMS=L}return YROOMS}")
    d("P.inside==YDB&&/Konferans/.test(lastPlace||'')", 'P.inside==YDB')
    d("!G33.here()&&P.inside===YDB&&/Konferans/.test(lastPlace||'')", 'P.inside===YDB', 2)
    # --- ikinci hat: dış yol uzantısı yok
    b('// G2 · Dış hat ve yol aynı doğruyu izler.', 'var IETT=[', "")
    d("var IETT=[mkRoute(giris41.p,giris41.stops,false),mkRoute(D.iett.out.p,D.iett.out.stops,false)];", "var IETT=(function(r){return[r,r]})(mkRoute(D.iett.in.p,D.iett.in.stops,true));")
    d("GNG=mkRoute(D.gng.p,D.gng.stops,false)", "GNG=mkRoute(D.gng.p,D.gng.stops,true)")
    d("var VEH=[0,.125,.25,.375,.5,.625,.75,.875].map(function(f){return{r:RING", "var VEH=Array.from({length:16},function(_,k){return k/16}).map(function(f){return{r:RING")
    d("concat(IETT.map(function(r,k){return{r:r,kind:'iett',s:0,v:0,wait:0,last:-1,on:k==0,t:k?35:0}}))", "concat([.02,.22,.42,.62,.82].map(function(f){return{r:IETT[0],kind:'iett',s:IETT[0].LEN*f,v:0,wait:0,last:-1,on:true}}))")
    d("concat([{r:GNG,kind:'gng',s:0,v:0,wait:0,last:-1,on:false,t:70}])", "concat([.05,.3,.55,.8].map(function(f){return{r:GNG,kind:'gng',s:GNG.LEN*f,v:0,wait:0,last:-1,on:true}}))")
    b('// ===== kampüs girişi: 41AT düz yol =====', '\n})();\n', '', True)
    d("return b.kind=='iett'?'otobus_41at'", "return b.kind=='iett'?'ring_vadi_yesil'")
    d("BUS16[k]=Object.assign({img:im},BUS16M[k])}", "BUS16[k]=Object.assign({img:im},BUS16M[k]);if(k=='ring_gungoren_acik_mavi')BUS16.ring_vadi_yesil=Object.assign({},BUS16M[k],{img:yesilRing(im,0,0,im.naturalWidth,im.naturalHeight)})}")
    # --- yurt: harita noktası yerine ad
    b("// FSM Erkek Öğrenci Yurdu: OSM'de adı yok", 'var DORMS=(function()', '')
    # --- mekânlar
    d("A101B=bAt(560,600),BEVB=bName(/BÜYÜK EV/),YPCB=bAt(872,440)", "A101B=bName(/^A101$/),BEVB=-1,YPCB=-1")
    d("KAYB=bName(/KAYINTI/)", "KAYB=bName(/^mekanSAL$/)")
    d("if(BEVB>=0&&BS[BEVB]){BS[BEVB].roof='cati_kiremit_kirmizi';BS[BEVB].kit='tugla'}", '')
    d("GULB=bName(/Gülbahar Hatun/),FSMB=bName(/Fatih Sultan Mehmet/)", 'GULB=-1,FSMB=-1')
    d('var CPL=[[262,128]', 'function inCplx(){return false}\nvar CPL=[[262,128]')
    b('function inCplx(x,y){const Q=CPL', '// kompleks duvarı: bitişik hücrelere', '')
    # --- yemekhane bölgesi: kapılar haritadan, iç düzen aynı
    b("// 18: ana giriş Ortabahçe'ye bakan doğu cephesinde", '// 16-17: Hokka ve Kayıntı', '')
    d("const a=BA[b],mx=Math.floor((a.x0+a.x1)/2);DOORS[b]=[{x:mx,y:a.y0,north:1}];", 'const a=BA[b];')
    b("[mx,mx+1].forEach(x=>{DOOR[GI(x,a.y0)]=1", "if(BS[b])BS[b].it='food';VEN[b]=", '')
    b("// 18: giriş önündeki taşlı alan ağaçlık", '[YEMB,HOKB,KAYB].forEach(b=>{if(b>=0&&INT[b])delete INT[b]})', '')
    # --- Store ve Route 95: ayrı binalar
    b('// ===== 21: Store + Route 95 Coffee: A101 doğu terası =====', '// ===== D: Spor bölgesi (22-25) =====', ek('dukkan.js'))
    d("let pos=b===A101B?[d.x+1,d.y-.3]:b===STB||b===ROUTE95B?[d.x+2.5,d.y-.35]:null;", 'let pos=null;')
    # --- spor sahaları ve stat
    K.r(r"\[\[440,571,'hali'.*?\]\]\.forEach\(q=>\{const A=findA\(q\[0\],q\[1\]\)",
        "[[514.7,621.5,'hali',(x,y)=>y>685],[705.8,747.8,'tenis2',(x,y)=>x>733],[719.3,812.9,'basket',(x,y)=>x>748],[584.9,967.1,'tenis2',(x,y)=>y>1006]].forEach(q=>{const A=findA(q[0],q[1])", 1)
    K.r(r"const SB=D\.bld\.findIndex\(\(b,i\)=>BA\[i\].*?\);\n", "const SB=bName(/^Merkez Spor Salonu$/);\n", 1)
    d("D.bld[SB].nm='YTÜ Kapalı Spor Salonu';", '')
    K.r(r"objAdd\(\{x:a\.x0\+3,y:a\.y1\+\.6,k:'deco',n:'x_t_spor'\}\);LBL\.push\(\{x:a\.sx/a\.n,y:a\.sy/a\.n,n:'YTÜ Kapalı Spor Salonu',short:'Spor Salonu',bi:SB,big:false\}\)",
        "objAdd({x:a.x0+3,y:a.y1+.6,k:'deco',n:'x_t_spor'})", 1)
    d('INN=findA(456,727)', "INN=D.area.find(a=>a.st)")
    b('let eR=null;for(let x=Math.round(c[0])', 'const segD=(x,y,t)=>',
      "// Ayazağa: tribün binaları iki uzun kenarda; piste kuzeyden (meydan) ve güneyden (yol) inilir\n  const sR=nearRoad(Math.round(c[0]+16),y1+16,24);const tg=[[773,936],sR].filter(Boolean);\n  ")
    d('east=q[0]>c[0]+25;', 'east=false;')
    d("n:'YTÜ Olimpiyat Stadı',short:'Olimpiyat Stadı'", "n:'İTÜ Stadyumu',short:'Stadyum'")
    # --- Teknopark girişimi yalnız Davutpaşa'da
    b('// ===== G30 BAŞLANGIÇ', '// ===== G30 BİTİŞ =====\n', '', True)
    # --- yalnız Davutpaşa'daki yapılar
    b('// ===== E-15: Büyük Ev: modern restoran', '// ===== F: İnşaat Fakültesi D/E/F', '')
    b('// Batıdaki iki avlunun kesintiye uğrayan yaya bağlantıları.', 'function flood(){', '')
    # --- Gölet Yurtları: kat planlı yurt içleri
    d("const blocks=[114,118,117,53,52,54],social=113,ids=[...blocks,social],home=blocks[3];",
      "const blocks=" + json.dumps(['Şevket Demirel', 'Saadet Öcalgiray', 'Gülsün Sağlamer', 'Turan Karakullukçu', 'Ata-2', 'İTÜ Mezunları', 'Mehmet Rüştü', 'İl Sosyal', 'Aksa Akrilik', 'Nuran Cıngıllıoğlu', 'Ayşe Birkan Erkek', 'Zeynep Birkan Erkek'], ensure_ascii=False) +
      ".map(n=>D.bld.findIndex(b=>(b.nm||'').startsWith(n))),social=bName(/^Gölet Etüt Binası$/),ids=[...blocks,social],home=blocks[0];")
    d("const letter=b=>'ABCDEF'[blocks.indexOf(b)],title=b=>b===social?'Sosyal Tesis':letter(b)+' Blok';",
      "const letter=b=>'ABCDEFGHIJKL'[blocks.indexOf(b)],adG=ids.map(b=>D.bld[b].nm),title=b=>b===social?'Etüt Binası':adG[ids.indexOf(b)].replace(/ (Erkek |Kız )?Öğrenci Yurdu$/,'');")
    d("const blockName=b=>'FSM · '+title(b);", "const blockName=b=>adG[ids.indexOf(b)];")
    d("{l.b=home;l.nm='Fatih Sultan Mehmet Erkek Öğrenci Yurdu · D Blok'}", '{l.b=home;l.nm=adG[0]}')
    d("WH[b]=b===social?2:8;", "WH[b]=b===social?2:4;")
    d("const courts=[{x:192,y:233,name:'Futbol sahası',w:34,h:19},{x:174,y:248,name:'Basketbol sahası',w:23,h:13}];", 'const courts=[];')
    d("const pitch=(x,y)=>x>=152&&x<224&&y>=207&&y<269;", 'const pitch=()=>false;')
    d("if(x<224&&x+CH>152&&y<269&&y+CH>207)g.drawImage(field??=sports(),(152-x)*16,(207-y)*16)", '')
    d("['#23657a','#8d4340','#475d8a','#256655','#89573b','#6c527d','#285676'][ids.indexOf(b)]", "['#23657a','#8d4340','#475d8a','#256655','#89573b','#6c527d','#285676'][ids.indexOf(b)%7]")
    # --- arkadaş buluşma yerleri
    d("const q=bDoor(111);", "const q=bDoor(bName(/^Merkez Spor Salonu$/));")
    d("['Fotoğraf kulübü',bDoor(9)],['İnşaat',bDoor(57)]", "['Fotoğraf kulübü',bDoor(bName(/^Süleyman Demirel/))],['İnşaat',bDoor(bName(/^İnşaat Fakültesi$/))]")
    d("['Teknopark',bDoor(bIdx(/Teknopark/))||freeNear(1325,990,1)||campusPoint()]", "['Teknokent',bDoor(bName(/^ARI-3$/))||campusPoint()]")
    # --- Yıldız Kampüsü yok
    b('// ===== G33 · Yıldız (Beşiktaş)', '// ===== G33 sonu =====', '// ===== G68 · Şehir kampüsleri: Taşkışla, Maçka, Gümüşsuyu (Claude) =====\n/*SEHIR-G33*/\n')
    d("const G39_YILDIZ=['Makine Fakültesi','Mimarlık Fakültesi','Gemi İnşaatı ve Denizcilik Fakültesi'];", 'const G39_YILDIZ=[];')
    b('// İİBF binası: Google Haritalar', '// ===== G39 BİTİŞ =====', '')
    # --- stant sokakları: MED Çimleri
    b('function klAssign(){', 'function klStandImg(k){', ek('stant.js'))
    # --- ilk gün: M2 ile geliş
    b('function introRide(){', 'function introTick(){', ek('gelis.js'))


def icerik(K, ek):
    """İTÜ içeriği: metin çevirisinden SONRA. Çapalar çevrilmiş metindir."""
    d, b = K.d, K.blok
    # --- kayıtlar ve odalar iki oyunda karışmasın (aynı alan adı)
    K.s = re.sub(r"kampuslu_(?!test\b|sayac\b)", 'kampusluaz_', K.s)
    K.hepsi("'kampuslu-v'", "'kampusluaz-v'")
    d("G14_ON='kampuslu-dvtp-'", "G14_ON='kampuslu-ayzg2-'")
    K.hepsi("'KMP1", "'KMPA1")
    K.hepsi('kampuslu.com.tr/oyna/', 'kampuslu.com.tr/ayazaga/')
    d("g17Gonder('/oyna','Açılış',false)", "g17Gonder('/ayazaga','Açılış',false)")
    # --- başlık, kilit, hakkında
    d('<div id="tsign">DAVUTPAŞA</div>', '<div id="tsign">AYA<span>Z</span>AĞA</div>')
    d('#tsign:before,#tsign:after{content', "#tsign{font-family:'Pixelify Sans',monospace;font-weight:700}#tsign span{font-family:KSoz,'Pixelify Sans',monospace;font-size:.84em}#tsign:before,#tsign:after{content")
    d('Seviye belirleme · kolaydan zora', 'Düzey belirleme · kolaydan zora')
    d('Ayazağa ↔ Yıldız · Beşiktaş', 'Ayazağa · Maslak')
    # çıkış: 25 Ocak 2027 Pazartesi 20.00 (İTÜ'de bahar ders kaydından bir gün önce) = 17:00 UTC
    d('const LANSMAN=Date.UTC(2026,11,31,21,0,0)', 'const LANSMAN=Date.UTC(2027,0,25,17,0,0)')
    d('<p class="mgp">Ayazağa kapıları yeni yılla birlikte açılıyor.</p><p class="mgp"><b>1 Ocak · 00:00</b></p>', '<p class="mgp">Ayazağa, ders kaydından bir gün önce açılıyor.</p><p class="mgp"><b>25 Ocak Pazartesi · 20.00</b></p>')
    # açılış haftası 25–31 Ocak: havai fişek ve Kurucu rozeti kalır, yılbaşı ağaçları gelmez
    d('t>=Date.UTC(2027,0,1)&&t<Date.UTC(2027,0,8)', 't>=Date.UTC(2027,0,25)&&t<Date.UTC(2027,1,1)')
    d('t>=Date.UTC(2027,0,1,0)&&t<Date.UTC(2027,0,1,6)', 't>=Date.UTC(2027,0,25,20)&&t<Date.UTC(2027,0,26,6)')
    d('ilk haftasında katıl (1–7 Ocak 2027)', 'ilk haftasında katıl (25–31 Ocak 2027)')
    d('function g5Susle(){if(G5SUS||!g5Bayram())return;', 'function g5Susle(){return;')
    d('🎆 Mutlu yıllar! Kampüslü: Ayazağa yayında.', '🎆 Hoş geldin! Kampüslü: Ayazağa yayında.')
    d('const G18_ILK=Date.UTC(2027,0,1)', 'const G18_ILK=Date.UTC(2027,0,25)')
    d("TESTKOD='DAVUTPASA41'", "TESTKOD='AYAZAGA1773'")
    d("lsSet({cfg:GAMECFG,", "lsSet({hv:3,cfg:GAMECFG,")
    # --- ringler: üç hat da okulun kendi servisi, ücretsiz
    d("if(b.kind=='iett'){if(LF.money<15)", "if(b.kind=='iett0'){if(LF.money<15)")
    d("if(dd<bd){bd=dd;best=b}});return best}\n// durakta bekleyen", "if(dd>=bd&&atStop(b)&&Math.hypot(b.r.ST[b.last].x-P.x,b.r.ST[b.last].y-P.y)<8.5)dd=Math.min(bd-.01,4.1);if(dd<bd){bd=dd;best=b}});return best}\n// durakta bekleyen")
    d("(b.kind=='iett'?\"'ye bin\"", "(b.kind=='iett'?\"'ne bin\"")
    d("'Güngören')});importantCW();roadExtras();", "'Lojman Ringi')});importantCW();roadExtras();kapiGolge();")
    d("k=='Lojman Ringi'?'Güngören':'Ring'", "k=='Lojman Ringi'?'Lojman Ringi':'Ring'")
    d('mavi: Ring · sarı: Mühendishane Ringi · açık mavi: Lojman Ringi', 'mavi: Ring · yeşil: Mühendishane Ringi · açık mavi: Lojman Ringi')
    # --- giriş sahnesi yok: rota ilk günde metro çıkışından başlar
    b("createFriends(){\n const first=IETT[0].ST.find(", ";", "createFriends(){\n const first=metroCikis()")
    # --- yer görselleri
    d("if(!/MED Çimleri/.test(p[2]))return;for(var r=0;r<20;r++)", "return;for(var r=0;r<20;r++)")
    d("if(/Kışlası$/.test(b.nm))DOORS[i]", "if(/^Rektörlük$/.test(b.nm))DOORS[i]")
    d("/Kışlası$/.test(nm)||S.kit=='taskisla'", "S.kit=='taskisla'")
    b("const ml=bDoor(bIdx(/Merkez Laboratuvar/))", "[bDoor(bIdx(/^Yemekhane$/))", """const cq=near(bDoor(bIdx(/^FRP Kulübü/)),0,2);if(cq)addV(cq,'cont',{},null,1,[]);
 const aq=near(bDoor(bIdx(/^Halk Oyunları/)),-12,-2);if(aq)addV(aq,'atolye',{},vspr('v_atolye',ATOLYE),1,[[-3,0],[-2,0],[-1,0],[0,0],[1,0],[2,0],[3,0]]);
 """)
    b("(function(){const D2=[['Arı Kapı'", " D2.forEach((d,i)=>{const p=d[1]();", ek('bisiklet.js'))
    # --- karakterler, kediler, tur, gizli yerler, günlük görevler
    b("const CATS=[['Pamuk'", "const CLUBS=[['Robotik'", ek('kisiler.js'))
    b("const VISITS=[[", "function rollQuests(){", ek('gorev.js'))
    d("t:'Ringe ya da Mühendishane Ringi\\'ne bin',n:1,r:30", "t:'Ringe bin',n:1,r:30")
    d("t:'SDKM\\'nin önünde fotoğraf çek',rx:'SDKM'", "t:'MED Çimleri\\'nde fotoğraf çek',rx:'MED Çimleri'")
    b("const BOLB=[null,", "function rollSched(){", "const BOLB=[null,/Fen-Edebiyat Fak/,/Bilgisayar ve Bilişim/,/Elektrik-Elektronik/,/Uçak ve Uzay/,/^İnşaat Fakültesi/,/Bilgisayar ve Bilişim/,/Kimya-Metalurji Fak/,/Merkezi Derslik A/,/Maden Fak/,/Fen-Edebiyat Fak/,/Fen-Edebiyat Fak/,/Merkezi Derslik A/];\n")
    d("'Ringe ya da Mühendishane Ringi\\'ne bin'],['durak'", "'Ringe bin'],['durak'")
    d("['hamam','Tarih meraklısı','Tarihi Hamam\\'ın içine gir']", "['hamam','Gölet bekçisi','Gölet\\'in kıyısına in']")
    d("if(P.inside>=0&&/Tarihi Hamam/.test(D.bld[P.inside].nm))unlock('hamam');", "if(P.inside<0&&lastPlace=='Gölet')unlock('hamam');")
    b("const SECRETS=[[", "// ---------- fotoğraf modu ----------", ek('tur.js'))
    # --- bölümler ve fakülteler
    b("var FAKS=[", "var BOLUM_OLD=BOLUM.slice()", ek('fakulte.js'))
    b('const G3FK=[', 'let G3SORDU=false;', ek('bolumler.js'))
    b("if(nm=='Harita Mühendisliği')re=/Harita/;", "return{fak", '')
    b("const _biG3=bolInfo;", "\n", '')
    K.s, n = re.subn(r" \['Kuvvetin SI birimi nedir\?.*?\],\n", lambda m: " ['Uçağı havada tutan kuvvetin adı nedir?|Taşıma|Sürükleme|Sürtünme|Tork','Uçağın sağa sola yatma hareketine ne denir?|Yuvarlanma|Yunuslama|Sapma|Süzülme','Güç hangi birimle ölçülür?|Watt|Joule|Newton|Kelvin','Mach 1 neyin hızına eşittir?|Ses|Işık|Rüzgâr|Yörünge','Atmosferin yere en yakın katmanı?|Troposfer|Stratosfer|Mezosfer|Termosfer'],\n", K.s)
    assert n == 1
    K.s, n = re.subn(r" \['Bir yapının yatay kesitine ne denir\?.*?\],\n", lambda m: " ['İkili aramanın karmaşıklığı nedir?|O(log n)|O(n)|O(n²)|O(1)','LIFO hangi yapıyı tanımlar?|Yığın|Kuyruk|Ağaç|Çizge','HTTP 404 ne anlatır?|Sayfa bulunamadı|Sunucu hatası|Yönlendirme|Başarılı','Bir bayt kaç bittir?|8|4|16|32','Parolalar nasıl saklanmalı?|Tuzlanmış özetle|Düz metinle|Base64 ile|E-postayla'],\n", K.s)
    assert n == 1
    K.s, n = re.subn(r" \['Genel fiyat düzeyinde sürekli artış\?.*?\],\n", lambda m: " ['Magmadan oluşan kayaç türü?|Magmatik|Tortul|Metamorfik|Fosil','Depremin büyüklüğü hangi ölçekle verilir?|Moment magnitüdü|Mohs|Beaufort|pH','Mohs ölçeğinde en sert mineral?|Elmas|Kuvars|Talk|Kalsit','Cevheri değersiz mineralden ayırma işi?|Zenginleştirme|Sondaj|Tahkimat|Nakliye','Petrolün biriktiği gözenekli kaya?|Rezervuar|Örtü|Bazalt|Granit'],\n", K.s)
    assert n == 1
    # --- hazırlık: İTÜ'deki adlarıyla
    K.s = re.sub(r'\bSBS\b(?=[^a-zA-Z0-9_:])', 'DBS', K.s)
    K.hepsi('seviye belirleme sınavı', 'düzey belirleme sınavı')
    for eski in ('A213 Konferans Salonu', 'YDYO Konferans Salonu (A213)', 'YDYO Konferans Salonu'):
        K.s = K.s.replace(eski, 'YDYO')
    K.s = K.s.replace("11:00, Konferans Salonu.", '11:00, YDYO.').replace("10:00\\'da Konferans Salonu\\'nda", "10:00\\'da YDYO\\'da").replace("aynı salonda (YDYO)", 'YDYO’da').replace('YDYO’nda', 'YDYO’da')
    K.s = K.s.replace("' · 11:00 · A213<br>", "' · 11:00 · YDYO<br>").replace("' · 10:00 · A213<br>", "' · 10:00 · YDYO<br>")
    K.s = K.s.replace('(seviye belirleme)', '(düzey belirleme)')
    # --- sıralama tabandan kötü çıkmasın (İTÜ tabanları yüksek)
    d("const s=Math.max(1,Math.round(p[4]+(Math.random()*2-1)*1500));", "const s=Math.max(1,Math.round(p[4]*(.8+Math.random()*.195)));")
    # --- portredeki göğüs yazısı: İTÜ
    d("const H={Y:['1.1','1.1','.1.','.1.','.1.']", "const H={Y:['.1.','...','.1.','.1.','.1.']")
    # --- prolog: M2 ile geliş, İTÜ yurtları
    K.hepsi("prlTxt(g,'Yıldız Teknik'", "prlTxt(g,'İstanbul Teknik'")
    d("pt(g,'Yıldız Teknik'", "pt(g,'İstanbul Teknik'")
    d("/Yıldız Teknik/.test(s)", "/İstanbul Teknik/.test(s)")
    d("Kampüse Mühendishane Ringi gidiyormuş. Durağa yürüyorsun. Yeni bir hayat başlıyor...", "Kampüse metro gidiyormuş. İstasyona yürüyorsun. Yeni bir hayat başlıyor...")
    d("Mühendishane Ringi mı? Şu taraftan çık, durak hemen karşıda. Ayazağa\\'ya gider.", "Ayazağa mı? M1 ile Yenikapı\\'ya in, oradan M2\\'ye geç. İTÜ–Ayazağa istasyonunda ineceksin, kapı tam karşında.")
    d("Mühendishane Ringi\\'ne bindin. Ayazağa Kampüsü durağı yaklaşıyor... Yeni bir hayat başlıyor.", "Metrodasın. “Sıradaki istasyon: İTÜ–Ayazağa.” Yeni bir hayat başlıyor.")
    d("/Fatih Sultan|Gülbahar/i.test(d.nm));const ist", "/^(Şevket Demirel|Ferhunde Birkan)/.test(d.nm));const ist")
    d("c=='e'?/Fatih Sultan/i.test(d.nm):/Gülbahar/i.test(d.nm)", "c=='e'?/^Şevket Demirel/.test(d.nm):/^Ferhunde Birkan/.test(d.nm)")
    d("' (KYK, kampüs içi)'", "' (kampüs içi)'")
    b("L[yi]=c=='b'?{sc:'tel'", "const ei=L.findIndex(", """L[yi]=c=='b'?{sc:'tel',ekran:'ekran_tercih',icerik:ekranListe('İTÜ YURT BAŞVURUSU',['Cinsiyet bilgisi yok','Başvuru tamamlanamadı']),who:'İTÜ Yurtlar',t:'Yurt başvurusu cinsiyete göre yapılıyor; bilgi vermediğin için başvurun tamamlanmadı. Kalacak yeri kendin ayarlayacaksın.'}
  :{sc:'tel',ekran:'ekran_tercih',icerik:ekranListe('İTÜ YURT BAŞVURUSU',['Başvuru alındı','Kampüs içi yurtlar','Sonuç: Eylül başı']),who:'İTÜ Yurtlar',t:'Kampüsün içindeki yurtlar için başvurunu yaptın. Hangi yurda yerleşeceğin sonuçlarda belli olacak. Şimdi beklemek var.'};
 """)
    for e, y in (("KYK yurt sonuçları açıklandı',b2:'e-Devlet · Görmek için dokun'", "İTÜ yurt sonuçları açıklandı',b2:'Görmek için dokun'"),
                 ("birkaç gün önce KYK yurt sonuçları açıklandı.", "birkaç gün önce İTÜ yurt sonuçları açıklandı."),
                 ("o bildirim geldi: KYK yurt sonuçları!", "o bildirim geldi: İTÜ yurt sonuçları!"),
                 ("ekranListe('KYK YURT SONUCU'", "ekranListe('İTÜ YURT SONUCU'"), ("who:'KYK',t:'...',kyk:1", "who:'İTÜ Yurtlar',t:'...',kyk:1"),
                 ("KYK seni '", "Kampüste kalıyorsun: '"), ("' yurduna yerleştirdi. Yurt kartını turnikede okutacaksın.'", "' yurdu.'"),
                 ("' yurdunda kalacaksın. Yurt kartını turnikede okutacaksın.'", "' yurdunda kalacaksın.'"),
                 ("KYK başvurun olmadığı için yurt çıkmadı.", "Başvurun olmadığı için yurt çıkmadı."), ("Bu dönem KYK yurdu çıkmadı, yedek listedesin.", "Bu dönem kampüs içi yurt çıkmadı, yedek listedesin."),
                 (".replace('Gölet Yurtları','Gölet Yurtları'),'Ayazağa Kampüsü']", ",'Ayazağa Kampüsü']"),
                 ("Turnikeye yaklaşınca otomatik okutulur · Giriş saati 23:00", "Kapıda okutulur · Giriş saati 23:00")):
        d(e, y)
    # --- mekân adları ve menüler
    d(",STB=bName(/Store/)", ",STB=bName(/^1773 Satış Mekânı$/)")
    d("open:[8,20],it:[['Espresso',50,8],['Americano',60,8],['Latte',70,10],['Mocha',80,11],['Cookie',40,8],['Brownie',55,12]]", "open:[10,22],it:[['Margarita dilim',60,22],['Karışık dilim',75,26],['Sucuklu dilim',70,25],['Patates',45,16],['Ayran',15,6],['Limonata',40,6],['Latte',70,10]]")
    # yemekhanenin girişinde kafe yok: börekçi bahçedeki kendi yerinde
    d("lobi:'Giriş holü · Sarıyer Börekçisi'", "lobi:'Giriş holü'")
    d("o.wput('x_t_21co',r.x0+2,r.y0,24);o.put(r,'x_espresso',r.x0+2,r.y0,{act:{k:'menu',m:'c21'}});o.put(r,'kasa',r.x0+4,r.y0);o.put(r,'buzdolabi_camli',r.x0+6,r.y0);", "o.put(r,'otomat_icecek',r.x0+2,r.y0,{act:{k:'menu',m:'otomat'}});")
    d("[YEMB,1,'x_t_21co',HRS.c21],", '')
    d("YDZ[i]=(d.x-BA[YEMB].x0)>(BA[YEMB].x1-BA[YEMB].x0)-19?'c21':'yem'", "YDZ[i]='yem'")
    K.hepsi("z:'c21'", "z:'yem'")
    # ajandadaki alışveriş listesi bütün gerçek mekânları gösterir
    d("['1773 Satış Mekânı',STB,'store']];", "['1773 Satış Mekânı',STB,'store'],...MEKAN.map(q=>[q[1],q[7],q[0]])];")
    d("if(/^go[0-3]$/.test(arg)){", "if(/^go\\d+$/.test(arg)&&spots[+arg.slice(2)]){")
    # --- kulüpler
    # --- şehir kampüsleri (G68). Metin çevirisinden sonra: 'Taşkışla', 'Gümüşsuyu Kışlası' adları değişmesin
    d('/*SEHIR-VERI*/\n', ek('sehir_veri.js').replace('/*SEHIR*/', ek('../sehir.json').strip()))
    d("(G33.inPark()?'Yıldız Parkı · ★ '+Object.keys(G33.state().gems||{}).length+'/12':'Yıldız Kampüsü · Beşiktaş')", "G33.ADA[G33.nerde()].ad+' Kampüsü'")
    d('/*SEHIR-G33*/\n', ek('sehir_sahne.js') + ek('g33.js'))
    # Taşkışla'nın batı ana girişi ve doğu kapısı: haritadaki patikaların binaya değdiği yer
    d("const Kampus128 = (function(){\n", "for(const [b,x,y,s] of Y40.kapilar){const i=x+y*GW;if(BI[i]!==b)continue;DOOR[i]=1;if(!DOORS[b].some(d=>d.side===s&&d.x===x&&d.y===y-1))DOORS[b].push({x,y,side:s,passage:true})}\nconst Kampus128 = (function(){\n")
    d("const v=1000*Number(old)+", "const v=(Y40.ana.has(i)?5000:0)+1000*Number(old)+")
    # avlulu tarihî binaların koridoru sade: duvarda paftalar var, otomat ve afiş yığını yok
    d("const s=(ck++)%7;", "const s=VP&&VP.sade?(ck++%29===9?2:9):(ck++)%7;")
    d("for(i=0;i<GW*GH;i++){var t=T[i];BLK[i]=(t==0||t==9||t==13||t==14||EDGE[i]==1)?1:0}", "var HVZ=[];{const [HX,HY,HA,HB]=SEHIR.havuz;for(let y=Math.floor(HY-HB-2);y<=HY+HB+2;y++)for(let x=Math.floor(HX-HA-2);x<=HX+HA+2;x++){const X=x+.5-HX,Y=y+.5-HY,e=Math.hypot(X/HA,Y/HB),k=Math.hypot(X/(HA+.72),Y/(HB+.72));if(e<.93)T[x+y*GW]=9;else if(k<1.04){T[x+y*GW]=8;HVZ.push(x+y*GW)}}}\nfor(i=0;i<GW*GH;i++){var t=T[i];BLK[i]=(t==0||t==9||t==13||t==14||EDGE[i]==1)?1:0}HVZ.forEach(j=>BLK[j]=1);")
    # Taşkışla avlusundaki mermer havuz kendi çizimiyle (taskisla.js); göl suyu orada çizilmez
    d("if(SU66)SU66.ciz(cx,cy,s);", "if(SU66)SU66.ciz(cx,cy,s);if(typeof TAS68!=='undefined')TAS68.havuz(cx,cy,s);")
    d("const dolu=i=>T[i]===9||(ekf?ekf(i):false);", "const dolu=i=>T[i]===9&&!TAS68.bizim(i)||(ekf?ekf(i):false);")
    d("for(let i=0;i<GW*GH;i++)if(T[i]===9)VAR.add(", "for(let i=0;i<GW*GH;i++)if(T[i]===9&&!TAS68.bizim(i))VAR.add(")
    # şehir kampüslerinde bahçe ağaçları ve yol lambaları Ayazağa'dan daha sık
    d("if(ty>=Y40.H0)dens=tt==3?.2:tt==2?.11:dens;if(hh>dens)continue;if(near(tx,ty,tt==4?1:2,", "if(ty>=Y40.H0)dens=tt==3?.36:tt==2?.24:tt==1?.13:dens;if(hh>dens)continue;if(near(tx,ty,tt==4||ty>=Y40.H0&&hash(tx,ty,31)<.55?1:2,")
    d("if(adj&&hh<.045&&", "if(adj&&hh<(y>=Y40.H0?.12:.045)&&")
    d("if(b.nm&&/Yurd|Yurt/i.test(b.nm))L.push({b:i,nm:b.nm})", "if(b.nm&&i<Y40.first&&/Yurd|Yurt/i.test(b.nm))L.push({b:i,nm:b.nm})")
    b("const KULUP=[\n", "const KLID={};", ek('kulupler.js'))
    d(",['Süleyman Demirel Kültür Merkezi hangi dönemde yapıldı?','Osmanlı','Bizans','Roma']", ",['İTÜ\\'nün kökeni sayılan Mühendishane-i Bahr-i Hümâyun hangi yıl kuruldu?','1773','1923','1453']")
    # --- hikâye ayrıntıları
    d("Kemerin altında boynunda eski bir makineyle bekliyor.", "SDKM’nin kapısında boynunda eski bir makineyle bekliyor.")
    d("İlk kez gelenler SDKM’yi mescitle karıştırıyor.", "İlk kez gelenler SDKM’yi Fen-Edebiyat’la karıştırıyor.")
    # --- YTÜ'ye özgü içerik: influencerlar, Overheard, rehber markası
    b("const G20_KISI=[", "const G20_IM={}", 'const G20_KISI=[];\n')
    b("try{ACH.push(['inf_selinay'", "\n", '')
    b("// ===== G44 · İTÜ Overheard", "// ===== G44 sonu =====", "// Overheard kartları YTÜ'ye ait; Ayazağa'da yok.\nconst G44={collect(){},valid:()=>false,timeOK:()=>false,get current(){return null},get data(){return null}};\n")
    K.s, n = re.subn(r"const ad='İTÜ Rehberi',logo='[^']*';", lambda m: ek('rehber.js').replace('@LOGO@', tayfa_logo()), K.s)
    assert n == 1
    K.hepsi('İTÜ Rehberi', 'İTÜ Tayfa')
    K.hepsi('Teknopark', 'Teknokent')
    d("${GAMECFG.bolum?'':'· A213'}", '')
    d('the Mühendishane Ringi to Esenler', 'the bus to Taksim')
    d('Then I took the Mühendishane Ringi.', 'Then I took the metro.')
    d("NM=['Tonozlu Koridor','Tarihi Salon','Sergi Salonu']", "NM=['Fuaye','Büyük Salon','Sergi Salonu']")
    # İstanbullular Esenler Otogarı'na uğramaz, doğrudan metroya biner
    d("ist?{sc:'otogar',etiket:'Sabah 06:40',hx:120,valiz:1,who:'',t:'Sabah erkenden evden çıktın. Metroyla Esenler\\'e geldin. Çantan sırtında, kalbin küt küt.'}", "ist?{sc:'oda',valiz:1,who:'',t:'Sabah erkenden evden çıktın, metroya bindin. Çantan sırtında, kalbin küt küt.'}")
    d(" {sc:'otogar',etiket:'Esenler, 06:10'", " ist?null:{sc:'otogar',etiket:'Esenler, 06:10'")
    d(" {sc:'otogar',hx:110,valiz:1,kim:[['gorevli',150,2]]", " ist?null:{sc:'otogar',hx:110,valiz:1,kim:[['gorevli',150,2]]")
    K.yumusak(('to get to Esenler?', 'to get to Taksim?'))
    # Eksik Kare sahneleri: kemerli kışla yerine SDKM cephesi
    b("  r(0,48,360,63,'#d68a65');", "  for(let j=0;j<120;j++)r(j*91%360", ek('sahne.js'))
    b("  r(0,36,108,16,'#ac845d');r(0,18,108,18,'#d9ab72');", "  for(const [x,y,w,h] of [[0,5,22,18]", """  r(0,36,108,16,'#ac845d');r(0,18,108,18,'#cbb08c');r(0,17,108,1,'#5f4c48');r(0,18,108,1,'#ffe1a1');
  for(let x=0;x<108;x+=12)r(x,26,1,10,'#b2977a');
  r(29,11,50,25,'#a98f74');r(27,10,54,2,'#5f4c48');r(32,16,44,18,'#4a3b40');
  for(let j=0;j<7;j++){r(33+6*j,17,5,6,j%2?'#7a98a0':'#9dbcbd');r(33+6*j,24,5,9,j===3?'#352a2e':'#f0b468')}
  r(46,13,16,2,'#ffe2a0');
""")
    d('Dalın ucunu kemerin üstüne getir.', 'Dalın ucunu çatının üstüne getir.')
    d("(I.pfx||(P.inside===YDB?'YDYO':nm))+' · '+I.names[q]", "(I.pfx||(P.inside===YDB?'YDYO':nm))+(I.names[q]===nm?'':' · '+I.names[q])")
    # haritada adı olmayan binalar
    d(" if([11,12,15,18,58,59,105].includes(b))return 'Bağlantı holü '+b;\n", '')
    d(" return title+' '+(b+1)\n}", " return title=='Blok'?'Kampüs binası':title\n}")
    # derslik adları İTÜ'nün bina kodlarıyla başlar (sis.itu.edu.tr, Bina Kodları)
    d("const pf=mm?(mm[1]||mm[2]||mm[3]):", "const kd=BINAKOD.find(q=>q[0].test(nm)),pf=kd?kd[1]+' ':mm?(mm[1]||mm[2]||mm[3]):")
    # aynı adlı durak yolun iki yakasında da var: başarım ada göre sayılır
    d("if(Object.keys(LF.stopsSeen).length>=RING.ST.length)unlock('durak')", "if(RING.ST.every(s=>LF.stopsSeen[s.nm]))unlock('durak')")
    d("try{RING.ST.forEach(s=>L.push([s.x,s.y,/Kapısı/.test(s.nm)?'kapi':'durak']))}catch(e){}", "try{RING.ST.forEach(s=>L.push([s.x,s.y,'durak']));D.kapi.forEach(k=>L.push([k.c[0],k.c[1],'kapi']))}catch(e){}")
    # gerçek sesle konuşulan sohbette İTÜ'ye uyarlanan söz mırıldanmaz, sessiz geçer
    d("sesHazirla(i,Y.k);ilerle()", "sesHazirla(i,Y.k);if(voiceOn()&&Y.k.some(s=>!s.sec&&!s.n&&SESLER.has(sesIzi(i,doldur(s.t)))))Y.kayitli=1;ilerle()")
    # stant haftasının giriş takı ve bilgi masası: durak yolundan MED Çimleri'ne girilen yerde
    d("const kx=747.5,ky=605;", "const kx=791,ky=698;")
    K.yumusak(('Satranç standında bulmaca var, çözemedim.', 'FRP standında zar attım, yirmi geldi!'), ('Müzik kulübü standında canlı çalıyorlar.', 'Jazz ve Blues standında canlı çalıyorlar.'),
              ('Çevre kulübü standında atık ayırma oyunu var.', 'Sıfır Atık standında atık ayırma oyunu var.'), ('İHA kulübü standında drone uçuruyorlarmış!', 'SAVTEK standında drone uçuruyorlarmış!'))
    b("const CLUBS=[['Robotik'", "function mkStand(", """const CLUBS=[['Robotik','#3a6fb3','Robotlarımız bu yıl yarışmada! Atölyeye bekleriz.'],['Arama Kurtarma','#4f8a4f','Hafta sonu tatbikat var, düğüm atmayı biliyor musun?'],['FRP','#2b2b2b','Zarlar hazır, bir karakter daha lazım.'],
 ['Jazz ve Blues','#c4577a','Prova akşam 6\\'da, gitarını getir.'],['Girişimcilik','#e2b84e','Fikrin mi var? Startup gecemize gel, bir oyun projesi bile olur!'],['Okçuluk','#7a4fa0','Yay bizden, hedef senden. Bir ok dene.']];
""")
    # park etmiş bisikletler: Ayazağa'daki fakülte, derslik ve yurt kapıları
    d("const R=[/İnşaat|Blok - /,/Yemekhane/,/Kütüphane/,/Fatih Sultan|Gülbahar/,/Elektrik|Kimya|Makine|Fen-Edebiyat/,/Yabancı Diller/];let n=0;", "const R=[/Fakültesi$/,/^Merkezi Derslik/,/^Yemekhane$/,/Kütüphane/,/Yabancı Diller/,/^(Şevket Demirel|Ferhunde Birkan|Vadi Yurtları|KYK)/];let n=0;")
    d("if(n>=22||!b.nm", "if(n>=60||!b.nm")
    # hikâye ve yardım metinlerindeki son Davutpaşa ayrıntıları
    K.yumusak(("Kırmızı konteynerlerde kulüp odaları var.", "Bu konteynerlerde kulüp odaları ve takım atölyeleri var."),
              ("değilse A ya da 1773 Kapısı\\'ndan çık.", "değilse kampüs kapılarından birinden çık."),
              ("'Ana kemeri ve giriş yönünü','Yalnızca çatı rengini','Kemerin fotoğrafını da ekledim.", "'Ana girişi ve yürüyüş yönünü','Yalnızca çatı rengini','Girişin fotoğrafını da ekledim."),
              ("Sarıyer Börekçisi açıldı mı acaba, kahvesiz ders olmaz.", "Sarıyer Börekçisi açıldı mı acaba, böreksiz ders olmaz."),
              ("Sarıyer Börekçisi\\'nde latte içeceğim, yemekhane sırası uzun.", "Sarıyer Börekçisi\\'nden börek alacağım, yemekhane sırası uzun."))
    # büyük haritada hatlar ve duraklar
    b(" LBL.forEach(function(L){if(!L.big&&MV.s<1.2)return;if(L.poi&&MV.s<1.2)return;", "\n", " hatlar59(g,T2);adlar59(g,T2);")
    d(" RING.ST.forEach(function(st){var q=T2(st.x,st.y);g.lineWidth=3*DPR;g.strokeStyle='#1d2c5a';g.strokeText('🚌 '+st.nm,q[0],q[1]-9*DPR);g.fillStyle='#f2c94c';g.fillText('🚌 '+st.nm,q[0],q[1]-9*DPR)});\n", "")
    b(" g.strokeStyle='rgba(230,180,20,.9)';g.lineWidth=3*DPR;g.setLineDash([3*DPR,4*DPR]);g.beginPath();IETT[0].R.forEach(", "\n", "", True)
    d("g.fillStyle=b.kind=='iett'?'#f2c230':b.kind=='gng'?'#3d8fd6':'#ffffff';", "g.fillStyle=b.kind=='iett'?'#4fb866':b.kind=='gng'?'#7cc0f5':'#ffffff';")
    d("k=='Mühendishane Ringi'?'#f2c230':", "k=='Mühendishane Ringi'?'#4fb866':")
    d("g.fillStyle=b.kind=='iett'?'#f2c230':b.kind=='gng'?'#3d8fd6':'#fff';", "g.fillStyle=b.kind=='iett'?'#4fb866':b.kind=='gng'?'#7cc0f5':'#fff';")
    d("Yeşil: BisiKampüs · Harita ©", "Yeşil nokta: BisiKampüs<br>Ring hatları: lacivert Vadi–Gölet · yeşil Mühendishane · açık mavi Lojman · Harita ©")
    # Kampüs Tahmini: herkesin bilebileceği yerler
    d("const ekle=(x,y,ad)=>{if(!ad||gor.has(ad)||", "const ekle=(x,y,ad)=>{if(!ad||/Konutları|^Bina \\d|Umumi Tuvalet|Türk Telekom|Okul|okulu|Lisesi|Güvenlik|Otopark|Tribünü/.test(ad)||gor.has(ad)||")
    d("const SAB=[/SDKM/,/^MED Çimleri$/,/Yemekhane/,/Kütüphane/,/Stad/,/1773 Kafeterya/,/Hafıza Yolu/]", "const SAB=[/Süleyman Demirel/,/^MED Çimleri$/,/^Yemekhane$/,/Kütüphane/,/^250\\. Yıl Meydanı$/,/^1773 Kafeterya$/,/^Hafıza Yolu$/,/^Arı Kapı$/,/^Gölet$/]")
    d("mekanSAL|Sosyal Tesis/i.test(name);", "mekanSAL|Sosyal Tesis/i.test(name)||P.inside>=0&&MEKAN.some(q=>q[7]===P.inside);")
    K.yumusak(("İpucu: YDYO\\'nun içi gerçek kat planından yapıldı.", "İpucu: Her durağın iki yakası var. Gideceğin yöne göre doğru kaldırımda bekle."))
    K.yumusak(("ringe ve Mühendishane Ringi'ne bin", "üç ring hattına bin"))
    # Arı Kapı'nın yanındaki kapalı otoparkın adı durağın adını örtmesin
    d(" if(best)return best;var LST=", " var kap=best=='Kapalı Otopark'&&best;if(kap){best=null;bd=1e9}if(best)return best;var LST=")
    d(" if(best)return best;var t=T[x+y*GW];return t==4", " if(best||kap)return best||kap;var t=T[x+y*GW];return t==4")
    d("walk=stop&&freeNear(stop.x,stop.y-2,1);", "walk=stop&&metroCikis();")
    d("r.ST.forEach((s,i)=>{const d=Math.hypot(s.x-g.x,s.y-g.y);if(d<bd){bd=d;k=i}});if(k<0)return;const st=r.ST[k];", "r.ST.forEach((s,i)=>{let u=((s.s-b.s)%r.LEN+r.LEN)%r.LEN;if(u>r.LEN-3)u=0;const d=Math.hypot(s.x-g.x,s.y-g.y)*1.25+u*.35;if(d<bd){bd=d;k=i}});if(k<0)return;const st=r.ST[k];")
    K.yumusak(("A ya da 1773 Kapısı\\'ndan çıkıp günü bitirebilirsin", "Bir kampüs kapısından çıkıp günü bitirebilirsin"))
    d("Kampüs dışındaki yurda Arı Kapı ya da 1773 Kapısı\\'ndan çıkıp gidiyorsun.", "Kampüs dışındaki yurda kampüs kapılarından birinden çıkıp gidiyorsun.")
    d("Akşam eve dönmek için Arı Kapı ya da 1773 Kapısı\\'ndan çıkman yeterli.", "Akşam eve dönmek için altı kampüs kapısından birinden çıkman yeterli.")
    d("big:/MED Çimleri|Hafıza Yolu/.test(p[2])", "big:/MED Çimleri|Hafıza Yolu|Kapı/.test(p[2])")
    # --- sohbetler
    b("const BCH={stop:[", " sabah:['Sabah dersine", ek('ring_sohbet.js'))
    K.r(r"LINES\.push\('Sarıyer Börekçisi[^\n]*\n", "", 1)
    K.s = K.s.replace('// ===== G68 · Şehir kampüsleri', ek('sozler.js') + ek('yeni_harita.js') + '\n// ===== G68 · Şehir kampüsleri', 1)
    # --- 1.3: araçlar birikince arkasında bekleyen olan araç, oyuncudan uzaktaki durağı pas geçer ya da çabuk kalkar; birleşmede kuyruk uzamaz
    d("function updBus(b,dt){", "function birikti(b,p){return !(RIDE&&RIDE.b===b)&&Math.hypot(p[0]-P.x,p[1]-P.y)>45&&VEH.some(function(o){return o.on&&o.on60===b})}\nfunction updBus(b,dt){")
    d("if(b.wait>0){b.wait-=dt;b.v=0;return}", "if(b.wait>0){b.wait-=birikti(b,p)?dt*4:dt;b.v=0;return}")
    d("if(nd<.6){b.wait=7;", "if(nd<.6&&birikti(b,p)){b.last=ns.k;return}\n if(nd<.6){b.wait=7;")
    # --- 1.3: anıtlar, Gölet, Keşif Defteri (ana betiğin en sonu)
    K.sonra('// ===== G57 sonu =====\n', ek('anit.js') + ek('doga.js') + ek('kesif.js') + ek('crn.js') + ek('roket.js') + ek('etkinlik.js') + ek('sehir_cizim.js') + ek('taskisla.js') + ek('sehir_ic.js') + ek('ari.js').replace('@ARI@', ortak_png('pusula_ari.png')))


def surum(K, S):
    K.r(r'var SURUM=\{.*?\};', 'var SURUM=' + json.dumps(S, ensure_ascii=False) + ';', 1)
