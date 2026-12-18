-- Word Quest v2 · Milestone 3: learning zones, NPC discovery and explorer rewards.
insert into public.topics(slug,title,description) values
 ('travel','Travel','Transport, journeys, tourism and airports.'),
 ('environment','Environment','Climate, conservation, energy and sustainability.'),
 ('technology','Technology','Digital devices, innovation and online communication.'),
 ('work','Work','Employment, careers, workplaces and professional skills.'),
 ('review','Review','Spaced repetition review quizzes based on previous mistakes.')
on conflict(slug) do update set title=excluded.title,description=excluded.description;

create table if not exists public.npcs(
 npc_key text primary key, zone_key text not null, display_name text not null,
 topic text not null references public.topics(slug), personality text not null default '',
 emoji text not null default '🧑‍🎓', is_active boolean not null default true
);
create table if not exists public.npc_discoveries(
 user_id uuid not null references public.profiles(id) on update cascade on delete cascade,
 npc_key text not null references public.npcs(npc_key),
 discovered_at timestamptz not null default now(),
 quiz_completed_at timestamptz, bonus_coins integer not null default 0 check(bonus_coins>=0),
 primary key(user_id,npc_key)
);
create table if not exists public.zone_discoveries(
 user_id uuid not null references public.profiles(id) on update cascade on delete cascade,
 zone_key text not null, first_visited_at timestamptz not null default now(),
 primary key(user_id,zone_key)
);
create index if not exists npc_discoveries_user_idx on public.npc_discoveries(user_id,discovered_at desc);
alter table public.npcs enable row level security;
alter table public.npc_discoveries enable row level security;
alter table public.zone_discoveries enable row level security;
drop policy if exists "Players read NPC catalogue" on public.npcs;
create policy "Players read NPC catalogue" on public.npcs for select to authenticated using(is_active);
drop policy if exists "Players read own NPC discoveries" on public.npc_discoveries;
create policy "Players read own NPC discoveries" on public.npc_discoveries for select to authenticated using(user_id=auth.uid());
drop policy if exists "Players read own zone discoveries" on public.zone_discoveries;
create policy "Players read own zone discoveries" on public.zone_discoveries for select to authenticated using(user_id=auth.uid());
revoke all on public.npcs,public.npc_discoveries,public.zone_discoveries from anon,authenticated;
grant select on public.npcs,public.npc_discoveries,public.zone_discoveries to authenticated;

