/* Shared helpers: storage, math formatting, data builders, session results, confetti */
window.MATH_DATA=window.MATH_DATA||{};
window.MODS={};
window.SESS={quiz:[],cards:[],spot:[]};
var store={
  get:function(k){try{var v=localStorage.getItem(k);if(v!==null)return v}catch(e){}try{var o=JSON.parse(window.name||'{}');return o[k]===undefined?null:o[k]}catch(e){return null}},
  set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}try{var o=JSON.parse(window.name||'{}');o[k]=v;window.name=JSON.stringify(o)}catch(e){}},
  del:function(k){try{localStorage.removeItem(k)}catch(e){}try{var o=JSON.parse(window.name||'{}');delete o[k];window.name=JSON.stringify(o)}catch(e){}}
};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
/* Math/text format: **bold**, [num|den] fraction, ^{sup}, _{sub}, sqrt{x} */
function F(s){s=esc(s);
  s=s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
  s=s.replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>');
  s=s.replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>').replace(/_\{([^}]*)\}/g,'<sub>$1</sub>');
  s=s.replace(/sqrt\{([^}]*)\}/g,'<span class="rad">&radic;<span class="rr">$1</span></span>');
  return s}
/* Data builders keep grade files compact. Q wrong options: [text, misconception label, why it is tempting/wrong] */
function Q(l,q,c,e,w1,w2,w3){return{l:l,q:q,c:c,e:e,w:[w1,w2,w3]}}
function T(id,title,em,rv,lesson,cards,quiz,spot,coach,project){return{id:id,title:title,em:em,rv:rv,lesson:lesson,cards:cards,quiz:quiz,spot:spot,coach:coach,project:project}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function burst(el){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var r=el.getBoundingClientRect(),em=['⭐','✨','🎉','💥'];
  for(var i=0;i<12;i++){var s=document.createElement('span');s.className='pop';s.textContent=em[i%4];s.setAttribute('aria-hidden','true');
    s.style.left=(r.left+r.width/2)+'px';s.style.top=(r.top+r.height/2)+'px';
    s.style.setProperty('--dx',(Math.random()*240-120)+'px');s.style.setProperty('--dy',(Math.random()*-160-20)+'px');
    document.body.appendChild(s);setTimeout(function(x){return function(){x.remove()}}(s),950)}}
var RV='<span class="badge rv">[Needs teacher review]</span>';
/* Session + progress tracking. Events go to the teacher's Google Sheet. Does nothing without a config URL and a signed-in student. */
function logout(){['mp_name','mp_grade','mp_id','mp_tok','mp_cls'].forEach(function(k){store.del(k)})}
function track(type,topic,data){try{var u=window.MP_CONFIG&&MP_CONFIG.url,id=store.get('mp_id'),tk=store.get('mp_tok');if(!u||!id||!tk)return;
 fetch(u,{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'log',id:id,tok:tk,type:type,topic:topic||'',data:data||{}})}).then(function(r){return r.json()}).then(function(j){if(j&&j.error==='session'){logout();location.replace('index.html')}}).catch(function(){})}catch(e){}}
