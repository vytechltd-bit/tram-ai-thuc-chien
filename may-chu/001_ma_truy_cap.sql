-- Mã truy cập gói trọn bộ. Chạy một lần trong SQL Editor của Supabase.
-- Mã gốc không được lưu, chỉ lưu bản băm. Chỉ service_role (máy chủ) đọc được các bảng này.

create table if not exists public.tram_ma (
  id bigint generated always as identity primary key,
  ma_bam text not null unique,
  bon_so_cuoi text not null,              -- 4 ký tự cuối, để tìm mã khi khách nhắn hỗ trợ
  khach text,
  lien_he text,
  khoa boolean not null default false,
  het_han timestamptz,                    -- null là không hết hạn
  so_may_toi_da int not null default 3 check (so_may_toi_da > 0),
  tao_luc timestamptz not null default now()
);

create table if not exists public.tram_may (
  phien_bam text primary key,
  ma_id bigint not null references public.tram_ma(id) on delete cascade,
  tao_luc timestamptz not null default now()
);
create index if not exists tram_may_ma_id on public.tram_may(ma_id);

create table if not exists public.tram_thu_sai (
  ip_bam text not null,
  luc timestamptz not null default now()
);
create index if not exists tram_thu_sai_ip on public.tram_thu_sai(ip_bam, luc);

create table if not exists public.tram_luot_tai (
  id bigint generated always as identity primary key,
  ma_id bigint not null references public.tram_ma(id) on delete cascade,
  mon text not null,
  luc timestamptz not null default now()
);
create index if not exists tram_luot_tai_ma_id on public.tram_luot_tai(ma_id, luc);

alter table public.tram_ma enable row level security;
alter table public.tram_may enable row level security;
alter table public.tram_thu_sai enable row level security;
alter table public.tram_luot_tai enable row level security;
revoke all on public.tram_ma, public.tram_may, public.tram_thu_sai, public.tram_luot_tai from public, anon, authenticated;
grant select, insert, update, delete on public.tram_ma, public.tram_may, public.tram_thu_sai, public.tram_luot_tai to service_role;

-- Nhập mã. Khóa dòng của mã khi đếm máy, để hai máy nhập cùng lúc không vượt giới hạn.
create or replace function public.tram_mo_khoa(p_ma_bam text, p_phien_bam text, p_phien_cu text, p_ip_bam text)
returns jsonb language plpgsql set search_path = '' as $$
declare m public.tram_ma;
begin
  delete from public.tram_thu_sai where luc < now() - interval '1 day';
  if (select count(*) from public.tram_thu_sai where ip_bam = p_ip_bam and luc > now() - interval '15 minutes') >= 10 then
    return jsonb_build_object('ma', 429);
  end if;

  select * into m from public.tram_ma where ma_bam = p_ma_bam for update;
  if not found then
    insert into public.tram_thu_sai(ip_bam) values (p_ip_bam);
    return jsonb_build_object('ma', 404);
  end if;
  if m.khoa then return jsonb_build_object('ma', 403); end if;
  if m.het_han <= now() then return jsonb_build_object('ma', 410); end if;

  -- Cùng trình duyệt nhập lại: thay phiên cũ, không tính thêm máy
  delete from public.tram_may where phien_bam = p_phien_cu;
  if (select count(*) from public.tram_may where ma_id = m.id) >= m.so_may_toi_da then
    return jsonb_build_object('ma', 409);
  end if;
  insert into public.tram_may(phien_bam, ma_id) values (p_phien_bam, m.id);
  return jsonb_build_object('ma', 200, 'khach', m.khach, 'hetHan', m.het_han);
end $$;

-- Kiểm tra phiên. Khóa mã hoặc hết hạn có hiệu lực ngay ở lần gọi kế tiếp.
create or replace function public.tram_phien(p_phien_bam text)
returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('ma',
      case when m.khoa then 403 when m.het_han <= now() then 410 else 200 end,
      'id', m.id, 'khach', m.khach, 'hetHan', m.het_han)
  from public.tram_may p join public.tram_ma m on m.id = p.ma_id
  where p.phien_bam = p_phien_bam
$$;

create or replace function public.tram_thoat(p_phien_bam text)
returns void language sql set search_path = '' as $$
  delete from public.tram_may where phien_bam = p_phien_bam
$$;

revoke all on function public.tram_mo_khoa(text, text, text, text), public.tram_phien(text), public.tram_thoat(text) from public, anon, authenticated;
grant execute on function public.tram_mo_khoa(text, text, text, text), public.tram_phien(text), public.tram_thoat(text) to service_role;
