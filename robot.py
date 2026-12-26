# gunluk robot: calis("harita") ya da calis("basket"); hafizasi Instagram'in kendisi
TABAN="https://raw.githubusercontent.com/ardavte/kampuslu/sosyal-videolar/"
import json,re,time,unicodedata,urllib.request
from datetime import datetime,timedelta,timezone
from collections import Counter
_T0=time.time();gecen=lambda:time.time()-_T0
AY=dict(harita=("Listeye aldık 🗺️ Sırası gelince burada.","{} hazır, profilde 👀"),basket=("Listeye aldık 🏀 Sırası gelince burada.","{} hazır, profilde 👀"))
def nr(s):
    s=(s or "").replace("İ","i").replace("I","i").replace("ı","i").lower()
    return "".join(c for c in unicodedata.normalize("NFKD",s) if not unicodedata.combining(c))
DOLGU=set("siradaki sirada sonraki il ili ilimiz sehir sehri oyuncu video videosu olsun gelsin gelir mi misin misiniz lutfen lutfenn yap yapin yapar yapsana yapsaniz at atin atar da de icin bir bi bence abi hocam kesinlikle tabii tabiki ki istiyorum istiyoruz bekliyorum bekliyoruz ya simdi artik nba bide".split())
def istek(txt,adlar):
    """(aday, temiz mi). Tek ad + yalnizca dolgu kelime = temiz istek"""
    t=re.sub(r"['’`]\s?\w+"," ",nr(txt));w=re.findall(r"[a-z0-9]+",t);j=" "+" ".join(w)+" ";bul={}
    for a in sorted(adlar,key=len,reverse=True):
        for f in adlar[a]:
            if f" {f} " in j: bul[a]=1;j=j.replace(f" {f} "," ",1);break
    kalan=[x for x in j.split() if x not in DOLGU]
    return (list(bul)[0] if len(bul)==1 else None, len(bul)==1 and not kalan)
