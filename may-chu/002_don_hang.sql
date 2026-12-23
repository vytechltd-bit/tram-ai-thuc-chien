-- Đơn mua gói và tiền về qua SePay. Chạy sau 001_ma_truy_cap.sql.

create table if not exists public.tram_don (
  id text primary key,                    -- 8 ký tự, nằm trong nội dung chuyển khoản
  phien_bam text not null unique,         -- để đúng trình duyệt đặt mua mới xem được mã
  lien_he text not null,
  so_tien bigint not null check (so_tien > 0),
  ip_bam text not null,
  ma_id bigint references public.tram_ma(id),  -- có giá trị khi đã trả đủ
  tao_luc timestamptz not null default now()
);
create index if not exists tram_don_ip on public.tram_don(ip_bam, tao_luc);

create table if not exists public.tram_tien_ve (
  sepay_id bigint primary key,            -- chống xử lý trùng khi SePay gửi lại
  don_id text not null references public.tram_don(id),
  so_tien bigint not null,
  luc timestamptz not null default now()
);
create index if not exists tram_tien_ve_don on public.tram_tien_ve(don_id);

alter table public.tram_don enable row level security;
alter table public.tram_tien_ve enable row level security;
revoke all on public.tram_don, public.tram_tien_ve from public, anon, authenticated;
grant select, insert, update, delete on public.tram_don, public.tram_tien_ve to service_role;

create or replace function public.tram_tao_don(p_id text, p_phien_bam text, p_lien_he text, p_so_tien bigint, p_ip_bam text)
returns jsonb language plpgsql set search_path = '' as $$
begin
  if (select count(*) from public.tram_don where ip_bam = p_ip_bam and tao_luc > now() - interval '1 hour') >= 10 then
    return jsonb_build_object('ma', 429);
  end if;
  insert into public.tram_don(id, phien_bam, lien_he, so_tien, ip_bam) values (p_id, p_phien_bam, p_lien_he, p_so_tien, p_ip_bam);
  return jsonb_build_object('ma', 200);
end $$;

create or replace function public.tram_xem_don(p_phien_bam text)
returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('id', d.id, 'soTien', d.so_tien, 'daTra', d.ma_id is not null,
    'daNhan', coalesce((select sum(t.so_tien) from public.tram_tien_ve t where t.don_id = d.id), 0))
  from public.tram_don d where d.phien_bam = p_phien_bam
$$;

-- Ghi tiền về và cấp mã trong cùng một giao dịch: lỗi giữa chừng thì không ghi gì, SePay gửi lại là làm lại được.
-- Khách chuyển thiếu rồi chuyển bù thì cộng dồn.
create or replace function public.tram_nhan_tien(p_sepay_id bigint, p_don_id text, p_so_tien bigint, p_ma_bam text, p_bon_so_cuoi text, p_so_ngay int)
returns text language plpgsql set search_path = '' as $$
declare d public.tram_don; moi bigint;
begin
  select * into d from public.tram_don where id = p_don_id for update;
  if not found then return 'khong-co-don'; end if;
  insert into public.tram_tien_ve(sepay_id, don_id, so_tien) values (p_sepay_id, p_don_id, p_so_tien) on conflict do nothing;
  if not found then return 'trung'; end if;
  if d.ma_id is not null then return 'da-tra-tu-truoc'; end if;
  if (select sum(so_tien) from public.tram_tien_ve where don_id = p_don_id) < d.so_tien then return 'thieu-tien'; end if;
  insert into public.tram_ma(ma_bam, bon_so_cuoi, lien_he, het_han)
    values (p_ma_bam, p_bon_so_cuoi, d.lien_he, now() + make_interval(days => p_so_ngay)) returning id into moi;
  update public.tram_don set ma_id = moi where id = p_don_id;
  return 'da-cap-ma';
end $$;

revoke all on function public.tram_tao_don(text, text, text, bigint, text), public.tram_xem_don(text),
  public.tram_nhan_tien(bigint, text, bigint, text, text, int) from public, anon, authenticated;
grant execute on function public.tram_tao_don(text, text, text, bigint, text), public.tram_xem_don(text),
  public.tram_nhan_tien(bigint, text, bigint, text, text, int) to service_role;
