-- Word Quest: persistent student avatar identity and starter appearance.
-- Cosmetics are stored on the existing profile; this does not modify coins, rewards or quiz logic.
alter table public.profiles
  add column if not exists avatar jsonb;

grant select (avatar) on public.profiles to authenticated;

create or replace function public.save_student_avatar(
  p_gender text,
  p_hair text,
  p_glasses text,
  p_outfit text default 'starter'
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_avatar jsonb;
begin
  if auth.uid() is null then raise exception 'WQ_AUTH_REQUIRED'; end if;
  if not exists(select 1 from public.profiles where id=auth.uid()) then
    raise exception 'WQ_PROFILE_REQUIRED';
  end if;
  if p_gender not in ('male','female') then raise exception 'WQ_AVATAR_GENDER_INVALID'; end if;
  if p_glasses not in ('none','round','square') then raise exception 'WQ_AVATAR_GLASSES_INVALID'; end if;
  if p_outfit not in ('starter','scholar','inventor') then raise exception 'WQ_AVATAR_OUTFIT_INVALID'; end if;
  if p_gender='male' and p_hair not in ('short','spiky','side') then
    raise exception 'WQ_AVATAR_HAIR_INVALID';
  end if;
  if p_gender='female' and p_hair not in ('ponytail','long','bob') then
    raise exception 'WQ_AVATAR_HAIR_INVALID';
  end if;

  v_avatar := jsonb_build_object(
    'gender',p_gender,
    'hair',p_hair,
    'glasses',p_glasses,
    'outfit',p_outfit,
    'starter_claimed',true
  );
  update public.profiles set avatar=v_avatar where id=auth.uid();
  return v_avatar;
end;
$$;

revoke all on function public.save_student_avatar(text,text,text,text) from public, anon;
grant execute on function public.save_student_avatar(text,text,text,text) to authenticated;
