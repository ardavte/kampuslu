// ===== G68 · Yolculuk sahneleri: M2 vagonu, Maçka teleferiği, şehirde yürüyüş =====
function sehirSahne(c,arac,nereden,nereye,bitti){
 const W=320,H=150,g=c.getContext('2d'),R=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};g.imageSmoothingEnabled=false;
 const saat=CLOCK/60,evre=saat<6.5||saat>=20.5?'gece':saat<8?'sabah':saat>=18.3?'aksam':'gun',h2=(a,b)=>hash(a,b,68);
 const yaz=(t,x,y,k,s,al)=>{g.font='700 '+(s||9)+'px Pixelify Sans,monospace';g.textAlign=al||'center';g.fillStyle=k;g.fillText(t,Math.round(x),Math.round(y))};
 const GOK={gun:['#6fb7e6','#9fd3ef','#d3ecf4'],sabah:['#7fa8d8','#f0b9a0','#ffe2b8'],aksam:['#4a4a86','#c8688a','#f8b072'],gece:['#101a3a','#1b2852','#2b3a68']}[evre],gece=evre==='gece',top=arac==='tel'?7.2:arac==='metro'?7.6:5.2;
 const yolcu=(x,y,i,sal)=>{const ten=['#f1c9a5','#e0b48c','#c9966b','#a8774f'][i%4],sac=['#2b1d12','#5a3a22','#1a1a1a','#a0703a','#7a3a4a'][i%5],ust=['#b33a3a','#3a6fb3','#4f8a4f','#e2b84e','#7a4fa0','#d9d3c6'][i%6];y+=sal;R(x-7,y+13,15,24,'#241c2c');R(x-6,y+14,13,23,ust);R(x-6,y+14,3,23,'rgba(255,255,255,.18)');R(x-6,y,13,14,'#241c2c');R(x-5,y+1,11,12,ten);R(x-5,y,11,5,sac);R(x-6,y+2,2,i%2?10:5,sac);R(x+5,y+2,2,i%2?10:5,sac);R(x-3,y+7,2,2,'#2a1c22');R(x+2,y+7,2,2,'#2a1c22')};
 function metro(t){ // t: 0..1 yolculuk
  const DS={t:'TAKSİM',g:'TAKSİM',m:'OSMANBEY',a:'İTÜ–AYAZAĞA'},HAT=['İTÜ–Ayazağa','Sanayi Mh.','4. Levent','Levent','Gayrettepe','Şişli','Osmanbey','Taksim'];
  const ix={a:0,m:6,t:7,g:7},a=ix[nereden],b=ix[nereye],konum=a+(b-a)*Math.min(1,t/.86),hiz=t<.08?t/.08:t>.78?Math.max(0,(.88-t)/.1):1,peron=t>.82?Math.min(1,(t-.82)/.12):0;metro.x=(metro.x||0)+hiz*9;
  R(0,0,W,H,'#cfd4d8');R(0,0,W,20,'#eef1f2');R(0,18,W,2,'#aab2b8');
  // pencere bandı: tünel duvarı, akan ışıklar, sonunda istasyon
  R(0,28,W,60,'#10141c');for(let i=0;i<7;i++){const x=W-((metro.x*3+i*70)%(W+70));R(x,40,22*hiz+4,2,'#ffe9a8');R(x+4,42,14*hiz+2,1,'#8b7a48')}for(let i=0;i<9;i++){const x=W-((metro.x*2.2+i*48)%(W+48));R(x,30,2,56,'#1c222d');R(x,76,46,1,'#242b38')}
  if(peron){const x=W*(1-peron);R(x,28,W,60,'#d9cdb4');for(let i=0;i<12;i++)R(x+i*28,28,1,60,'#bfb296');R(x,72,W,16,'#8d8f94');R(x,72,W,2,'#f2c94c');R(x,40,W,16,'#0f4f8f');yaz(DS[nereye],x+W/2,52,'#fff',11);for(let i=0;i<5;i++)yolcu(x+30+i*62,52,i+3,0)}
  for(let i=0;i<5;i++){R(i*80-6,26,12,64,'#e4e8ea');R(i*80-6,26,2,64,'#fff');R(i*80+4,26,2,64,'#a3abb1')}R(0,24,W,4,'#b9c1c6');R(0,88,W,4,'#b9c1c6');
  // hat şeridi
  R(20,5,W-40,11,'#1a6b3a');HAT.forEach((s,i)=>{const x=34+i*36,ge=(i-a)*(b>a?1:-1)>=0&&(konum-i)*(b>a?1:-1)>=-.05;R(x-2,9,5,5,ge?'#ffe27a':'#0c3d21');if(i<7)R(x+3,11,31,1,'#7fd0a0')});const kx=34+konum*36;R(kx-3,7,7,1,'#fff');R(kx-1,6,3,1,'#fff');
  // koltuklar, tutamaklar, yolcular
  R(0,92,W,58,'#9aa3aa');R(0,132,W,18,'#6d757c');for(let i=0;i<8;i++){const x=i*41+4;R(x,96,36,20,'#2b3a5c');R(x+1,97,34,18,'#3c5488');R(x+1,97,34,3,'#5a76b0');R(x,116,36,8,'#2b3a5c')}
  const sal=Math.sin(metro.x*.12)*1.2*hiz;for(const i of[0,1,3,4,6])yolcu(22+i*41,80,i+nereye.charCodeAt(0),Math.round(sal*(i%2?.6:1)));
  for(let i=0;i<9;i++){const x=18+i*36+sal*1.6;R(18+i*36,20,1,3,'#6d757c');R(x,23,1,9,'#e9e4d4');R(x-3,32,7,6,'#f1c232');R(x-1,34,3,3,'#cfd4d8')}R(0,20,W,2,'#8d979e');for(const x of[80,240]){R(x-1,20,4,130,'#d9dee1');R(x-1,20,1,130,'#fff')}
  if(peron<1){R(96,60,128,14,'rgba(12,18,32,.72)');yaz(t<.8?'Sıradaki: '+HAT[Math.max(0,Math.min(7,b>a?Math.floor(konum)+1:Math.ceil(konum)-1))]:'Sayın yolcularımız: '+DS[nereye],160,70,'#ffe9a8',8)}}
 function gokyuzu(t){R(0,0,W,40,GOK[0]);R(0,40,W,26,GOK[1]);R(0,66,W,30,GOK[2]);for(let i=0;i<34;i++){const y=34+(i%4)*2+(i>16?26:0);R(h2(i,1)*W,y,18+h2(i,2)*30,2,i>16?GOK[2]:GOK[1])}
  if(gece){for(let i=0;i<26;i++)R(h2(i,3)*W,h2(i,4)*50,1,1,i%3?'#cfd8f4':'#fff');R(262,14,12,12,'#f4efd6');R(259,12,10,10,GOK[0])}else R(evre==='gun'?250:52,evre==='gun'?12:50,14,14,evre==='gun'?'#fff3c4':'#ffe08a');
  for(let i=0;i<4;i++){const x=(i*96+t*20)%(W+80)-60,y=12+i*9;R(x,y+4,46,5,gece?'#34426e':'#f7fbfb');R(x+8,y,22,5,gece?'#3e4d7c':'#fff')}}
 function teleferik(t){gokyuzu(t);const kay=(nereye==='m'?1:-1)*t*120;
  // Boğaz ve karşı yaka
  R(0,82,W,14,gece?'#1d3358':evre==='aksam'?'#7a5a86':'#4f94bd');for(let i=0;i<14;i++)R((h2(i,8)*W-kay*.15+W*2)%W,84+h2(i,9)*10,8,1,gece?'#7f92bd':'#a9d3e6');
  for(let i=0;i<26;i++){const x=((i*17-kay*.2)%(W+20)+W+20)%(W+20)-10,b=5+h2(i,5)*9;R(x,83-b,14,b,gece?'#1a2442':'#7f97a3');if(gece&&i%2)R(x+4,83-b+3,2,2,'#ffd77a')}
  // iki yamaç: şehir ve ağaçlar
  for(let i=0;i<30;i++){const x=((i*26-kay*.6)%(W+60)+W+60)%(W+60)-30,b=16+h2(i,6)*20,y=104-b;R(x,y,24,b+10,['#cdb79a','#d8cbb4','#b99f86','#c7a48a'][i%4]);R(x,y,24,3,'#a4513c');for(let j=0;j<3;j++)R(x+3+j*7,y+7,4,5,gece&&(i+j)%2?'#ffd77a':'#54708a')}
  const yas=SEAS==='sonbahar'?['#a4582c','#d98a34','#e8b84a']:SEAS==='kis'?['#55707f','#8fb0c2','#dbe9f1']:gece?['#16302c','#1f4438','#2c5a45']:['#2f6b35','#4d9448','#7fbb5c'];
  for(let k=0;k<3;k++)for(let i=0;i<26;i++){const x=((i*19+k*7-kay*(1+k*.5))%(W+50)+W+50)%(W+50)-25,y=100+k*15+h2(i,k)*6;R(x-1,y+6,3,12,'#5a3b26');R(x-11,y-4,22,13,yas[0]);R(x-9,y-8,18,12,yas[1]);R(x-7,y-9,9,5,yas[2])}
  // halat ve karşıdan gelen kabin
  const hy=26;R(0,hy,W,1,'#2a2f38');R(0,hy+5,W,1,'#3c424d');const kx=((nereye==='m'?1-t:t)*2-.5)*W;kabin(kx,hy+5,.62,0);
  kabin(W/2,hy,1.25,Math.sin(t*22)*1.5)}
 function kabin(x,y,k,sal){const w=46*k,b=34*k,ux=x+sal;R(x-4*k,y-2,8*k,3,'#d8a628');R(x-1,y,2,12*k,'#4b525c');R(ux-w/2-1,y+12*k-1,w+2,b+2,'#24303f');R(ux-w/2,y+12*k,w,b,'#d8dee2');R(ux-w/2,y+12*k,w,4*k,'#c8372f');R(ux-w/2,y+12*k+b-7*k,w,7*k,'#c8372f');R(ux-w/2+2*k,y+17*k,w-4*k,14*k,gece?'#ffe5a0':'#8fc1d8');
  if(k>1){yolcu(ux-13,y+26,1,-5);yolcu(ux+1,y+26,4,-5);yolcu(ux+14,y+26,8,-5);R(ux-w/2,y+12*k+17*k,w,b-17*k,'#d8dee2');R(ux-w/2,y+12*k+b-7*k,w,7*k,'#c8372f');R(ux-.5*k,y+17*k,1.5*k,b-6*k,'#aeb7bd')}else R(ux-.5,y+17*k,1,b-6*k,'#aeb7bd')}
 function yuru(t){gokyuzu(t);const kay=t*210;
  for(let i=0;i<14;i++){const x=((i*52-kay*.35)%(W+60)+W+60)%(W+60)-50,b=34+h2(i,6)*26;R(x,104-b,46,b,gece?'#26304e':'#a7b3bb');for(let j=0;j<8;j++)R(x+5+(j%4)*10,110-b+(j>>2)*13,5,7,gece&&(i+j)%3==0?'#ffd77a':'#7f8f9a')}
  for(let i=0;i<9;i++){const x=((i*84-kay)%(W+100)+W+100)%(W+100)-90,b=52+h2(i,7)*16,k=['#dcc39a','#c9a98a','#e2d2b4','#b98f76'][i%4];R(x,120-b,78,b,k);R(x,120-b,78,4,'#8f4a38');R(x,116,78,4,'rgba(60,40,40,.35)');for(let j=0;j<4;j++){R(x+6+j*18,130-b,11,15,'#5b4a44');R(x+7+j*18,131-b,9,13,gece?'#ffd98a':'#6f95ab');R(x+7+j*18,131-b,3,13,'rgba(255,255,255,.3)')}R(x+6,98,26,20,['#2f5c4a','#7a3340','#2f4a6b'][i%3]);R(x+4,95,30,4,'#f0e4c8');R(x+52,98,14,22,'#5b3a2a')}
  R(0,120,W,30,'#b9b1a2');for(let i=0;i<22;i++)R(((i*30-kay*1.4)%(W+30)+W+30)%(W+30)-20,120,1,30,'#a0978a');R(0,120,W,2,'#8d8578');
  for(let i=0;i<4;i++){const x=((i*140-kay*1.4+60)%(W+140)+W+140)%(W+140)-40;R(x-2,86,4,38,'#5a3b26');R(x-15,66,30,22,SEAS==='kis'?'#9cb8c8':SEAS==='sonbahar'?'#d98a34':'#4d9448');R(x-11,61,20,12,SEAS==='kis'?'#dbe9f1':SEAS==='sonbahar'?'#e8b84a':'#7fbb5c')}
  const f=Math.floor(t*34)%4;
  R(152,137,20,3,'rgba(20,20,30,.3)');yolcu(162,96,2,f%2?-1:0);R(156,132,4,f===1?7:5,'#2b3245');R(163,132,4,f===3?7:5,'#2b3245')}
 const t0=performance.now();let bit=false;
 (function kare(){if(!c.isConnected||bit)return;const t=Math.min(1,(performance.now()-t0)/1000/top);(arac==='metro'?metro:arac==='tel'?teleferik:yuru)(t);if(t>=1){bit=true;setTimeout(()=>{if(c.isConnected)bitti()},500);return}requestAnimationFrame(kare)})();
 return{metro,teleferik,yuru}
}
