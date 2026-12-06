/* Timed assignment runner: autosaves answers, countdown, auto-submit, shows score only (never answers). */
MODS.assign={name:'Assignment',em:'📋',color:'#c9f0ff',desc:'Timed assignment. Answers only.',
run:function(r,G){
var A=ASSIGN[G],NAME=store.get('mp_name')||'',K='mp_as_'+A.id+'_'+NAME.toLowerCase().replace(/[^a-z0-9]/g,''),items=[],pn=A.pn,iv;
A.sections.forEach(function(s){s.items.forEach(function(x){x.i=items.length;items.push(x)})});
function J(k){try{return JSON.parse(store.get(K+k))}catch(e){return null}}
var ans=J('_a')||{},start=+store.get(K+'_s')||0,res=J('_r'),MAX=A.min*60000;
function secMax(s){return s.items.reduce(function(a,b){return a+b.m},0)}
function ok(x,v){if(v===''||v==null)return false;
 switch(x.k){case'mc':case'sel':return+v===x.a;case'num':return Math.abs(pn(v)-x.a)<1e-9;case'rx':return x.a.test(String(v).trim());
 case'set':var n=(String(v).match(/\d+/g)||[]).map(Number).filter(function(a,i,z){return z.indexOf(a)===i}).sort(function(a,b){return a-b});return n.join()===x.a.join();
 case'pf':var s=String(v).split('=').pop().replace(/(\d+)\s*\^\s*(\d+)/g,function(m,b,e){return Array(+e+1).join(b+' ')});var p=(s.match(/\d+/g)||[]).map(Number).sort(function(a,b){return a-b});return p.join()===x.a.join();
 case'fn':return!!x.a(String(v).trim())}return false}
function read(){var o={};items.forEach(function(x){var v='';if(x.k==='mc'){var c=r.querySelector('input[name=q'+x.i+']:checked');v=c?c.value:''}else{var e=r.querySelector('#q'+x.i);v=e?e.value:''}if(v!=='')o[x.i]=v});return o}
function intro(){r.innerHTML='<div class="card" style="background:#c9f0ff"><h1>📋 '+A.title+'</h1><p><b>'+A.cls+' · Numeracy</b></p><ul><li>Time: <b>'+A.min+' minutes</b>. The clock starts when you press Start.</li><li>Total: <b>'+A.sections.reduce(function(a,s){return a+secMax(s)},0)+' marks</b>. Answers only. No space for working.</li><li>Your answers save as you go. You can submit once.</li><li>When time ends, your answers are sent in automatically.</li><li>You will see your score. Correct answers are not shown.</li></ul><p><button class="btn p" id="go" type="button">Start 🚀</button></p></div>';
 r.querySelector('#go').onclick=function(){start=Date.now();store.set(K+'_s',String(start));track('assign_start',A.id,{});exam()}}
function exam(){var h='<h1>📋 '+A.title+'</h1><p>Name: <b>'+esc(NAME)+'</b></p>';
 A.sections.forEach(function(s){h+='<section class="card"><h2>'+s.t+' ('+secMax(s)+' marks)</h2><p>'+s.p+'</p>';var last='',n=0;
  s.items.forEach(function(x){n++;if(x.g&&x.g!==last){h+='<h3>'+F(x.g)+'</h3>';last=x.g}var q=(s.num?'<b>'+n+'.</b> ':'')+F(x.q);
   if(x.k==='mc')h+='<fieldset class="mcq"><legend>'+q+'</legend>'+x.o.map(function(o,k){return'<label><input type="radio" name="q'+x.i+'" value="'+k+'"><span><b>'+'abcd'[k]+'.</b> '+F(o)+'</span></label>'}).join('')+'</fieldset>';
   else if(x.k==='sel')h+='<p><label for="q'+x.i+'">'+q+'</label><select id="q'+x.i+'"><option value="">Choose…</option>'+x.o.map(function(o,k){return'<option value="'+k+'">'+esc(o)+'</option>'}).join('')+'</select></p>';
   else h+='<p><label for="q'+x.i+'">'+q+'</label><input id="q'+x.i+'" type="text" autocomplete="off" placeholder="'+esc(x.ph)+'"></p>'});
  h+='</section>'});
 r.innerHTML=h+'<div style="height:100px"></div><div id="cf"></div><div class="tbar noprint" id="bar"><span id="tl" role="timer">⏱️ …</span><span class="sr" id="lv" aria-live="polite" style="position:absolute;left:-9999px"></span><button class="btn p" id="sb" type="button">Submit</button></div>';
 Object.keys(ans).forEach(function(i){var x=items[i];if(!x)return;if(x.k==='mc'){var c=r.querySelector('input[name=q'+i+'][value="'+ans[i]+'"]');if(c)c.checked=true}else{var e=r.querySelector('#q'+i);if(e)e.value=ans[i]}});
 function save(){ans=read();store.set(K+'_a',JSON.stringify(ans))}
 r.addEventListener('input',save);r.addEventListener('change',save);
 r.querySelector('#sb').onclick=function(){save();var un=items.length-Object.keys(ans).length;
  r.querySelector('#cf').innerHTML='<div class="card cfm"><p><b>'+(un?'You have '+un+' unanswered. ':'')+'Submit now?</b> You cannot change answers after this.</p><button class="btn p" id="y" type="button">Yes, submit</button> <button class="btn w" id="n" type="button">Keep working</button></div>';
  r.querySelector('#y').onclick=function(){submit(false)};r.querySelector('#n').onclick=function(){r.querySelector('#cf').innerHTML=''}};
 clearInterval(MODS.assign._iv);iv=MODS.assign._iv=setInterval(tick,1000);tick()}
var said={};
function tick(){var tl=document.getElementById('tl');if(!tl){clearInterval(iv);return}var left=MAX-(Date.now()-start);
 if(left<=0){clearInterval(iv);submit(true);return}
 var m=Math.floor(left/60000),s=Math.floor(left/1000)%60;tl.textContent='⏱️ '+m+':'+('0'+s).slice(-2)+' left';
 if(left<600000)document.getElementById('bar').classList.add('low');
 [[600000,'10 minutes left'],[300000,'5 minutes left'],[60000,'1 minute left']].forEach(function(t){if(left<=t[0]&&!said[t[0]]){said[t[0]]=1;document.getElementById('lv').textContent=t[1]}})}
function submit(auto){clearInterval(iv);if(document.getElementById('tl'))ans=read();store.set(K+'_a',JSON.stringify(ans));
 var sc=A.sections.map(function(s){return s.items.reduce(function(a,x){return a+(ok(x,ans[x.i])?x.m:0)},0)});
 res={n:NAME,g:G,s:sc,t:sc.reduce(function(a,b){return a+b},0),max:A.sections.reduce(function(a,s){return a+secMax(s)},0),at:new Date().toLocaleString(),used:Math.min(A.min,Math.round((Date.now()-start)/60000)),auto:auto};
 store.set(K+'_r',JSON.stringify(res));track('assign',A.id,{s:res.s,t:res.t,max:res.max,used:res.used,auto:auto});show()}
function show(){var pc=Math.round(res.t/res.max*100);
 r.innerHTML='<div class="card" style="background:#d9f6a0"><h1>'+(res.auto?'⏰ Time is up!':'🎉 Submitted!')+'</h1>'+(res.auto?'<p>Your answers were sent in automatically.</p>':'')+'<p><b>'+esc(res.n)+'</b> · Grade '+res.g+' · '+A.title+'</p><p style="font-size:2.4rem;font-weight:800;margin:6px 0">'+res.t+' / '+res.max+' <span class="badge">'+pc+'%</span></p>'+
 A.sections.map(function(s,i){return'<p style="margin:2px 0">'+s.t.split(' · ')[0]+': <b>'+res.s[i]+' / '+secMax(s)+'</b></p>'}).join('')+
 '<p>'+(pc>=80?'Excellent work! 🌟':pc>=50?'Good effort! Keep practising to climb higher. 💪':'Thanks for trying! Practise a little each day and you will grow. 💜')+'</p><p>Submitted: '+esc(res.at)+' · Time used: '+res.used+' min</p><p class="hint">Show this screen to your teacher. Correct answers are not shown.</p><p class="chips"><a class="btn w" href="#/">🏠 Home</a><a class="btn p" href="#/m/quiz">📝 Practise with quizzes</a></p></div>'}
if(res)show();else if(start){if(Date.now()-start>=MAX)submit(true);else exam()}else intro()}};
