// Ayazağa: ilk gün M2 ile İTÜ–Ayazağa istasyonunda inilir, Arı Kapı'dan girilir
function metroCikis(){const s=D.stops.find(q=>q[2]=='Arı Kapı');return freeNear(681,224,0)||freeNear(s[0],s[1]+4,0)}
function introRide(){if(window.NO_INTRO)return false;const p=metroCikis();P.x=p.x;P.y=p.y;P.d=0;P.inside=-1;cam.x=P.x;cam.y=P.y;lastPlace='';CLOCK=6*60+58;clockNow();
 INTRO={b:{hb:false},k:-1,al:true};LF.lastGate='Arı Kapı';setTimeout(()=>toast('🚇 M2 · İTÜ–Ayazağa istasyonunda indin. İlk günün!'),2600);return true}
