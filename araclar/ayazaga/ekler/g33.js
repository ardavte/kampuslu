// ===== Yıldız Kampüsü Ayazağa'da yok: aynı arayüzle boş karşılığı =====
const G33=(()=>{
 const yok=()=>false,bos={visits:{},gems:{}};
 const tm0=toggleMap;
 toggleMap=function(){tm0();if(mapOn){MV.s=Math.max(innerWidth/GW,innerHeight*.9/GH)*1.6;MV.x=P.x;MV.y=P.y;drawMap()}};
 $$('mapb').onclick=toggleMap;$$('mclose').onclick=toggleMap;
 const map0=drawMap;
 drawMap=function(){MV.x=Math.max(0,Math.min(GW,MV.x));MV.y=Math.max(0,Math.min(GH,MV.y));map0()};
 return {here:yok,home:()=>'',enrolled:yok,localClue:yok,inPark:yok,travel:yok,teleport:yok,togglePark:yok,discover:yok,useRoom:yok,go:yok,places:yok,state:()=>bos,spots:{},secrets:[],venueOf:()=>''}
})();
