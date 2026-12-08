-- Libera até 6 cupons por dia (antes: 1 a 3)
alter table public.coupon_settings drop constraint coupon_settings_per_day_check;
alter table public.coupon_settings add constraint coupon_settings_per_day_check check (per_day between 1 and 6);

-- Ana Luiza: 6 cupons/dia nas 3 lojas
update public.coupon_settings set per_day = 6, updated_at = now()
where user_id = '08a269c8-bd79-4a8f-bf2e-f346d4c42554';