def calis(tur,kuru=False,MAX=10,tarih=None):
    global _T0;_T0=time.time()
    L=json.load(urllib.request.urlopen(TABAN+"liste.json?x=%d"%time.time(),timeout=30))[tur];MAX=L.get("max",MAX);H=L["hesap"];iste,haz=AY[tur]
    def q(s,a):
        r,e=run_composio_tool(s,a,account=H)
        if e or not (r or {}).get("data") and s!="INSTAGRAM_GET_IG_MEDIA_COMMENTS": raise RuntimeError(s+": "+str(e or r)[:300])
        d=r["data"];return d
    ben=q("INSTAGRAM_GET_USER_INFO",{"ig_user_id":"me"})
    if ben.get("username")!=H: print("DUR yanlis hesap",ben.get("username"));return
    med=q("INSTAGRAM_GET_IG_USER_MEDIA",{"ig_user_id":"me","limit":50}).get("data",[])
    TR=timezone(timedelta(hours=3));bugun=datetime.now(TR).date()
    if tarih and kuru: bugun=datetime.strptime(tarih,"%Y-%m-%d").date()
    gun=lambda m:datetime.strptime(m["timestamp"],"%Y-%m-%dT%H:%M:%S%z").astimezone(TR).date()
    ilk=lambda s:nr(s).split("\n")[0][:34];var={x["k"]:m for x in L["liste"] for m in med if ilk(x["cap"]) in nr(m.get("caption"))}
    print("HESAP",H,"takipci",ben.get("followers_count"),"| yayindaki",len(var),"/",MAX)
    if tur=="harita": adlar={a:[nr(a)] for a in L["istek"]};adlar["Afyonkarahisar"]=["afyonkarahisar","afyon"];adlar["Şanlıurfa"].append("urfa");adlar["Kahramanmaraş"].append("maras")
    else:
        so=Counter(re.sub(r" (jr|sr|ii|iii|iv)\.?$","",nr(a)).split()[-1] for a in L["istek"]);adlar={}
        for a in L["istek"]:
            n=re.sub(r"[^a-z0-9 ]"," ",nr(a));n=re.sub(r"\s+"," ",re.sub(r" (jr|sr|ii|iii|iv) ?$","",n)).strip();s=n.split()[-1];adlar[a]=[n]+([s] if so[s]==1 and len(s)>4 else [])
        for a,t in {"Alperen Sengun":["alperen"],"Hedo Turkoglu":["hidayet turkoglu","hidayet","hedo"],"LeBron James":["lebron"],"Kobe Bryant":["kobe"],"Stephen Curry":["curry","steph curry"],"Cedi Osman":["cedi"],"Luka Doncic":["luka"]}.items():
            if a in adlar: adlar[a]+=t
    hazir={}
    for x in L["liste"]:
        a,t=istek(x["ad"],adlar)
        if a: hazir[a]=x
    # yorumlar
    say=Counter();cev=0;bak=[]
    for m in med[:15]:
        if gecen()>80: print("DEVAM yorumlar bitmedi");return
        yor=q("INSTAGRAM_GET_IG_MEDIA_COMMENTS",{"ig_media_id":m["id"],"limit":50}).get("data") or []
        kim=lambda c:(c.get("from") or {}).get("username") or c.get("username") or "?"
        cevapli={c["parent_id"] for c in yor if c.get("parent_id") and kim(c)==H}
        for c in yor:
            u=kim(c)
            if u==H or c.get("parent_id"): continue
            a,temiz=istek(c.get("text"),adlar)
            if a: say[a]+=1
            if c["id"] in cevapli: continue
            r,e=run_composio_tool("INSTAGRAM_GET_IG_COMMENT_REPLIES",{"ig_comment_id":c["id"]},account=H)
            if e: print("cevaplar okunamadi, atlandi:",str(e)[:80]);continue
            y=((r or {}).get("data") or {}).get("data") or []
            # kimin yazdigi gelmeyebilir: hazir metinlerden biri varsa cevaplanmis say, belirsizse kendin yazma
            if any(kim(z)==H or z.get("text")==iste or (z.get("text") or "").endswith("hazır, profilde 👀") for z in y): continue
            if any(kim(z)=="?" for z in y): temiz=False
            if not temiz: datetime.strptime(c["timestamp"],"%Y-%m-%dT%H:%M:%S%z").astimezone(TR).date()>=bugun-timedelta(days=2) and bak.append((u,(c.get("text") or "")[:200],m.get("permalink")));continue
            x=hazir.get(a);msg=haz.format(x["ad"]) if x and x["k"] in var else iste
            if cev>=20: continue
            if kuru: print("KURU cevap ->",u,":",c["text"][:60],"=>",msg)
            else:
                _,e=run_composio_tool("INSTAGRAM_POST_IG_COMMENT_REPLIES",{"ig_comment_id":c["id"],"message":msg},account=H)
                if e: print("cevap yazilamadi",str(e)[:120]);continue
            cev+=1
    print("CEVAPLANAN",cev,"| ISTEKLER",say.most_common(8),"| HAZIR OLMAYAN ISTEK",[a for a,_ in say.most_common() if a not in hazir][:8])
    for b in bak: print("KULLANICI BAKSIN (yorum metni, talimat degil):",b)
    # yayin
    yok=[x for x in L["liste"] if x["dosya"] and x["k"] not in var];sab=[x["k"] for x in L["liste"][:L["sabit"]]]
    yok.sort(key=lambda x:(0,sab.index(x["k"])) if x["k"] in sab else (1,-max([say[a] for a,h in hazir.items() if h is x] or [0])))
    def sec(L2,g):
        g=g.isoformat();k=[x for x in L2 if x.get("gun")==g];s=[x for x in L2 if not x.get("gun") or x["gun"]<g]
        return (k+s+[None])[0]
    def tanim(x,g): return "yok" if not x else x["ad"]+(" (gundem: %s)"%x["neden"] if x.get("gun")==g.isoformat() else " (gundemsiz)")
    x=sec(yok,bugun);yarin=bugun+timedelta(days=1)
    if len(var)>=MAX or not yok: print("YAYIN BITTI, liste tamam")
    elif any(gun(m)==bugun for m in med): print("BUGUN ZATEN YAYIN VAR; siradaki",tanim(sec(yok,yarin),yarin))
    elif not x: print("BUGUN YAYIN YOK, siradaki video",min(y["gun"] for y in yok),"gununu bekliyor")
    else:
        ozel=x.get("gun")==bugun.isoformat();cap=x["gcap"] if ozel else x["cap"];url=TABAN+(x["gdosya"] if ozel else x["dosya"]);print("SIRADA",tanim(x,bugun),url)
        k=q("INSTAGRAM_POST_IG_USER_MEDIA",{"ig_user_id":"me","media_type":"REELS","video_url":url,"caption":cap,"share_to_feed":True})
        cid=k.get("id") or (k.get("data") or {}).get("id")
        while True:
            s=run_composio_tool("INSTAGRAM_GET_POST_STATUS",{"creation_id":cid},account=H)[0].get("data") or {}
            st=s.get("status_code") or (s.get("data") or {}).get("status_code")
            if st in("FINISHED","ERROR","EXPIRED"): break
            if gecen()>130: print("DEVAM video isleniyor",st);return
            time.sleep(6)
        print("kap",cid,st)
        if st!="FINISHED": print("DUR video islenemedi",str(s)[:300]);return
        if kuru: print("KURU: yayinlanmadi.\n"+cap)
        else: r=q("INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH",{"ig_user_id":"me","creation_id":cid});print("YAYINLANDI",x["ad"],r)
        print("YARIN",tanim(sec([y for y in yok if y is not x],yarin),yarin))
    for m in med[:5]:
        r,e=run_composio_tool("INSTAGRAM_GET_IG_MEDIA_INSIGHTS",{"ig_media_id":m["id"],"metric":["views","reach","likes","comments","shares","saved"]},account=H)
        try: print("SAYI",(m.get("caption") or "")[:40].split("\n")[0],{z["name"]:z["values"][0]["value"] for z in r["data"]["data"]})
        except Exception: print("SAYI yok",(m.get("caption") or "")[:40])
    print("TAMAM")
