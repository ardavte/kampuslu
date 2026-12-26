// Ayazağa: ilk gün M2 ile İTÜ–Ayazağa istasyonunda inilir, Arı Kapı'dan yürüyerek girilir
function metroCikis(){return freeNear(673.6,334.6,0)||kapiIc('ari')}
function introRide(){if(window.NO_INTRO)return false;const p=metroCikis();P.x=p.x;P.y=p.y;P.d=0;P.inside=-1;cam.x=P.x;cam.y=P.y;lastPlace='';CLOCK=6*60+58;clockNow();
 INTRO={b:{hb:false},k:-1,al:true};LF.lastGate='Arı Kapı';setTimeout(()=>toast('🚇 M2 · İTÜ–Ayazağa istasyonunda indin. Arı Kapı hemen yanında!'),2600);return true}
