/* Original Web Audio sound design for standalone vocabulary games. */
(function(){
"use strict";
const music=window.OriginalGameMusic,tag=document.currentScript.dataset.game;
let ctx,bus,enabled=true,voiceCount=0,duckTimer=0,last=new Map();
try{enabled=localStorage.getItem("VOCABULARY_SFX_ENABLED_V2")!=="false"}catch(e){}
function setup(){try{if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;ctx=new C();bus=ctx.createGain();bus.gain.value=.45;bus.connect(ctx.destination)}if(ctx.state==="suspended")ctx.resume().catch(()=>{});return true}catch(e){return false}}
function tone(f,to,d,v,type="triangle",delay=0){if(!enabled||document.hidden||voiceCount>=14||!ctx||!bus||ctx.state!=="running")return;const at=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();voiceCount++;o.type=type;o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(Math.max(30,to),at+d);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(v,at+.008);g.gain.exponentialRampToValueAtTime(.0001,at+d);o.connect(g);g.connect(bus);o.onended=()=>{voiceCount--;o.disconnect();g.disconnect()};o.start(at);o.stop(at+d+.02)}
function play(id,type=""){if(!enabled||document.hidden||!ctx||ctx.state!=="running")return;const key=id+type,now=performance.now(),limit=id==="shot"?95:id==="hit"?80:140;if(now-(last.get(key)||-1000)<limit)return;last.set(key,now);
 if(id==="shot"){const map={quill:[1200,380,.09,.055,"triangle"],spell:[520,980,.16,.07,"sine"],echo:[130,44,.19,.09,"triangle"],ice:[1500,620,.12,.05,"sine"],fire:[240,65,.16,.08,"sawtooth"]};tone(...(map[type]||[500,130,.12,.07,"triangle"]));}
 else if(id==="hit"){tone(type==="ice"?1200:180, type==="ice"?480:65,.09,.055,"triangle");}
 else if(id==="kill"){tone(440,650,.12,.07);tone(660,880,.16,.055,"sine",.075)}
 else if(id==="hurt"){tone(160,60,.2,.09,"triangle")}
 else if(id==="critical"){tone(180,60,.27,.11,"triangle");tone(820,1800,.22,.07,"sine",.04)}
 else if(id==="wave"||id==="build"||id==="correct"){[523,659,784].forEach((f,i)=>tone(f,f,.2,.065,"triangle",i*.075))}
 else if(id==="wrong"){tone(240,110,.18,.06,"triangle")}
 else if(id==="click"){tone(740,450,.045,.035,"sine")}
}
function duck(){clearTimeout(duckTimer);music?.duck(true);if(bus&&ctx)bus.gain.setTargetAtTime(.055,ctx.currentTime,.025);duckTimer=setTimeout(restore,4500)}
function restore(){clearTimeout(duckTimer);music?.duck(false);if(bus&&ctx)bus.gain.setTargetAtTime(.45,ctx.currentTime,.08)}
function enable(v){enabled=!!v;try{localStorage.setItem("VOCABULARY_SFX_ENABLED_V2",String(enabled))}catch(e){}}
window.LexGameAudio={play,duck,restore,enable};
function begin(e){if(e?.target?.closest?.(".lex-audio-toggle"))return;setup();music?.start(tag)}
document.addEventListener("pointerdown",begin,{passive:true});document.addEventListener("keydown",begin);
function controls(){const panel=document.createElement("div");panel.style.cssText="position:fixed;bottom:12px;left:12px;display:flex;gap:6px;z-index:1200";const make=(label,handler)=>{const b=document.createElement("button");b.type="button";b.className="lex-audio-toggle";b.style.cssText="padding:7px 10px;border:1px solid #827D99;border-radius:9px;background:#28264B;color:white;font:700 12px system-ui;cursor:pointer";b.onclick=handler;panel.append(b);return b};let m=make("",()=>{music?.setEnabled(!music.isEnabled());if(music.isEnabled())music.start(tag);refresh()});let s=make("",()=>{enable(!enabled);setup();refresh()});function refresh(){m.textContent=music?.isEnabled()?"♫ Nhạc: Bật":"♫ Nhạc: Tắt";s.textContent=enabled?"🔊 SFX: Bật":"🔇 SFX: Tắt";m.setAttribute("aria-pressed",String(!!music?.isEnabled()));s.setAttribute("aria-pressed",String(enabled))}refresh();document.body.append(panel)}
if(!document.querySelector(".music-toggle")&&tag!=="guardians")controls();
document.addEventListener("visibilitychange",()=>{if(document.hidden){music?.duck(true);if(ctx)ctx.suspend().catch(()=>{})}else{restore();if(ctx)ctx.resume().catch(()=>{})}});
window.addEventListener("pagehide",()=>{music?.stop();if(ctx)ctx.suspend().catch(()=>{})});
})();
