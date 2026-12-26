// ===== 21: İTÜ Store + Gölet Pizza (Ayazağa: ayrı binalar) =====
(function(){
 if(ROUTE95B<0)return;
 VENP[ROUTE95B]={type:(r,rooms)=>r===rooms.slice().sort((p,q)=>q.c.length-p.c.length)[0]?'route95':'depo',furn:(r,o)=>{if(r.t!='route95')return false;o.wput('x_t_route95',o.cx-2,r.y0,24);o.put(r,'x_espresso',r.x0+1,r.y0,{act:{k:'menu',m:'route95'}});o.put(r,'kasa',r.x0+3,r.y0);o.put(r,'buzdolabi_camli',r.x1-1,r.y0);
    for(let y=r.y0+2;y+1<=r.y1-1;y+=3)for(let x=r.x0+1;x+1<=r.x1-1;x+=3){if(o.put(r,'kantin_masa_yuvarlak',x,y)){o.put(r,'sandalye_ahsap_arka',x,y+1,{nb:1});if(o.rn()<.5)o.np.push({x:o.a.x0+x+.5,y:o.a.y0+y+1.85,d:3,sit:1,z:'r95'})}}return true}};
 Object.assign(RSTY,{route95:['parke_koyu','beton']});Object.assign(RNAME,{route95:'Gölet Pizza'});
 setV(ROUTE95B,{nm:'Gölet Pizza',H:FM.route95.open,food:1,menu:'route95'});
 const kind=foodKind,act=computeAct;
 foodKind=nm=>nm==='Gölet Pizza'?'route95':kind(nm);
 computeAct=function(){if(P.inside===ROUTE95B&&!RIDE)return {t:'🍕 Gölet Pizza · Menü',f:()=>foodMenu('route95')};return act()};
})();

