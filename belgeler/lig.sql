-- Kampüslü: Davutpaşa · Lig sistemi (G34) · Supabase SQL Editor'a olduğu gibi yapıştırıp Run'a bas.
-- Tablolar dışarıya kapalı (RLS açık, politika yok). Yazma yalnızca lig_puan() fonksiyonundan, okuma yalnızca görünümlerden.

create table if not exists lig_oyuncu (
  id uuid primary key,
  ad text not null check (char_length(ad) between 2 and 16),
  bolum text not null default '-' check (char_length(bolum) <= 80),
  olusturma timestamptz not null default now()
);
create table if not exists lig_haftalik (
  oyuncu uuid not null references lig_oyuncu(id) on delete cascade,
  hafta text not null,
  puan int not null default 0 check (puan between 0 and 4000),
  tahmin int not null default 0 check (tahmin between 0 and 35),
  guncelleme timestamptz not null default now(),
  primary key (oyuncu, hafta)
);
alter table lig_oyuncu enable row level security;
alter table lig_haftalik enable row level security;

-- Haftanın kimliği Türkiye saatine göre sunucuda hesaplanır (ör. 2027-W01).
create or replace function lig_bu_hafta() returns text language sql stable as $$
  select to_char((now() at time zone 'Europe/Istanbul'), 'IYYY-"W"IW')
$$;

-- Oyun her birkaç dakikada bir bu fonksiyonu çağırır. Puan yalnızca artabilir; çağrı başına +400, haftada 4000 tavan;
-- aynı oyuncu en fazla dakikada bir güncelleyebilir. Tahmin puanı günde en fazla 5, haftada 35.
create or replace function lig_puan(p_id uuid, p_ad text, p_bolum text, p_puan int, p_tahmin int)
returns json language plpgsql security definer set search_path = public as $$
declare h text := lig_bu_hafta(); eski lig_haftalik%rowtype; yeni_puan int; yeni_tahmin int;
begin
  p_ad := left(regexp_replace(coalesce(p_ad,''), '[^[:alnum:] ._''-]', '', 'g'), 16);
  if char_length(trim(p_ad)) < 2 then p_ad := 'Öğrenci'; end if;
  insert into lig_oyuncu(id, ad, bolum) values (p_id, trim(p_ad), left(coalesce(p_bolum,'-'),80))
    on conflict (id) do update set ad = excluded.ad, bolum = excluded.bolum;
  select * into eski from lig_haftalik where oyuncu = p_id and hafta = h;
  if found and eski.guncelleme > now() - interval '50 seconds' then
    return json_build_object('ok', false, 'neden', 'cok_sik', 'hafta', h);
  end if;
  yeni_puan := least(4000, greatest(coalesce(eski.puan,0), least(coalesce(p_puan,0), coalesce(eski.puan,0) + 400)));
  yeni_tahmin := least(35, greatest(coalesce(eski.tahmin,0), least(coalesce(p_tahmin,0), coalesce(eski.tahmin,0) + 5)));
  insert into lig_haftalik(oyuncu, hafta, puan, tahmin, guncelleme) values (p_id, h, yeni_puan, yeni_tahmin, now())
    on conflict (oyuncu, hafta) do update set puan = excluded.puan, tahmin = excluded.tahmin, guncelleme = now();
  return json_build_object('ok', true, 'hafta', h, 'puan', yeni_puan, 'tahmin', yeni_tahmin);
end $$;

-- Okuma görünümleri (oyuncu kimlikleri dışarı çıkmaz)
create or replace view lig_oyuncular as
  select o.ad, o.bolum, w.puan, w.tahmin, w.puan + w.tahmin * 20 as toplam,
         rank() over (order by w.puan + w.tahmin * 20 desc) as sira
  from lig_haftalik w join lig_oyuncu o on o.id = w.oyuncu
  where w.hafta = lig_bu_hafta()
  order by toplam desc limit 100;

create or replace view lig_tahmin as
  select o.ad, o.bolum, w.tahmin, rank() over (order by w.tahmin desc) as sira
  from lig_haftalik w join lig_oyuncu o on o.id = w.oyuncu
  where w.hafta = lig_bu_hafta() and w.tahmin > 0
  order by w.tahmin desc limit 100;

-- Bölüm ligi: her bölümün en iyi 10 oyuncusunun toplamı (kalabalık bölüm sırf kalabalık diye kazanmasın)
create or replace view lig_bolumler as
  with s as (
    select o.bolum, w.puan + w.tahmin * 20 as toplam,
           row_number() over (partition by o.bolum order by w.puan + w.tahmin * 20 desc) as r
    from lig_haftalik w join lig_oyuncu o on o.id = w.oyuncu
    where w.hafta = lig_bu_hafta() and o.bolum <> '-'
  )
  select bolum, sum(toplam)::int as puan, count(*)::int as oyuncu, rank() over (order by sum(toplam) desc) as sira
  from s where r <= 10 group by bolum order by puan desc limit 100;

-- Oyuncunun kendi sırası (kimliğiyle sorar, yalnızca kendi satırını görür)
create or replace function lig_benim(p_id uuid) returns json language sql stable security definer set search_path = public as $$
  with t as (
    select w.oyuncu, w.puan + w.tahmin * 20 as toplam, rank() over (order by w.puan + w.tahmin * 20 desc) as sira,
           count(*) over () as kisi
    from lig_haftalik w where w.hafta = lig_bu_hafta()
  ) select coalesce((select json_build_object('sira', sira, 'toplam', toplam, 'kisi', kisi) from t where oyuncu = p_id), '{}'::json)
$$;

revoke all on lig_oyuncu, lig_haftalik from anon, authenticated;
grant select on lig_oyuncular, lig_tahmin, lig_bolumler to anon, authenticated;
grant execute on function lig_puan(uuid, text, text, int, int), lig_benim(uuid), lig_bu_hafta() to anon, authenticated;
