-- ============================================================================
-- Halp — İsteğe Bağlı Ücretsiz Supabase Bulut Kurulumu (supabase_kurulum.sql)
-- Supabase SQL Editor içine yapıştırıp "Run" tuşuna basmanız yeterlidir.
-- Ardından ortak/bulut-ayar.js içine Project URL ve anon key eklenir.
-- ============================================================================

create table if not exists public.halp_hesaplar (
  kullanici_norm text primary key,
  kullanici_adi text not null,
  sifre_hash text not null,
  admin boolean not null default false,
  yildiz integer not null default 0,
  kart_sayisi integer not null default 0,
  bolum_sayisi integer not null default 0,
  max_reb integer not null default 0,
  veri jsonb not null default '{}'::jsonb,
  guncelleme timestamptz not null default now()
);

create index if not exists idx_halp_hesaplar_yildiz
  on public.halp_hesaplar (yildiz desc, bolum_sayisi desc);

alter table public.halp_hesaplar enable row level security;

-- Güvenli RPC fonksiyonları (şifre hash'i istemciye geri döndürülmez!)
create or replace function public.halp_kayit(
  p_norm text,
  p_ad text,
  p_hash text,
  p_veri jsonb,
  p_yildiz integer,
  p_kart integer,
  p_bolum integer,
  p_reb integer
) returns jsonb
language plpgsql
security definer
as $$
begin
  if exists (select 1 from public.halp_hesaplar where kullanici_norm = p_norm) then
    return jsonb_build_object('ok', false, 'hata', 'Bu kullanıcı adı zaten alınmış.');
  end if;
  insert into public.halp_hesaplar
    (kullanici_norm, kullanici_adi, sifre_hash, yildiz, kart_sayisi, bolum_sayisi, max_reb, veri)
  values
    (p_norm, p_ad, p_hash, greatest(0, p_yildiz), greatest(0, p_kart), greatest(0, p_bolum), greatest(0, p_reb), coalesce(p_veri, '{}'::jsonb));
  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.halp_giris(
  p_norm text,
  p_hash text
) returns jsonb
language plpgsql
security definer
as $$
declare
  rec record;
begin
  select kullanici_adi, sifre_hash, admin, yildiz, kart_sayisi, bolum_sayisi, max_reb, veri, guncelleme
    into rec
    from public.halp_hesaplar
   where kullanici_norm = p_norm;
  if not found then
    return jsonb_build_object('ok', false, 'hata', 'Kullanıcı bulunamadı.');
  end if;
  if rec.sifre_hash <> p_hash then
    return jsonb_build_object('ok', false, 'hata', 'Şifre hatalı.');
  end if;
  return jsonb_build_object(
    'ok', true,
    'kullaniciAdi', rec.kullanici_adi,
    'admin', rec.admin,
    'yildiz', rec.yildiz,
    'veri', rec.veri,
    'guncelleme', rec.guncelleme
  );
end;
$$;

create or replace function public.halp_kaydet(
  p_norm text,
  p_hash text,
  p_veri jsonb,
  p_yildiz integer,
  p_kart integer,
  p_bolum integer,
  p_reb integer
) returns jsonb
language plpgsql
security definer
as $$
begin
  update public.halp_hesaplar
     set veri = coalesce(p_veri, '{}'::jsonb),
         yildiz = greatest(0, p_yildiz),
         kart_sayisi = greatest(0, p_kart),
         bolum_sayisi = greatest(0, p_bolum),
         max_reb = greatest(0, p_reb),
         guncelleme = now()
   where kullanici_norm = p_norm and sifre_hash = p_hash;
  if not found then
    return jsonb_build_object('ok', false);
  end if;
  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.halp_siralama()
returns table (
  kullanici_adi text,
  admin boolean,
  yildiz integer,
  kart_sayisi integer,
  bolum_sayisi integer,
  max_reb integer
)
language sql
security definer
as $$
  select kullanici_adi, admin, yildiz, kart_sayisi, bolum_sayisi, max_reb
    from public.halp_hesaplar
   order by yildiz desc, bolum_sayisi desc
   limit 50;
$$;

create or replace function public.halp_siralama_v2()
returns table (
  kullanici_adi text,
  admin boolean,
  yildiz integer,
  kart_sayisi integer,
  bolum_sayisi integer,
  max_reb integer,
  ekipman jsonb,
  hafta_kodu text,
  haftalik_yildiz integer
)
language sql
security definer
as $$
  select
    kullanici_adi,
    admin,
    yildiz,
    kart_sayisi,
    bolum_sayisi,
    max_reb,
    case
      when (veri ? 'cocuk_oyun_halp_ekipman_v2') and jsonb_typeof(veri -> 'cocuk_oyun_halp_ekipman_v2') = 'string'
        then (veri ->> 'cocuk_oyun_halp_ekipman_v2')::jsonb
      else veri -> 'cocuk_oyun_halp_ekipman_v2'
    end as ekipman,
    case
      when (veri ? 'cocuk_oyun_haftalik_v1') and jsonb_typeof(veri -> 'cocuk_oyun_haftalik_v1') = 'string'
        then ((veri ->> 'cocuk_oyun_haftalik_v1')::jsonb) ->> 'hafta'
      else (veri -> 'cocuk_oyun_haftalik_v1') ->> 'hafta'
    end as hafta_kodu,
    coalesce(
      case
        when (veri ? 'cocuk_oyun_haftalik_v1') and jsonb_typeof(veri -> 'cocuk_oyun_haftalik_v1') = 'string'
          then (((veri ->> 'cocuk_oyun_haftalik_v1')::jsonb) ->> 'yildiz')::integer
        else ((veri -> 'cocuk_oyun_haftalik_v1') ->> 'yildiz')::integer
      end,
      0
    ) as haftalik_yildiz
  from public.halp_hesaplar
  order by yildiz desc, bolum_sayisi desc
  limit 50;
$$;

grant execute on function public.halp_kayit(text, text, text, jsonb, integer, integer, integer, integer) to anon;
grant execute on function public.halp_giris(text, text) to anon;
grant execute on function public.halp_kaydet(text, text, jsonb, integer, integer, integer, integer) to anon;
grant execute on function public.halp_siralama() to anon;
grant execute on function public.halp_siralama_v2() to anon;