insert into public.npcs(npc_key,zone_key,display_name,topic,personality,emoji) values
('market_vendor','market_town','Cô Mai bán hàng','shopping','Vui vẻ, luôn biết cách chọn món hàng đáng tiền.','🛍️'),
('market_tailor','market_town','Chú Bình thợ may','shopping','Tỉ mỉ và thích những món đồ bền đẹp.','🧵'),
('market_buyer','market_town','Linh người mua sắm','shopping','Thích săn ưu đãi và so sánh giá.','🛒'),
('market_owl','market_town','Cú giáo viên','review','Kiên nhẫn giúp em ôn lại những từ từng nhầm.','🦉'),
('food_chef','supermarket_street','Đầu bếp Nam','food','Đam mê nguyên liệu tươi và món ăn lành mạnh.','👨‍🍳'),
('food_farmer','supermarket_street','Cô Hạnh nông trại','food','Quan tâm thực phẩm địa phương và hữu cơ.','👩‍🌾'),
('food_baker','supermarket_street','Chú Phúc làm bánh','food','Luôn có bí quyết cho những chiếc bánh ngon.','🥐'),
('food_owl','supermarket_street','Cú giáo viên','review','Cùng em ôn lại từ vựng đã học.','🦉'),
('health_doctor','hospital_quarter','Bác sĩ An','health','Điềm tĩnh, luôn nhắc mọi người chăm sóc sức khỏe.','🩺'),
('health_nurse','hospital_quarter','Y tá Vy','health','Thân thiện và quan tâm đến sức khỏe cộng đồng.','👩‍⚕️'),
('health_pharmacist','hospital_quarter','Dược sĩ Long','health','Cẩn thận khi giải thích cách dùng thuốc.','💊'),
('health_owl','hospital_quarter','Cú giáo viên','review','Giúp em ghi nhớ các từ vựng sức khỏe.','🦉'),
('school_teacher','school_district','Cô giáo Lan','education','Khuyến khích học tập chủ động và tư duy phản biện.','👩‍🏫'),
('school_librarian','school_district','Thủ thư Minh','education','Yêu sách và kỹ năng nghiên cứu.','📚'),
('school_student','school_district','Bạn Quân','education','Thích thảo luận và học nhóm.','🎒'),
('school_owl','school_district','Cú giáo viên','review','Đồng hành cùng em qua các lần ôn tập.','🦉'),
('travel_pilot','harbour_airport','Phi công Huy','travel','Yêu những hành trình và nền văn hóa mới.','✈️'),
('travel_guide','harbour_airport','Hướng dẫn viên My','travel','Biết nhiều điều thú vị về du lịch bền vững.','🧭'),
('travel_sailor','harbour_airport','Thủy thủ Hải','travel','Thông thạo cảng biển và phương tiện vận tải.','⛴️'),
('travel_owl','harbour_airport','Cú giáo viên','review','Giúp em ôn từ vựng về hành trình.','🦉'),
('green_ranger','green_valley','Kiểm lâm Sơn','environment','Bảo vệ rừng và đa dạng sinh học.','🌳'),
('green_scientist','green_valley','Nhà khoa học Hà','environment','Nghiên cứu biến đổi khí hậu và năng lượng sạch.','🌱'),
('green_farmer','green_valley','Nông dân Tâm','environment','Thực hành nông nghiệp thân thiện môi trường.','🚜'),
('green_owl','green_valley','Cú giáo viên','review','Cùng em ôn lại những từ đã học.','🦉'),
('tech_engineer','tech_park','Kỹ sư Khoa','technology','Thích sáng tạo và giải quyết vấn đề bằng công nghệ.','🤖'),
('tech_designer','tech_park','Nhà thiết kế An','technology','Quan tâm trải nghiệm người dùng và thiết kế số.','💻'),
('tech_coder','tech_park','Lập trình viên Duy','technology','Luôn tò mò về phần mềm và dữ liệu.','🧑‍💻'),
('tech_owl','tech_park','Cú giáo viên','review','Giúp em ôn từ vựng công nghệ.','🦉'),
('work_manager','office_row','Quản lý Thu','work','Đề cao làm việc nhóm và giao tiếp chuyên nghiệp.','👩‍💼'),
('work_recruiter','office_row','Chuyên viên tuyển dụng Phong','work','Tìm kiếm nhân tài và kỹ năng phù hợp.','📋'),
('work_intern','office_row','Thực tập sinh Trang','work','Năng động và luôn muốn học hỏi.','🧑‍💼'),
('work_owl','office_row','Cú giáo viên','review','Cùng em củng cố từ vựng công việc.','🦉')
on conflict(npc_key) do update set zone_key=excluded.zone_key,display_name=excluded.display_name,topic=excluded.topic,personality=excluded.personality,emoji=excluded.emoji,is_active=true;

