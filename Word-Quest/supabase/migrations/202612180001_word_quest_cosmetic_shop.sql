-- Word Quest Phase 4: server-authoritative cosmetic shop and persistent wardrobe.
-- Purchases use the existing Quiz-earned wallets; no client-side balance or grants are used.
insert into public.items(id,name,category,price,metadata,is_active) values
 ('outfit_royal','Bộ Hoàng Gia','outfit',120,'{"outfit":"outfit_royal","description":"Trang phục xanh hoàng gia với viền vàng."}'::jsonb,true),
 ('outfit_forest','Bộ Hộ Vệ Rừng','outfit',95,'{"outfit":"outfit_forest","description":"Trang phục xanh lá dành cho nhà thám hiểm."}'::jsonb,true),
 ('outfit_sky','Bộ Nhà Du Hành','outfit',150,'{"outfit":"outfit_sky","description":"Trang phục xanh trời và điểm nhấn sáng."}'::jsonb,true),
 ('hair_chestnut','Tóc nâu hạt dẻ','hair_color',45,'{"hair_color":"#75452f","description":"Màu tóc nâu ấm."}'::jsonb,true),
 ('hair_midnight','Tóc đen ánh xanh','hair_color',60,'{"hair_color":"#263c56","description":"Màu tóc xanh đen."}'::jsonb,true),
 ('glasses_gold','Kính viền vàng','glasses_style',55,'{"glasses_style":"gold","description":"Kính tròn hoặc vuông với viền vàng."}'::jsonb,true),
 ('glasses_emerald','Kính viền ngọc lục bảo','glasses_style',70,'{"glasses_style":"emerald","description":"Kính với viền xanh ngọc."}'::jsonb,true)
on conflict(id) do update set name=excluded.name,category=excluded.category,price=excluded.price,metadata=excluded.metadata,is_active=true;

create or replace function public.purchase_cosmetic(p_item_id text)
returns jsonb
language plpgsql security definer
set search_path=public
as $$
declare v_item public.items%rowtype; v_coins integer; v_after integer;
begin
 if auth.uid() is null then raise exception 'WQ_AUTH_REQUIRED'; end if;
 if not exists(select 1 from public.profiles where id=auth.uid()) then raise exception 'WQ_PROFILE_REQUIRED'; end if;
 select * into v_item from public.items where id=p_item_id and is_active
   and category in ('outfit','hair_color','glasses_style') for share;
 if not found then raise exception 'WQ_ITEM_UNAVAILABLE'; end if;
 if exists(select 1 from public.inventory where user_id=auth.uid() and item_id=p_item_id) then
   select coins into v_coins from public.wallets where user_id=auth.uid();
   return jsonb_build_object('ok',true,'already_owned',true,'wallet_coins',coalesce(v_coins,0),'item_id',p_item_id);
 end if;
 select coins into v_coins from public.wallets where user_id=auth.uid() for update;
 if not found then raise exception 'WQ_WALLET_REQUIRED'; end if;
 -- Re-check after taking the wallet lock so two simultaneous clicks cannot charge twice.
 if exists(select 1 from public.inventory where user_id=auth.uid() and item_id=p_item_id) then
   return jsonb_build_object('ok',true,'already_owned',true,'wallet_coins',v_coins,'item_id',p_item_id);
 end if;
 if v_coins < v_item.price then raise exception 'WQ_INSUFFICIENT_COINS'; end if;
 update public.wallets set coins=coins-v_item.price,updated_at=now()
   where user_id=auth.uid() returning coins into v_after;
 insert into public.inventory(user_id,item_id,quantity) values(auth.uid(),p_item_id,1)
   on conflict(user_id,item_id) do nothing;
 return jsonb_build_object('ok',true,'already_owned',false,'item_id',p_item_id,'price',v_item.price,'wallet_coins',v_after);
end;
$$;

create or replace function public.equip_cosmetic(p_item_id text)
returns jsonb
language plpgsql security definer
set search_path=public
as $$
declare v_item public.items%rowtype; v_avatar jsonb; v_key text; v_value text;
begin
 if auth.uid() is null then raise exception 'WQ_AUTH_REQUIRED'; end if;
 select i.* into v_item from public.items i
 join public.inventory n on n.item_id=i.id and n.user_id=auth.uid()
 where i.id=p_item_id and i.is_active and i.category in ('outfit','hair_color','glasses_style');
 if not found then raise exception 'WQ_COSMETIC_NOT_OWNED'; end if;
 v_key := case v_item.category when 'outfit' then 'outfit' when 'hair_color' then 'hair_color' else 'glasses_style' end;
 v_value := case v_item.category
   when 'outfit' then v_item.id
   when 'hair_color' then v_item.metadata->>'hair_color'
   else v_item.metadata->>'glasses_style'
 end;
 select coalesce(avatar,'{}'::jsonb) into v_avatar from public.profiles where id=auth.uid() for update;
 v_avatar := jsonb_set(v_avatar,array[v_key],to_jsonb(v_value),true);
 update public.profiles set avatar=v_avatar where id=auth.uid();
 return v_avatar;
end;
$$;

revoke all on function public.purchase_cosmetic(text) from public,anon;
revoke all on function public.equip_cosmetic(text) from public,anon;
grant execute on function public.purchase_cosmetic(text) to authenticated;
grant execute on function public.equip_cosmetic(text) to authenticated;
