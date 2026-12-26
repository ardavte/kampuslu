// Mühendishane Ringi: Lojman Ringi'nin çizimi yeşile döndürülür (yeni görsel dosyası gerekmez)
function yesilRing(img,x,y,w,h){const c=cv(w,h),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,x,y,w,h,0,0,w,h);const im=g.getImageData(0,0,w,h),d=im.data;
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],b=d[i+2];if(b>r+18){const k=(b-r)/255;d[i]=Math.round(r*(1-k*.25));d[i+2]=Math.round(r+(b-r)*.22);d[i+1]=Math.min(255,Math.round(d[i+1]*(1-k*.05)))}}
 g.putImageData(im,0,0);return c}
