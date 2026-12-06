MODS.coach={name:'Socratic Homework Coach',em:'🧠',color:'#e1d2ff',desc:'Stuck? Get hints one step at a time. Never the answer.',
run:function(r,t,topics){var H=['Hint 1 · What is the goal?','Hint 2 · Think about this','Hint 3 · The method','Hint 4 · Your first step'];
r.innerHTML='<div class="card"><p>Tell me where you are stuck. I will guide you with hints. I never give final answers, so the thinking stays yours. 💜</p><label for="tx">Where are you stuck?</label><textarea id="tx" rows="3" placeholder="Example: I do not know how to start"></textarea><p><button class="btn p" id="go" type="button">Coach me</button></p></div><div id="out" aria-live="polite"></div>';
var out=r.querySelector('#out'),tx=r.querySelector('#tx');
function hits(tp,s){return(tp.coach.k||[]).filter(function(k){return s.indexOf(k)>-1}).length}
function ladder(){var n=0;out.innerHTML='<div class="card"><h2>Your hint ladder</h2><div id="hl"></div><p><button class="btn y" id="mh" type="button">Give me another hint</button></p></div>';
 var b=out.querySelector('#mh');b.onclick=function(){out.querySelector('#hl').insertAdjacentHTML('beforeend','<div class="hint"><b>'+H[n]+'</b><br>'+F(t.coach.h[n])+'</div>');n++;track('coach',t.id,{n:n});
  if(n>=4){b.outerHTML='<p><b>Now it is your turn!</b> Try the next step yourself. If you are still stuck, show your work to your teacher.</p>'}};b.click()}
r.querySelector('#go').onclick=function(){var s=tx.value.trim().toLowerCase();
 if(!s){out.innerHTML='<div class="hint">Type a sentence about where you are stuck, then press Coach me.</div>';tx.focus();return}
 var note=/answer|solve (it|this)|do it for me|just tell|tell me what/.test(s)?'<div class="hint">I do not give final answers, but I can walk you through the method. 😊</div>':'';
 if(hits(t,s)>0){ladder();out.insertAdjacentHTML('afterbegin',note);return}
 var alt=topics.filter(function(x){return x!==t&&hits(x,s)>0}).sort(function(a,b){return hits(b,s)-hits(a,s)})[0];
 out.innerHTML=note+'<div class="card"><p>I could not match that to <b>'+F(t.title)+'</b>. Pick the closest topic and I will coach you through the method.</p><p class="chips">'+(alt?'<a class="btn g" href="#/m/coach/'+alt.id+'">That sounds like: '+F(alt.title)+'</a>':'')+'<button class="btn p" id="an" type="button">Coach me on '+F(t.title)+' anyway</button></p></div>';
 out.querySelector('#an').onclick=ladder}}};