create or replace function public.discover_npc(p_npc_key text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare v_bonus integer:=0; v_new boolean:=false; v_wallet integer:=0; v_daily integer:=0; v_cap integer:=300;
begin
 if auth.uid() is null then raise exception 'WQ_AUTH_REQUIRED'; end if;
 if not exists(select 1 from public.profiles where id=auth.uid()) then raise exception 'WQ_PROFILE_REQUIRED'; end if;
 if not exists(select 1 from public.npcs where npc_key=p_npc_key and is_active) then raise exception 'WQ_NPC_INVALID'; end if;
 if not exists(select 1 from public.quiz_sessions s where s.user_id=auth.uid() and s.npc_key=p_npc_key and cardinality(s.question_ids)>0 and s.question_ids <@ s.answered_ids) then raise exception 'WQ_NPC_QUIZ_INCOMPLETE'; end if;
 insert into public.npc_discoveries(user_id,npc_key) values(auth.uid(),p_npc_key) on conflict(user_id,npc_key) do nothing;
 v_new:=found;
 if v_new then
  select daily_cap into v_cap from public.economy_config where id=1;
  insert into public.daily_earnings(user_id,earning_date,coins_earned) values(auth.uid(),(now() at time zone 'utc')::date,0) on conflict do nothing;
  select coins_earned into v_daily from public.daily_earnings where user_id=auth.uid() and earning_date=(now() at time zone 'utc')::date for update;
  v_bonus:=least(20,greatest(0,v_cap-v_daily));
  update public.daily_earnings set coins_earned=coins_earned+v_bonus,updated_at=now() where user_id=auth.uid() and earning_date=(now() at time zone 'utc')::date;
  update public.wallets set coins=coins+v_bonus,updated_at=now() where user_id=auth.uid() returning coins into v_wallet;
  update public.npc_discoveries set quiz_completed_at=now(),bonus_coins=v_bonus where user_id=auth.uid() and npc_key=p_npc_key;
 else select coins into v_wallet from public.wallets where user_id=auth.uid();
 end if;
 return jsonb_build_object('is_new',v_new,'bonus_coins',v_bonus,'wallet_coins',coalesce(v_wallet,0),'daily_cap_reached',(v_new and v_bonus=0));
end $$;

create or replace function public.get_npc_collection()
returns jsonb language sql stable security definer set search_path=public as $$
 select jsonb_build_object('total',(select count(*) from public.npcs where is_active),
 'discovered',(select count(*) from public.npc_discoveries where user_id=auth.uid()),
 'items',coalesce((select jsonb_agg(jsonb_build_object('npc_key',n.npc_key,'zone_key',n.zone_key,'display_name',n.display_name,'topic',n.topic,'emoji',n.emoji,'personality',n.personality,'discovered_at',d.discovered_at) order by n.zone_key,n.display_name)
 from public.npcs n left join public.npc_discoveries d on d.npc_key=n.npc_key and d.user_id=auth.uid() where n.is_active),'[]'::jsonb));
$$;
create or replace function public.record_zone_visit(p_zone_key text)
returns boolean language plpgsql security definer set search_path=public as $$
begin
 if auth.uid() is null then raise exception 'WQ_AUTH_REQUIRED'; end if;
 if not exists(select 1 from public.npcs where zone_key=p_zone_key and is_active) then raise exception 'WQ_ZONE_INVALID'; end if;
 insert into public.zone_discoveries(user_id,zone_key) values(auth.uid(),p_zone_key) on conflict do nothing;
 return found;
end $$;
create or replace function public.get_unlocked_zones()
returns text[] language sql stable security definer set search_path=public as $$
 select coalesce(array_agg(zone_key order by first_visited_at),'{}'::text[]) from public.zone_discoveries where user_id=auth.uid();
$$;
revoke all on function public.discover_npc(text) from public,anon;
revoke all on function public.get_npc_collection() from public,anon;
revoke all on function public.record_zone_visit(text) from public,anon;
revoke all on function public.get_unlocked_zones() from public,anon;
grant execute on function public.discover_npc(text) to authenticated;
grant execute on function public.get_npc_collection() to authenticated;
grant execute on function public.record_zone_visit(text) to authenticated;
grant execute on function public.get_unlocked_zones() to authenticated;

-- Five B1-B2 starter questions per new learning zone (the original four topics keep their 15-question banks).
insert into public.questions(external_key,topic,kind,level,prompt,options,correct_answer,explanation,hint_vi) values
('travel-m3-01','travel','multiple_choice',1,'What is the place where passengers board an aeroplane called?','["Airport","Harbour","Factory","Platform"]'::jsonb,'Airport','An airport is where aircraft take off and land and passengers begin or end flights.','Sân bay.'),
('travel-m3-02','travel','multiple_choice',2,'A journey with several stops before reaching the final destination is usually described as what?','["A direct flight","A connecting journey","A day trip","A return ticket"]'::jsonb,'A connecting journey','A connecting journey involves changing services or transport along the way.','Hành trình có điểm nối chuyến.'),
('travel-m3-03','travel','typing',1,'Type the English word meaning “a place where ships load and unload goods”.',null,'harbour','A harbour is a sheltered area of water where ships can dock.','Cảng biển.'),
('travel-m3-04','travel','fill_blank',2,'Complete: “Passengers should arrive at the airport well in advance of their _____.”',null,'departure','Departure is the act of leaving, especially when a plane or train sets off.','Giờ khởi hành.'),
('travel-m3-05','travel','multiple_choice',3,'Which measure is most likely to make tourism more sustainable?','["Encouraging visitors to use public transport","Building more disposable attractions","Increasing single-use plastic","Ignoring local communities"]'::jsonb,'Encouraging visitors to use public transport','Public transport can reduce congestion and emissions per traveller.','Du lịch bền vững.'),
('environment-m3-01','environment','multiple_choice',1,'Which source of energy is renewable?','["Solar power","Coal","Petrol","Natural gas"]'::jsonb,'Solar power','Solar energy is naturally replenished by sunlight.','Năng lượng mặt trời.'),
('environment-m3-02','environment','typing',2,'Type the English term for “the variety of plant and animal life in an area”.',null,'biodiversity','Biodiversity refers to the variety of living organisms in an ecosystem.','Đa dạng sinh học.'),
('environment-m3-03','environment','multiple_choice',2,'What does recycling help to reduce?','["The amount of waste sent to landfill","The need for clean water","The number of public parks","The availability of renewable energy"]'::jsonb,'The amount of waste sent to landfill','Recycling materials can reduce waste and demand for new raw materials.','Giảm lượng rác chôn lấp.'),
('environment-m3-04','environment','fill_blank',2,'Complete: “The gradual increase in the Earth’s average temperature is known as global _____.”',null,'warming','Global warming describes the long-term rise in average temperatures.','Sự nóng lên toàn cầu.'),
('environment-m3-05','environment','multiple_choice',3,'Why are wetlands important to the environment?','["They provide habitats and help control flooding","They prevent all forms of pollution","They produce unlimited fossil fuels","They make every climate warmer"]'::jsonb,'They provide habitats and help control flooding','Wetlands support wildlife and can absorb excess water during heavy rainfall.','Vùng đất ngập nước.'),
('technology-m3-01','technology','multiple_choice',1,'Which device is commonly used to store and process digital information?','["A computer","A kettle","A bicycle","A thermometer"]'::jsonb,'A computer','Computers process, store and retrieve digital information.','Máy tính.'),
('technology-m3-02','technology','typing',2,'Type the English word for “a weakness in a computer system that may be exploited”.',null,'vulnerability','A vulnerability is a weakness that could create a security risk.','Lỗ hổng bảo mật.'),
('technology-m3-03','technology','multiple_choice',2,'What is the main purpose of a software update?','["To improve features or fix problems","To remove the need for passwords","To make the device physically larger","To guarantee unlimited internet access"]'::jsonb,'To improve features or fix problems','Updates often improve performance, security or functionality.','Bản cập nhật phần mềm.'),
('technology-m3-04','technology','fill_blank',2,'Complete: “A secure website often encrypts data to protect users’ personal _____.”',null,'information','Personal information should be protected when it is transmitted online.','Thông tin cá nhân.'),
('technology-m3-05','technology','multiple_choice',3,'What is a potential concern when artificial intelligence is trained on biased data?','["It may produce unfair or discriminatory outcomes","It always becomes more accurate","It stops requiring electricity","It automatically protects privacy"]'::jsonb,'It may produce unfair or discriminatory outcomes','Biased training data can lead to biased predictions and decisions.','Dữ liệu thiên lệch.'),
('work-m3-01','work','multiple_choice',1,'What is a person’s regular paid occupation called?','["Employment","Leisure","Transport","Accommodation"]'::jsonb,'Employment','Employment refers to having paid work.','Việc làm.'),
('work-m3-02','work','typing',2,'Type the English term for “the ability to work effectively with other people”.',null,'teamwork','Teamwork means cooperating with others to achieve a shared goal.','Làm việc nhóm.'),
('work-m3-03','work','multiple_choice',2,'What does a job applicant usually send to an employer to describe their experience?','["A CV","A receipt","A timetable","A warranty"]'::jsonb,'A CV','A CV summarises a candidate’s education, skills and work experience.','Sơ yếu lý lịch.'),
('work-m3-04','work','fill_blank',2,'Complete: “Employees may receive additional training to improve their professional _____.”',null,'skills','Professional skills help people perform tasks effectively at work.','Kỹ năng nghề nghiệp.'),
('work-m3-05','work','multiple_choice',3,'Which practice is most likely to support a healthy work-life balance?','["Setting reasonable boundaries around working hours","Responding to every message at midnight","Avoiding all annual leave","Working through every break"]'::jsonb,'Setting reasonable boundaries around working hours','Reasonable boundaries help people manage work responsibilities and personal life.','Cân bằng công việc và cuộc sống.')
on conflict(external_key) do update set topic=excluded.topic,kind=excluded.kind,level=excluded.level,prompt=excluded.prompt,options=excluded.options,correct_answer=excluded.correct_answer,explanation=excluded.explanation,hint_vi=excluded.hint_vi,is_active=true;

-- Bind zone quiz sessions to the NPC so explorer rewards cannot be claimed by calling the RPC directly.
alter table public.quiz_sessions add column if not exists npc_key text references public.npcs(npc_key);
create or replace function public.get_npc_quiz(p_npc_key text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare v_topic text; v_ids bigint[]; v_questions jsonb; v_session uuid;
begin
 if auth.uid() is null or not exists(select 1 from public.profiles where id=auth.uid()) then raise exception 'WQ_PROFILE_REQUIRED'; end if;
 select topic into v_topic from public.npcs where npc_key=p_npc_key and is_active;
 if not found then raise exception 'WQ_NPC_INVALID'; end if;
 if v_topic='review' then
  select coalesce(array_agg(x.id),'{}'::bigint[]),coalesce(jsonb_agg(x.question),'[]'::jsonb) into v_ids,v_questions from (
   select q.id,jsonb_build_object('id',q.id,'topic',q.topic,'type',q.kind,'level',q.level,'prompt',q.prompt,'options',q.options,'hint_vi',q.hint_vi) as question
   from public.review_queue r join public.questions q on q.id=r.question_id
   where r.user_id=auth.uid() and r.next_review_at<=now() and q.is_active order by r.next_review_at asc limit 5
  ) x;
 else
  select coalesce(array_agg(x.id),'{}'::bigint[]),coalesce(jsonb_agg(x.question),'[]'::jsonb) into v_ids,v_questions from (
   select q.id,jsonb_build_object('id',q.id,'topic',q.topic,'type',q.kind,'level',q.level,'prompt',q.prompt,'options',q.options,'hint_vi',q.hint_vi) as question
   from public.questions q where q.topic=v_topic and q.is_active order by random() limit 5
  ) x;
 end if;
 if coalesce(array_length(v_ids,1),0)=0 then return jsonb_build_object('session_id',null,'topic',v_topic,'questions','[]'::jsonb); end if;
 insert into public.quiz_sessions(user_id,topic,question_ids,npc_key) values(auth.uid(),v_topic,v_ids,p_npc_key) returning id into v_session;
 update public.profiles set last_seen_at=now() where id=auth.uid();
 return jsonb_build_object('session_id',v_session,'topic',v_topic,'questions',v_questions);
end $$;
revoke all on function public.get_npc_quiz(text) from public,anon;
grant execute on function public.get_npc_quiz(text) to authenticated;
