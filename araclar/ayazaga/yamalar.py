"""Davutpaşa motorunu Ayazağa'ya çeviren yamalar. Çapalar oyna/index.html içindeki metinlerdir."""
import json, re


def manzara(K, js):
    """Ana menü ve ajanda manzaraları: oyunun kendi Ayazağa görüntüleri."""
    K.r(r'var MANZ=\{[^}]*\}', 'var MANZ=' + js, 1)
    K.d("['rektorluk_yildizi','Rektörlük · Yıldızlı Meydan']", "['rektorluk_yildizi','Gölet']")


def yapi(K, harita, ek):
    """Harita ve koordinata/bina numarasına bağlı Davutpaşa kodu (metin çevirisinden ÖNCE)."""
    d, b = K.d, K.blok
    # --- harita verisi
    K.r(r'\nvar D=\{"W":1806.*?\};\n', '\nvar D=' + harita + ';\n', 1)
    b("// G2: A101'in doğu kanadındaki", '// ===== G40 · Yıldız', "const ROUTE95B=D.bld.findIndex(b=>b.nm=='Gölet Pizza');\n")
    b('// ===== G40 · Yıldız ve koru', '// ===== G40 veri sonu =====',
      "var Y40={H0:D.H,B:{},first:D.bld.length,campus:null,park:null,at:()=>false,inPark:()=>false,inCampus:()=>false,tc:(x,y)=>[x,y],tp:(x,y)=>[x,y],seeds:[]};\n")
    b('// Doğu terasını güneydeki yürüyüş yoluna bağla.', "D.lines.forEach(function(l){if(l.t=='fence'", '')
    b('// Doğu kapıları kuzey-güney yönünde iki hücre genişliğinde.', '// ---------- iç mekân: odalar', '')
    # --- kampüs kapıları
    d("if(!/Ana Giriş Kapısı|^Fakülte B Kapısı$/.test(s[2]))return", "if(!/^(Arı Kapı|1773 Kapısı)$/.test(s[2]))return")
    d('w:p.w,h:p.h,zy:p.zemin_y}}}})}', 'w:p.w,h:p.h,zy:p.zemin_y}}}kapiLevha();for(var vk in PK)if(vk.indexOf("ring_gungoren_acik_mavi")==0){var vp=PK[vk];PK[vk.replace("ring_gungoren_acik_mavi","ring_vadi_yesil")]={img:yesilRing(vp.img,vp.x,vp.y,vp.w,vp.h),x:0,y:0,w:vp.w,h:vp.h,zy:vp.zy}}})}\n' + ek('kapi.js') + ek('ring_renk.js'))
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
    b('// G2 · Dış hat ve yol aynı doğruyu izler.', 'var IETT=[', "const giris41={hat:[],p:D.iett.in.p,stops:D.iett.in.stops};\n")
    b('// ===== kampüs girişi: 41AT düz yol =====', '\n})();\n', '', True)
    d("return b.kind=='iett'?'otobus_41at'", "return b.kind=='iett'?'ring_vadi_yesil'")
    d("BUS16[k]=Object.assign({img:im},BUS16M[k])}", "BUS16[k]=Object.assign({img:im},BUS16M[k]);if(k=='ring_gungoren_acik_mavi')BUS16.ring_vadi_yesil=Object.assign({},BUS16M[k],{img:yesilRing(im,0,0,im.naturalWidth,im.naturalHeight)})}")
    # --- yurt: harita noktası yerine ad
    b("// FSM Erkek Öğrenci Yurdu: OSM'de adı yok", 'var DORMS=(function()', '')
    # --- mekânlar
    d("A101B=bAt(560,600),BEVB=bName(/BÜYÜK EV/),YPCB=bAt(872,440)", "A101B=bName(/^A101$/),BEVB=bName(/^Çarşı$/),YPCB=bName(/^Koru Büfe$/)")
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
        "[[509.7,485.5,'hali',(x,y)=>y>549],[700.8,611.8,'tenis2',(x,y)=>x>728],[714.3,676.9,'basket',(x,y)=>x>743],[579.9,831.1,'tenis2',(x,y)=>y>870]].forEach(q=>{const A=findA(q[0],q[1])", 1)
    K.r(r"const SB=D\.bld\.findIndex\(\(b,i\)=>BA\[i\].*?\);\n", "const SB=bName(/^Merkez Spor Salonu$/);\n", 1)
    d("D.bld[SB].nm='YTÜ Kapalı Spor Salonu';", '')
    K.r(r"objAdd\(\{x:a\.x0\+3,y:a\.y1\+\.6,k:'deco',n:'x_t_spor'\}\);LBL\.push\(\{x:a\.sx/a\.n,y:a\.sy/a\.n,n:'YTÜ Kapalı Spor Salonu',short:'Spor Salonu',bi:SB,big:false\}\)",
        "objAdd({x:a.x0+3,y:a.y1+.6,k:'deco',n:'x_t_spor'})", 1)
    d('INN=findA(456,727)', "INN=D.area.find(a=>a.st)")
    b('let eR=null;for(let x=Math.round(c[0])', 'const segD=(x,y,t)=>',
      "// Ayazağa: tribün binaları iki uzun kenarda; piste kuzeyden (meydan) ve güneyden (yol) inilir\n  const sR=nearRoad(Math.round(c[0]+16),y1+16,24);const tg=[[768,800],sR].filter(Boolean);\n  ")
    d('east=q[0]>c[0]+25;', 'east=false;')
    d("n:'YTÜ Olimpiyat Stadı',short:'Olimpiyat Stadı'", "n:'İTÜ Stadyumu',short:'Stadyum'")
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
    b('// ===== G33 · Yıldız (Beşiktaş)', '// ===== G33 sonu =====', ek('g33.js'))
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
    d("G14_ON='kampuslu-dvtp-'", "G14_ON='kampuslu-ayzg-'")
    K.hepsi("'KMP1", "'KMPA1")
    K.hepsi('kampuslu.com.tr/oyna/', 'kampuslu.com.tr/ayazaga/')
    d("g17Gonder('/oyna','Açılış',false)", "g17Gonder('/ayazaga','Açılış',false)")
    # --- başlık, kilit, hakkında
    d('<div id="tsign">DAVUTPAŞA</div>', '<div id="tsign">AYA<span>Z</span>AĞA</div>')
    d('#tsign:before,#tsign:after{content', "#tsign{font-family:'Pixelify Sans',monospace;font-weight:700}#tsign span{font-family:KSoz,'Pixelify Sans',monospace;font-size:.84em}#tsign:before,#tsign:after{content")
    d('Seviye belirleme · kolaydan zora', 'Düzey belirleme · kolaydan zora')
    d('Ayazağa ↔ Yıldız · Beşiktaş', 'Ayazağa · Maslak')
    d('Ayazağa kapıları yeni yılla birlikte açılıyor.', 'Arı Kapı yeni yılla birlikte açılıyor.')
    d("TESTKOD='DAVUTPASA41'", "TESTKOD='AYAZAGA1773'")
    # --- ringler: Vadi Ringi ve Gölet Ringi okulun kendi servisi, ücretsiz
    d("if(b.kind=='iett'){if(LF.money<15)", "if(b.kind=='iett0'){if(LF.money<15)")
    d("if(dd<bd){bd=dd;best=b}});return best}\n// durakta bekleyen", "if(dd>=bd&&atStop(b)&&Math.hypot(b.r.ST[b.last].x-P.x,b.r.ST[b.last].y-P.y)<8.5)dd=Math.min(bd-.01,4.1);if(dd<bd){bd=dd;best=b}});return best}\n// durakta bekleyen")
    d("(b.kind=='iett'?\"'ye bin\"", "(b.kind=='iett'?\"'ne bin\"")
    d("'Güngören')});importantCW()", "'Gölet Ringi')});importantCW()")
    d("k=='Gölet Ringi'?'Güngören':'Ring'", "k=='Gölet Ringi'?'Gölet Ringi':'Ring'")
    d("(ln==='Vadi Ringi'?'\\'ye':'\\'e')", "(ln==='Vadi Ringi'?'\\'ne':'\\'e')")
    d('mavi: Ring · sarı: Vadi Ringi · açık mavi: Gölet Ringi', 'mavi: Ring · yeşil: Vadi Ringi · açık mavi: Gölet Ringi')
    # --- giriş sahnesi yok: rota ilk günde metro çıkışından başlar
    b("createFriends(){\n const first=IETT[0].ST.find(", ";", "createFriends(){\n const first=metroCikis()")
    # --- yer görselleri
    d("if(!/MED Çimleri/.test(p[2]))return;for(var r=0;r<20;r++)", "return;for(var r=0;r<20;r++)")
    d("if(/Kışlası$/.test(b.nm))DOORS[i]", "if(/^Rektörlük$/.test(b.nm))DOORS[i]")
    d("/Kışlası$/.test(nm)||S.kit=='taskisla'", "S.kit=='taskisla'")
    b("const ml=bDoor(bIdx(/Merkez Laboratuvar/))", "[bDoor(bIdx(/^Yemekhane$/))", """const cq=near(bDoor(bIdx(/^İTÜ Genç Ofis$/)),10,8);if(cq)addV(cq,'cont',{},vspr('v_cont',CONT),1,[[-3,0],[-2,0],[-1,0],[0,0],[1,0],[2,0],[3,0]]);
 const aq=near(bDoor(bIdx(/^Öğrenci Takımları Atölyeleri$/)),-9,8);if(aq)addV(aq,'atolye',{},vspr('v_atolye',ATOLYE),1,[[-3,0],[-2,0],[-1,0],[0,0],[1,0],[2,0],[3,0]]);
 """)
    b("(function(){const D2=[['Arı Kapı'", " D2.forEach((d,i)=>{const p=d[1]();", ek('bisiklet.js'))
    # --- karakterler, kediler, tur, gizli yerler, günlük görevler
    b("const CATS=[['Pamuk'", "const CLUBS=[['Robotik'", ek('kisiler.js'))
    b("const VISITS=[[", "function rollQuests(){", ek('gorev.js'))
    d("t:'Ringe ya da Vadi Ringi\\'ne bin',n:1,r:30", "t:'Ringe bin',n:1,r:30")
    d("t:'SDKM\\'nin önünde fotoğraf çek',rx:'SDKM'", "t:'MED Çimleri\\'nde fotoğraf çek',rx:'MED Çimleri'")
    b("const BOLB=[null,", "function rollSched(){", "const BOLB=[null,/Fen-Edebiyat Fak/,/Bilgisayar ve Bilişim/,/Elektrik-Elektronik/,/Uçak ve Uzay/,/^İnşaat Fakültesi/,/Bilgisayar ve Bilişim/,/Kimya-Metalurji Fak/,/Merkezi Derslikler/,/Maden Fak/,/Fen-Edebiyat Fak/,/Fen-Edebiyat Fak/,/Merkezi Derslikler/];\n")
    d("'Ringe ya da Vadi Ringi\\'ne bin'],['durak'", "'Ringe bin'],['durak'")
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
    d("Kampüse Vadi Ringi gidiyormuş. Durağa yürüyorsun. Yeni bir hayat başlıyor...", "Kampüse metro gidiyormuş. İstasyona yürüyorsun. Yeni bir hayat başlıyor...")
    d("Vadi Ringi mı? Şu taraftan çık, durak hemen karşıda. Ayazağa\\'ya gider.", "Ayazağa mı? M1 ile Yenikapı\\'ya in, oradan M2\\'ye geç. İTÜ–Ayazağa istasyonunda ineceksin, kapı tam karşında.")
    d("Vadi Ringi\\'ne bindin. Ayazağa Kampüsü durağı yaklaşıyor... Yeni bir hayat başlıyor.", "Metrodasın. “Sıradaki istasyon: İTÜ–Ayazağa.” Yeni bir hayat başlıyor.")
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
    d("['x_t_21co','Börekçi KAHVE','#1d1d1d','#f2c94c'],['x_t_hokka','HOKKA'", "['x_t_21co','BOREKCI','#1d1d1d','#f2c94c'],['x_t_hokka','1773 KAFE'")
    d("['x_t_buyukev','BUYUK EV'", "['x_t_buyukev','CARSI'")
    d("['x_t_yildiz','YILDIZ PARK CAFE'", "['x_t_yildiz','KORU BUFE'")
    d("if(/Yıldız Park/.test(nm))return'yildiz'", "if(/Koru Büfe/.test(nm))return'yildiz'")
    d("['Espresso',45,8],['Americano',55,8],['Latte',65,10],['Flat white',70,10],['Cold brew',70,9],['Kurabiye',35,8],['San Sebastian',85,14]", "['Çay',10,4],['Kıymalı börek',65,22],['Peynirli börek',60,20],['Su böreği',75,24],['Poğaça',25,10],['Ayran',15,6],['Türk kahvesi',35,6]")
    d("open:[8,20],it:[['Espresso',50,8],['Americano',60,8],['Latte',70,10],['Mocha',80,11],['Cookie',40,8],['Brownie',55,12]]", "open:[10,22],it:[['Margarita dilim',60,22],['Karışık dilim',75,26],['Sucuklu dilim',70,25],['Patates',45,16],['Ayran',15,6],['Limonata',40,6],['Latte',70,10]]")
    # --- kulüpler
    b("const KULUP=[\n", "const KLID={};", ek('kulupler.js'))
    d(",['Süleyman Demirel Kültür Merkezi hangi dönemde yapıldı?','Osmanlı','Bizans','Roma']", ",['İTÜ\\'nün kökeni sayılan Mühendishane-i Bahr-i Hümâyun hangi yıl kuruldu?','1773','1923','1453']")
    # --- hikâye ayrıntıları
    d("Kemerin altında boynunda eski bir makineyle bekliyor.", "SDKM’nin kapısında boynunda eski bir makineyle bekliyor.")
    d("İlk kez gelenler SDKM’yi mescitle karıştırıyor.", "İlk kez gelenler SDKM’yi Fen-Edebiyat’la karıştırıyor.")
    # --- YTÜ'ye özgü içerik: influencerlar, Overheard, rehber markası
    b("const G20_KISI=[", "const G20_IM={}", 'const G20_KISI=[];\n')
    b("try{ACH.push(['inf_selinay'", "\n", '')
    b("// ===== G44 · İTÜ Overheard", "// ===== G44 sonu =====", "// Overheard kartları YTÜ'ye ait; Ayazağa'da yok.\nconst G44={collect(){},valid:()=>false,timeOK:()=>false,get current(){return null},get data(){return null}};\n")
    K.s, n = re.subn(r"const ad='İTÜ Rehberi',logo='[^']*';", lambda m: ek('rehber.js'), K.s)
    assert n == 1
    K.hepsi('İTÜ Rehberi', 'Kampüs Rehberi')
    K.hepsi('Teknopark', 'Teknokent')
    d("${GAMECFG.bolum?'':'· A213'}", '')
    d('the Vadi Ringi to Esenler', 'the bus to Taksim')
    d('Then I took the Vadi Ringi.', 'Then I took the metro.')
    d("NM=['Tonozlu Koridor','Tarihi Salon','Sergi Salonu']", "NM=['Fuaye','Büyük Salon','Sergi Salonu']")
    # İstanbullular Esenler Otogarı'na uğramaz, doğrudan metroya biner
    d("ist?{sc:'otogar',etiket:'Sabah 06:40',hx:120,valiz:1,who:'',t:'Sabah erkenden evden çıktın. Metroyla Esenler\\'e geldin. Çantan sırtında, kalbin küt küt.'}", "ist?{sc:'oda',valiz:1,who:'',t:'Sabah erkenden evden çıktın, metroya bindin. Çantan sırtında, kalbin küt küt.'}")
    d(" {sc:'otogar',etiket:'Esenler, 06:10'", " ist?null:{sc:'otogar',etiket:'Esenler, 06:10'")
    d(" {sc:'otogar',hx:110,valiz:1,kim:[['gorevli',150,2]]", " ist?null:{sc:'otogar',hx:110,valiz:1,kim:[['gorevli',150,2]]")
    # --- arkadaşların bölümleri: Ayazağa'da okutulan programlar (sohbet metni: araclar/g57/senaryo)
    K.yumusak(('Gönüllülük · Biyomühendislik', 'Gönüllülük · Moleküler Biyoloji'),
              ('Voleybol · Rehberlik ve Psikolojik Danışmanlık', 'Voleybol · Uçak Mühendisliği'),
              ('Çizgi roman · İletişim ve Tasarımı', 'Çizgi roman · Harita Mühendisliği'),
              ('Kahve · İşletme', 'Kahve · Gıda Mühendisliği'),
              ('Şiir · Türk Dili ve Edebiyatı', 'Şiir · Jeoloji Mühendisliği'),
              ('Rehberlik okuyorum, bir de', 'Uçak mühendisliği okuyorum, bir de'),
              ('Ben İdil, İletişim ve Tasarımı’ndanım.', 'Ben İdil, harita mühendisliği okuyorum.'),
              ('Tasarım okuduğumu biliyorlar.', 'Mühendislik okuduğumu biliyorlar.'),
              ('Hoca tasarımıma “fazla karanlık” dedi.', 'Hoca çizdiğim haritaya “fazla karanlık” dedi.'),
              ('Türk Dili ve Edebiyatı okuyorum.', 'Jeoloji mühendisliği okuyorum.'),
              ('- SDKM’nin kemerleri >', '- SDKM’nin önü >'),
              ('Dün kemerleri çektim.', 'Dün SDKM’yi çektim.'),
              ('Kapağa kemerleri koydum.', 'Kapağa SDKM’yi koydum.'),
              ('to get to Esenler?', 'to get to Taksim?'))
    K.hepsi("İTÜ Store\\'ye", "İTÜ Store\\'a")
    # Eksik Kare sahneleri: kemerli kışla yerine SDKM cephesi
    b("  r(0,48,360,63,'#d68a65');", "  for(let j=0;j<120;j++)r(j*91%360", ek('sahne.js'))
    b("  r(0,36,108,16,'#ac845d');r(0,18,108,18,'#d9ab72');", "  for(const [x,y,w,h] of [[0,5,22,18]", """  r(0,36,108,16,'#ac845d');r(0,18,108,18,'#cbb08c');r(0,17,108,1,'#5f4c48');r(0,18,108,1,'#ffe1a1');
  for(let x=0;x<108;x+=12)r(x,26,1,10,'#b2977a');
  r(29,11,50,25,'#a98f74');r(27,10,54,2,'#5f4c48');r(32,16,44,18,'#4a3b40');
  for(let j=0;j<7;j++){r(33+6*j,17,5,6,j%2?'#7a98a0':'#9dbcbd');r(33+6*j,24,5,9,j===3?'#352a2e':'#f0b468')}
  r(46,13,16,2,'#ffe2a0');
""")
    d('Dalın ucunu kemerin üstüne getir.', 'Dalın ucunu çatının üstüne getir.')
    # Arı Kapı'nın yanındaki kapalı otoparkın adı durağın adını örtmesin
    d(" if(best)return best;var LST=", " var kap=best=='Kapalı Otopark'&&best;if(kap){best=null;bd=1e9}if(best)return best;var LST=")
    d(" if(best)return best;var t=T[x+y*GW];return t==4", " if(best||kap)return best||kap;var t=T[x+y*GW];return t==4")
    d("walk=stop&&freeNear(stop.x,stop.y-2,1);", "walk=stop&&metroCikis();")
    # Gölet Ringi kısa hat: iki araç, kısa mola
    d("concat([{r:GNG,kind:'gng',s:0,v:0,wait:0,last:-1,on:false,t:70}])", "concat([15,170].map(t=>({r:GNG,kind:'gng',s:0,v:0,wait:0,last:-1,on:false,t})))")
    d("b.kind=='gng'?150+Math.random()*120:", "b.kind=='gng'?25+Math.random()*30:")
    # --- sohbetler
    b("const BCH={stop:[", " sabah:['Sabah dersine", ek('ring_sohbet.js'))
    b("LINES.push('Börekçi\\'da" if "LINES.push('Börekçi\\'da" in K.s else "LINES.push('Börekçi\\'de", "// başlık tekrarını önle", '')
    K.s = K.s.replace('// ===== Yıldız Kampüsü Ayazağa', ek('sozler.js') + '\n// ===== Yıldız Kampüsü Ayazağa', 1)


def surum(K, S):
    K.r(r'var SURUM=\{.*?\};', 'var SURUM=' + json.dumps(S, ensure_ascii=False) + ';', 1)
