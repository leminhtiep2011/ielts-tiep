(()=>{
'use strict';
const $=id=>document.getElementById(id),cfg=window.WORD_QUEST_CONFIG||{},sdk=window.supabase;
let client=null,profile=null,ready=false,sessionId=null,questions=[],qi=0,selected='',npcName='',currentNpcKey='',pendingRecoveryCode='',pendingRecoveryNote='';
const show=(id,on)=>{const e=$(id);if(e)e.hidden=!on},text=(id,value)=>{const e=$(id);if(e)e.textContent=value};
const norm=s=>String(s||'').trim().replace(/\s+/g,' ');
const portal=()=>{try{return JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null')}catch{return null}};
const code=()=>{const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=new Uint8Array(6);crypto.getRandomValues(b);return [...b].map(x=>chars[x%chars.length]).join('')};
const first=()=>profile?.display_name?.trim().split(/\s+/).slice(-1)[0]||'Nhà thám hiểm';
function toast(s){const e=$('toast');if(e){e.textContent=s;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2100)}}
function setHud(){text('player-name',first());$('player-status')?.classList.remove('status-muted');refreshWallet();window.dispatchEvent(new CustomEvent('wq-backend-ready'));if(profile?.avatar){window.WordQuestAvatar=profile.avatar;window.dispatchEvent(new CustomEvent('wq-avatar-updated',{detail:profile.avatar}));}}
async function refreshWallet(){if(!client||!profile)return;const w=await client.from('wallets').select('coins').eq('user_id',profile.id).maybeSingle();if(!w.error&&w.data)text('coin-balance',w.data.coins);const r=await client.from('review_queue').select('id',{count:'exact',head:true}).eq('user_id',profile.id);if(r.count!==null&&r.count!==undefined)text('review-count',r.count)}
function codeScreen(value,note){text('recovery-code',value);text('recovery-note',note||'Hãy ghi lại hoặc chụp ảnh mã này. Máy chủ chỉ lưu mã dưới dạng hash.');show('code-screen',true)}
function fillClasses(rows){const s=$('auth-class');if(!s)return;s.replaceChildren();const blank=document.createElement('option');blank.value='';blank.textContent='Chọn lớp của bạn';s.append(blank);rows.forEach(r=>{const o=document.createElement('option');o.value=r.id;o.textContent=r.name;s.append(o)});const p=portal();if(p?.className){const match=rows.find(r=>r.name.toUpperCase()===String(p.className).toUpperCase());if(match)s.value=match.id}if(p?.name)$('auth-name').value=norm(p.name)}
function enableDemoGate(message){
 text('setup-message',message);
 show('auth-screen',true);
 show('setup-note',true);
 show('auth-form',false);
 show('demo-mode',true);
 show('exit-game-link',true);
}
function enterDemo(){
 show('auth-screen',false);
 show('profile-open',false);
 text('player-name','Khách tham quan');
 text('coin-balance','—');
 toast('Đã vào làng chơi thử. Tiến trình sẽ không được lưu.');showAvatarSetup();
}
async function initialize(){
 if(!sdk?.createClient){enableDemoGate('Không tải được thư viện Supabase. Em vẫn có thể vào làng để chơi thử; tiến trình sẽ không được lưu.');return}
 if(!cfg.url||!cfg.anonKey){enableDemoGate('Game chưa được kết nối Supabase nên chưa thể lưu nhân vật, coin hoặc tiến trình. Em có thể vào chơi thử ngay; không cần tạo tài khoản.');return}
 try{
  client=sdk.createClient(cfg.url,cfg.anonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  let {data:{session},error}=await client.auth.getSession();if(error)throw error;
  if(!session){const s=await client.auth.signInAnonymously();if(s.error)throw s.error;session=s.data.session}
  const me=await client.from('profiles').select('id,display_name,class_id,play_style,avatar').eq('id',session.user.id).maybeSingle();if(me.error)throw me.error;
  if(me.data){profile=me.data;ready=true;show('auth-screen',false);setHud();if(!profile.avatar)showAvatarSetup();return}
  const cl=await client.from('classes').select('id,name').eq('is_active',true).order('name');if(cl.error)throw cl.error;
  fillClasses(cl.data||[]);show('auth-screen',true);show('setup-note',false);show('auth-form',true);
  if(!cl.data?.length)text('auth-error','Chưa có lớp trong Supabase. Giáo viên cần thêm lớp trước khi đăng ký.');
 }catch(e){console.error(e);enableDemoGate('Chưa kết nối được Supabase: '+(e.message||e)+'. Em vẫn có thể vào làng chơi thử; hãy kiểm tra cấu hình Supabase sau.')}
}
async function register(e){
 e.preventDefault();text('auth-error','');if(!client)return;
 const name=norm($('auth-name')?.value),classId=$('auth-class')?.value,style=$('auth-style')?.value||'builder';
 if(name.length<2||!classId){text('auth-error','Vui lòng nhập họ tên và chọn lớp.');return}
 const btn=$('auth-submit');if(btn){btn.disabled=true;btn.textContent='Đang xử lý...'}
 try{
  if(!$('auth-recovery-wrap').hidden){
   const {data,error}=await client.rpc('recover_student',{p_display_name:name,p_class_id:classId,p_recovery_code:String($('auth-recovery').value||'').trim().toUpperCase()});if(error)throw error;
   profile=data;ready=true;show('auth-screen',false);setHud();
   const fresh=await client.rpc('rotate_recovery_code');if(!fresh.error&&fresh.data){pendingRecoveryCode=fresh.data;pendingRecoveryNote='Đã khôi phục nhân vật. Đây là mã khôi phục mới; mã cũ không còn hiệu lực.';}if(!profile.avatar)showAvatarSetup();else if(pendingRecoveryCode){const code=pendingRecoveryCode,note=pendingRecoveryNote;pendingRecoveryCode='';pendingRecoveryNote='';codeScreen(code,note);}
  }else{
   const recovery=code(),{data,error}=await client.rpc('create_student',{p_display_name:name,p_class_id:classId,p_play_style:style,p_recovery_code:recovery});
   if(error){if(String(error.message).includes('WQ_NAME_EXISTS')){show('auth-recovery-wrap',true);$('auth-recovery')?.focus();btn.textContent='Khôi phục nhân vật';text('auth-error','Tên này đã có trong lớp. Nhập mã khôi phục 6 ký tự để vào đúng nhân vật.');return}throw error}
   profile=data;ready=true;show('auth-screen',false);setHud();pendingRecoveryCode=recovery;pendingRecoveryNote='Nhân vật đã được tạo. Hãy lưu mã này trước khi vào làng; máy chủ chỉ lưu mã dạng hash.';showAvatarSetup();
  }
 }catch(err){const m=String(err.message||err);text('auth-error',m.includes('WQ_RECOVERY_RATE_LIMIT')?'Bạn đã thử quá nhiều lần. Hãy đợi 15 phút.':m.includes('WQ_RECOVERY_INVALID')?'Mã khôi phục chưa đúng. Hãy kiểm tra lại.':'Không thể lưu nhân vật: '+m)}
 finally{if(btn){btn.disabled=false;if($('auth-recovery-wrap').hidden)btn.textContent='Tạo nhân vật & vào làng';else btn.textContent='Khôi phục nhân vật'}}
}
function renderQuestion(){
 const q=questions[qi];if(!q)return;text('quiz-step','CÂU '+(qi+1)+' / '+questions.length);text('quiz-prompt',q.prompt);text('quiz-hint',q.hint_vi||'');text('quiz-npc',npcName);
 const box=$('quiz-options');box.replaceChildren();selected='';show('quiz-answer-wrap',q.type!=='multiple_choice');show('quiz-submit',true);show('quiz-next',false);show('quiz-feedback',false);
 if($('quiz-answer')){$('quiz-answer').value='';$('quiz-answer').disabled=false}
 if(q.type==='multiple_choice')(q.options||[]).forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.className='quiz-option';b.textContent=String.fromCharCode(65+i)+'. '+v;b.onclick=()=>{selected=v;box.querySelectorAll('button').forEach(x=>x.classList.toggle('selected',x===b))};box.append(b)})
}
async function submitAnswer(){
 const q=questions[qi];if(!q)return;const answer=q.type==='multiple_choice'?selected:norm($('quiz-answer')?.value);
 if(!answer){text('quiz-feedback-text','Hãy chọn hoặc nhập câu trả lời trước.');show('quiz-feedback',true);return}
 show('quiz-submit',false);$('quiz-options')?.querySelectorAll('button').forEach(b=>b.disabled=true);if($('quiz-answer'))$('quiz-answer').disabled=true;
 try{const {data,error}=await client.rpc('submit_answer',{p_session_id:sessionId,p_question_id:q.id,p_answer:answer});if(error)throw error;
 text('quiz-result-title',data.is_correct?'Chính xác!':'Chưa chính xác');text('quiz-feedback-text','Đáp án: '+data.correct_answer+'. '+data.explanation);text('quiz-reward',data.is_correct?(data.coins_awarded>0?'+'+data.coins_awarded+' coins': 'Bạn đã đạt giới hạn 300 coins hôm nay.'):'Câu này đã được thêm vào hàng đợi ôn tập.');text('coin-balance',data.wallet_coins);show('quiz-feedback',true);show('quiz-next',true);refreshWallet();
 }catch(err){text('quiz-result-title','Không gửi được câu trả lời');text('quiz-feedback-text',err.message||String(err));text('quiz-reward','');show('quiz-feedback',true);show('quiz-next',true)}
}
async function nextQuestion(){if(qi<questions.length-1){qi++;renderQuestion()}else{show('quiz-dialog',false);toast('Hoàn thành thử thách!');if(currentNpcKey&&client&&ready){try{const {data,error}=await client.rpc('discover_npc',{p_npc_key:currentNpcKey});if(error)throw error;if(data?.is_new){toast(data.bonus_coins>0?'Khám phá NPC mới! +'+data.bonus_coins+' coins':'Đã khám phá NPC mới!');text('coin-balance',data.wallet_coins);window.dispatchEvent(new CustomEvent('wq-npc-discovered'))}}catch(e){console.warn('NPC discovery not recorded',e)}}refreshWallet()}}
async function openNpcQuiz(topic,name,npcKey,personality){
 if(!ready||!client){text('dialog-title',name||'NPC');text('dialog-text','Chế độ xem thử chưa lưu tiến trình. Cần cấu hình Supabase để làm quiz và nhận coin.');show('dialog',true);return}
 npcName=name||topic;currentNpcKey=npcKey||'';
 try{const result=npcKey?await client.rpc('get_npc_quiz',{p_npc_key:npcKey}):await client.rpc('get_quiz',{p_npc_topic:topic});const {data,error}=result;if(error)throw error;
  if(!data.questions?.length){text('dialog-title',topic==='REVIEW'?'Cú giáo viên':'Chưa có câu đến hạn');text('dialog-text',topic==='REVIEW'?'Hiện chưa có câu đến hạn ôn tập. Hãy quay lại sau nhé!':'Chủ đề này chưa có câu hỏi.');text('dialog-topic',name||topic);show('dialog',true);return}
  sessionId=data.session_id;questions=data.questions;qi=0;text('quiz-title',topic==='REVIEW'?'Ôn tập cùng Cú giáo viên':'Thử thách từ vựng');text('quiz-topic',topic.toUpperCase()+(personality?' · '+personality:''));renderQuestion();show('quiz-dialog',true)
 }catch(err){toast('Không mở được quiz: '+(err.message||String(err)))}
}
async function rotateCode(){if(!ready||!client)return;const b=$('profile-open');if(b)b.disabled=true;try{const {data,error}=await client.rpc('rotate_recovery_code');if(error)throw error;codeScreen(data,'Đây là mã mới. Mã cũ đã bị vô hiệu hóa. Hãy lưu mã này ở nơi an toàn.')}catch(e){toast('Không tạo được mã: '+e.message)}finally{if(b)b.disabled=false}}
function fillAvatarHair(){const g=$('avatar-gender')?.value||'male',s=$('avatar-hair');if(!s)return;const a=g==='female'?[['ponytail','Tóc buộc cao'],['long','Tóc dài'],['bob','Tóc bob']]:[['short','Tóc ngắn'],['spiky','Tóc dựng'],['side','Tóc rẽ ngôi']];s.replaceChildren();a.forEach(([v,n])=>{const o=document.createElement('option');o.value=v;o.textContent=n;s.append(o)});}
function avatarChoice(){const gender=$('avatar-gender')?.value||'male';return {gender,hair:$('avatar-hair')?.value||(gender==='female'?'ponytail':'short'),glasses:$('avatar-glasses')?.value||'round',outfit:$('avatar-outfit')?.value||'starter',starter_claimed:true};}
function previewAvatar(){const c=$('avatar-preview'),x=c?.getContext('2d');if(!c||!x||!window.WQAvatarRenderer)return;const s=window.WQAvatarRenderer.draw(avatarChoice());x.clearRect(0,0,c.width,c.height);x.imageSmoothingEnabled=false;x.fillStyle='#e8efdc';x.fillRect(0,0,c.width,c.height);x.drawImage(s,28,12,64,80);const choice=avatarChoice(),names={starter:'Bộ thám hiểm',scholar:'Bộ học giả',inventor:'Bộ nhà phát minh'};text('avatar-outfit-name',(names[choice.outfit]||'Bộ thám hiểm')+(choice.gender==='female'?' nữ':' nam'));}
function showAvatarSetup(){fillAvatarHair();$('avatar-glasses').value='round';if($('avatar-outfit'))$('avatar-outfit').value='starter';previewAvatar();show('avatar-screen',true);}
async function saveAvatar(){const a=avatarChoice(),btn=$('avatar-save');text('avatar-error','');if(btn){btn.disabled=true;btn.textContent='Đang lưu...'}try{if(ready&&client){const {data,error}=await client.rpc('save_student_avatar',{p_gender:a.gender,p_hair:a.hair,p_glasses:a.glasses,p_outfit:a.outfit});if(error)throw error;profile.avatar=data;}else{try{localStorage.setItem('wq_demo_avatar',JSON.stringify(a))}catch{}}window.WordQuestAvatar=a;window.dispatchEvent(new CustomEvent('wq-avatar-updated',{detail:a}));show('avatar-screen',false);if(pendingRecoveryCode){const code=pendingRecoveryCode,note=pendingRecoveryNote;pendingRecoveryCode='';pendingRecoveryNote='';codeScreen(code,note);}else toast('Nhân vật đã sẵn sàng. Chúc em khám phá vui vẻ!')}catch(e){text('avatar-error','Không lưu được diện mạo: '+(e.message||String(e)));}finally{if(btn){btn.disabled=false;btn.textContent='Xác nhận nhân vật & vào game'}}}
function setup(){
 $('auth-form')?.addEventListener('submit',register);
 $('demo-mode')?.addEventListener('click',enterDemo);
 $('code-close')?.addEventListener('click',()=>{show('code-screen',false);if(ready&&!profile?.avatar)showAvatarSetup();});$('avatar-gender')?.addEventListener('change',()=>{fillAvatarHair();previewAvatar();});$('avatar-outfit')?.addEventListener('change',previewAvatar);$('avatar-hair')?.addEventListener('change',previewAvatar);$('avatar-glasses')?.addEventListener('change',previewAvatar);$('avatar-save')?.addEventListener('click',saveAvatar);
 $('profile-open')?.addEventListener('click',rotateCode);
 $('quiz-submit')?.addEventListener('click',submitAnswer);$('quiz-next')?.addEventListener('click',nextQuestion);$('quiz-close')?.addEventListener('click',()=>show('quiz-dialog',false));
 $('dialog-close')?.addEventListener('click',()=>show('dialog',false));$('dialog-continue')?.addEventListener('click',()=>show('dialog',false));
}
setup();window.WordQuestBackend={init:initialize,isReady:()=>ready,openNpcQuiz,refreshWallet,getProfile:()=>profile,getNpcCollection:async()=>{if(!client||!ready)throw new Error('Cần đăng nhập để xem bộ sưu tập.');const {data,error}=await client.rpc('get_npc_collection');if(error)throw error;return data;},recordZoneVisit:async(key)=>{if(!client||!ready)return false;const {data,error}=await client.rpc('record_zone_visit',{p_zone_key:key});if(error)throw error;return data;},getUnlockedZones:async()=>{if(!client||!ready)return ['market_town'];const {data,error}=await client.rpc('get_unlocked_zones');if(error)throw error;return data||[];},getCosmetics:async()=>{if(!client||!ready)throw new Error('Cần đăng nhập để mở cửa hàng.');const [catalog,owned,wallet]=await Promise.all([client.from('items').select('id,name,category,price,metadata').eq('is_active',true).in('category',['outfit','hair_color','glasses_style']).order('price'),client.from('inventory').select('item_id').eq('user_id',profile.id),client.from('wallets').select('coins').eq('user_id',profile.id).single()]);if(catalog.error)throw catalog.error;if(owned.error)throw owned.error;if(wallet.error)throw wallet.error;return {items:catalog.data||[],owned:(owned.data||[]).map(x=>x.item_id),coins:wallet.data.coins,avatar:profile.avatar||{}};},purchaseCosmetic:async(id)=>{if(!client||!ready)throw new Error('Cần đăng nhập để mua vật phẩm.');const {data,error}=await client.rpc('purchase_cosmetic',{p_item_id:id});if(error)throw error;await refreshWallet();return data;},equipCosmetic:async(id)=>{if(!client||!ready)throw new Error('Cần đăng nhập để đổi trang phục.');const {data,error}=await client.rpc('equip_cosmetic',{p_item_id:id});if(error)throw error;profile.avatar=data;window.WordQuestAvatar=data;window.dispatchEvent(new CustomEvent('wq-avatar-updated',{detail:data}));return data;}};
window.WordQuestReady=initialize();
})();