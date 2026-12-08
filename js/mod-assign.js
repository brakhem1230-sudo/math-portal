/* Timed assignment runner: autosave, countdown, auto-submit, up to 3 attempts, marked script with solutions and topics to revise. */
MODS.assign={name:'Assignment',em:'📋',color:'#c9f0ff',desc:'Timed assignment. 3 attempts.',
run:function(r,G){
var A=ASSIGN[G],TR=A.tries||3,NAME=store.get('mp_name')||'',K='mp_as_'+A.id+'_'+store.get('mp_id'),items=[],pn=A.pn,iv,MAX=A.min*60000,said={};
A.sections.forEach(function(s){s.items.forEach(function(x){x.i=items.length;items.push(x)})});
function J(k){try{return JSON.parse(store.get(K+k))}catch(e){return null}}
var tries=J('_r');tries=Array.isArray(tries)?tries:(tries?[tries]:[]);
var ans=J('_a')||{},start=+store.get(K+'_s')||0;
function secMax(s){return s.items.reduce(function(a,b){return a+b.m},0)}
var TOTAL=A.sections.reduce(function(a,s){return a+secMax(s)},0);
function ok(x,v){if(v===''||v==null)return false;
 switch(x.k){case'mc':case'sel':return+v===x.a;case'num':return Math.abs(pn(v)-x.a)<1e-9;case'rx':return x.a.test(String(v).trim());
 case'set':var n=(String(v).match(/\d+/g)||[]).map(Number).filter(function(a,i,z){return z.indexOf(a)===i}).sort(function(a,b){return a-b});return n.join()===x.a.join();
 case'pf':var s=String(v).split('=').pop().replace(/(\d+)\s*\^\s*(\d+)/g,function(m,b,e){return Array(+e+1).join(b+' ')});var p=(s.match(/\d+/g)||[]).map(Number).sort(function(a,b){return a-b});return p.join()===x.a.join();
 case'fn':return!!x.a(String(v).trim())}return false}
function read(){var o={};items.forEach(function(x){var v='';if(x.k==='mc'){var c=r.querySelector('input[name=q'+x.i+']:checked');v=c?c.value:''}else{var e=r.querySelector('#q'+x.i);v=e?e.value:''}if(v!=='')o[x.i]=v});return o}
function secs(a){return A.sections.map(function(s){return s.items.reduce(function(t,x){return t+(ok(x,a[x.i])?x.m:0)},0)})}
function best(){return tries.reduce(function(m,t){return Math.max(m,t.t)},0)}
function fmt(x){return String(Number(x).toLocaleString('en-US',{maximumFractionDigits:2})).replace('-','−')}
function shown(x,v){if(v===''||v==null)return'<i>No answer</i>';if(x.k==='mc')return'<b>'+'abcd'[+v]+'.</b> '+F(x.o[+v]);if(x.k==='sel')return esc(x.o[+v]);return esc(v)}
function right(x){if(x.ds)return F(x.ds);if(x.k==='mc')return'<b>'+'abcd'[x.a]+'.</b> '+F(x.o[x.a]);if(x.k==='sel')return esc(x.o[x.a]);if(x.k==='num')return fmt(x.a);if(x.k==='pf')return x.a.join(' × ');if(x.k==='set')return x.a.join(', ');return''}
function landing(){var n=tries.length;
 r.innerHTML='<div class="card" style="background:#c9f0ff"><h1>📋 '+A.title+'</h1><p><b>'+A.cls+' · Numeracy</b></p><ul><li>Time: <b>'+A.min+' minutes</b> for each attempt. The clock starts when you press Start.</li><li>Total: <b>'+TOTAL+' marks</b>. Answers only, no working.</li><li>You get <b>'+TR+' attempts</b>. After each one you see your marked script, the solutions to what you missed, and topics to read.</li><li>Answers save as you go. When time ends, they are sent in automatically.</li></ul>'+
 (n?'<h2>Your attempts</h2><div style="overflow-x:auto"><table><thead><tr><th>Attempt</th><th>Score</th><th>Date</th><th></th></tr></thead><tbody>'+tries.map(function(t,i){return'<tr><td>'+(i+1)+'</td><td><b>'+t.t+' / '+t.max+'</b></td><td>'+esc(t.at)+'</td><td><button class="btn w sm" data-v="'+i+'" type="button">View marked script</button></td></tr>'}).join('')+'</tbody></table></div><p>Best score: <b>'+best()+' / '+TOTAL+'</b></p>':'')+
 (n<TR?'<p><button class="btn p" id="go" type="button">Start attempt '+(n+1)+' of '+TR+' 🚀</button></p>':'<p><b>You have used all '+TR+' attempts.</b> Well done for finishing!</p>')+'<p><a class="btn w" href="#/">🏠 Home</a></p></div>';
 [].forEach.call(r.querySelectorAll('[data-v]'),function(b){b.onclick=function(){showRes(+b.dataset.v)}});
 var g=r.querySelector('#go');if(g)g.onclick=function(){start=Date.now();ans={};store.set(K+'_s',String(start));store.set(K+'_a','{}');said={};track('assign_start',A.id,{a:n+1});exam()}}
function exam(){var h='<h1>📋 '+A.title+'</h1><p>Name: <b>'+esc(NAME)+'</b> · <span class="badge">Attempt '+(tries.length+1)+' of '+TR+'</span></p>';
 A.sections.forEach(function(s){h+='<section class="card"><h2>'+s.t+' ('+secMax(s)+' marks)</h2><p>'+s.p+'</p>';var last='',n=0;
  s.items.forEach(function(x){n++;if(x.g&&x.g!==last){h+='<h3>'+F(x.g)+'</h3>';last=x.g}var q=(s.num?'<b>'+n+'.</b> ':'')+F(x.q);
   if(x.k==='mc')h+='<fieldset class="mcq"><legend>'+q+'</legend>'+x.o.map(function(o,k){return'<label><input type="radio" name="q'+x.i+'" value="'+k+'"><span><b>'+'abcd'[k]+'.</b> '+F(o)+'</span></label>'}).join('')+'</fieldset>';
   else if(x.k==='sel')h+='<p><label for="q'+x.i+'">'+q+'</label><select id="q'+x.i+'"><option value="">Choose…</option>'+x.o.map(function(o,k){return'<option value="'+k+'">'+esc(o)+'</option>'}).join('')+'</select></p>';
   else h+='<p><label for="q'+x.i+'">'+q+'</label><input id="q'+x.i+'" type="text" autocomplete="off" placeholder="'+esc(x.ph)+'"></p>'});
  h+='</section>'});
 r.innerHTML=h+'<div style="height:100px"></div><div id="cf"></div><div class="tbar noprint" id="bar"><span id="tl" role="timer">⏱️ …</span><span id="lv" aria-live="polite" style="position:absolute;left:-9999px"></span><button class="btn p" id="sb" type="button">Submit</button></div>';
 Object.keys(ans).forEach(function(i){var x=items[i];if(!x)return;if(x.k==='mc'){var c=r.querySelector('input[name=q'+i+'][value="'+ans[i]+'"]');if(c)c.checked=true}else{var e=r.querySelector('#q'+i);if(e)e.value=ans[i]}});
 function save(){ans=read();store.set(K+'_a',JSON.stringify(ans))}
 r.addEventListener('input',save);r.addEventListener('change',save);
 r.querySelector('#sb').onclick=function(){save();var un=items.length-Object.keys(ans).length;
  r.querySelector('#cf').innerHTML='<div class="card cfm"><p><b>'+(un?'You have '+un+' unanswered. ':'')+'Submit now?</b> You cannot change answers after this.</p><button class="btn p" id="y" type="button">Yes, submit</button> <button class="btn w" id="n" type="button">Keep working</button></div>';
  r.querySelector('#y').onclick=function(){submit(false)};r.querySelector('#n').onclick=function(){r.querySelector('#cf').innerHTML=''}};
 clearInterval(MODS.assign._iv);iv=MODS.assign._iv=setInterval(tick,1000);tick()}
function tick(){var tl=document.getElementById('tl');if(!tl){clearInterval(iv);return}var left=MAX-(Date.now()-start);
 if(left<=0){clearInterval(iv);submit(true);return}
 var m=Math.floor(left/60000),s=Math.floor(left/1000)%60;tl.textContent='⏱️ '+m+':'+('0'+s).slice(-2)+' left';
 if(left<600000)document.getElementById('bar').classList.add('low');
 [[600000,'10 minutes left'],[300000,'5 minutes left'],[60000,'1 minute left']].forEach(function(t){if(left<=t[0]&&!said[t[0]]){said[t[0]]=1;document.getElementById('lv').textContent=t[1]}})}
function submit(auto){clearInterval(iv);if(document.getElementById('tl'))ans=read();
 var sc=secs(ans),tot=sc.reduce(function(a,b){return a+b},0),res={n:NAME,g:G,s:sc,t:tot,max:TOTAL,at:new Date().toLocaleString(),used:Math.min(A.min,Math.round((Date.now()-start)/60000)),auto:auto,ans:ans};
 tries.push(res);store.set(K+'_r',JSON.stringify(tries));store.del(K+'_s');store.del(K+'_a');start=0;ans={};
 track('assign',A.id,{a:tries.length,s:sc,t:tot,max:TOTAL,used:res.used,auto:auto});showRes(tries.length-1)}
function review(res){var miss={},h='<h2>📝 Your marked script</h2><p>✅ correct · ❌ needs another look</p>';
 A.sections.forEach(function(s){h+='<h3>'+s.t+'</h3>';var n=0,last='';
  s.items.forEach(function(x){n++;var v=res.ans[x.i],lab=s.num?'Q'+n+'. ':'';if(x.g&&x.g!==last){h+='<h4>'+F(x.g)+'</h4>';last=x.g}
   if(ok(x,v))h+='<div class="rv ok">✅ <b>'+lab+'</b>'+(x.k==='mc'?'':F(x.q)+' ')+'Your answer: '+shown(x,v)+' <span class="badge">'+x.m+'/'+x.m+'</span></div>';
   else{if(x.t)miss[x.t]=(miss[x.t]||0)+1;
    h+='<div class="rv no">❌ <b>'+lab+'</b>'+F(x.q)+'<br>Your answer: '+shown(x,v)+'<br><b>Correct answer:</b> '+right(x)+(x.s?'<br><b>Solution:</b> '+F(x.s):'')+(x.t&&A.top[x.t]?'<br>📖 Revise: '+esc(A.top[x.t].n):'')+' <span class="badge">0/'+x.m+'</span></div>'}})});
 return{h:h,miss:miss}}
function showRes(i){var res=tries[i],pc=Math.round(res.t/res.max*100),rv=res.ans?review(res):null,left=TR-tries.length;
 var ks=rv?Object.keys(rv.miss).sort(function(a,b){return rv.miss[b]-rv.miss[a]}):[];
 r.innerHTML='<div class="card" style="background:#d9f6a0"><h1>'+(res.auto?'⏰ Time is up!':'🎉 Attempt '+(i+1)+' marked!')+'</h1><p><b>'+esc(res.n)+'</b> · Grade '+res.g+' · '+A.title+'</p><p style="font-size:2.4rem;font-weight:800;margin:6px 0">'+res.t+' / '+res.max+' <span class="badge">'+pc+'%</span></p>'+
 A.sections.map(function(s,k){return'<p style="margin:2px 0">'+s.t.split(' · ')[0]+': <b>'+res.s[k]+' / '+secMax(s)+'</b></p>'}).join('')+
 '<p>'+(pc>=80?'Excellent work! 🌟':pc>=50?'Good effort! Read the solutions below and you will climb higher. 💪':'Thanks for trying! The solutions below will help you grow. 💜')+'</p><p>Attempt '+(i+1)+' of '+TR+' · '+esc(res.at)+' · Time used: '+res.used+' min · Best score: <b>'+best()+' / '+TOTAL+'</b></p><p class="chips"><button class="btn y" id="at" type="button">📋 My attempts</button>'+(left>0?'<button class="btn p" id="nx" type="button">Start attempt '+(tries.length+1)+'</button>':'')+'<a class="btn w" href="#/">🏠 Home</a></p></div>'+
 (rv?'<div class="card" style="background:#e1d2ff"><h2>📖 Topics to go and read</h2>'+(ks.length?'<ul>'+ks.map(function(k){var t=A.top[k];return'<li><b>'+esc(t.n)+'</b> · '+rv.miss[k]+' question'+(rv.miss[k]>1?'s':'')+' missed '+(t.h?'<a class="btn g sm" href="#/m/hub/'+t.h+'">Open lesson</a>':'<span class="badge">Ask your teacher for notes</span>')+'</li>'}).join('')+'</ul>':'<p>Nothing to revise. Great work! 🌟</p>')+'</div>'+rv.h:'');
 r.querySelector('#at').onclick=landing;var nx=r.querySelector('#nx');if(nx)nx.onclick=function(){landing();var g=r.querySelector('#go');if(g)g.click()};window.scrollTo(0,0)}
if(start){if(Date.now()-start>=MAX)submit(true);else exam()}else landing()}};
