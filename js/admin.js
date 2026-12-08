/* Admin dashboard. The password is checked by the Google Apps Script, never in this file. */
(function(){
var URL_=(window.MP_CONFIG||{}).url,app=document.getElementById('app'),TT={},R=[],S={},pw='';
Object.keys(MATH_DATA).forEach(function(g){MATH_DATA[g].forEach(function(t){TT[t.id]=t.title})});
function pct(a,n){return n?Math.round(a/n*100)+'%':'–'}
function post(b){return fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)}).then(function(r){return r.json()})}
function login(msg){app.innerHTML='<div class="card" style="max-width:420px;margin:30px auto"><h1>Teacher login</h1><p>'+(URL_?'Enter your admin password.':'<b>Not set up yet.</b> Add your Apps Script URL to data/config.js (see ADMIN-SETUP.md).')+'</p><label for="pw">Password</label><input id="pw" type="password" autocomplete="current-password"><p id="m" role="alert" style="color:#b3261e;font-weight:800">'+esc(msg||'')+'</p><button class="btn p" id="go" type="button"'+(URL_?'':' disabled')+'>Open dashboard</button></div>';
 var go=document.getElementById('go');go.onclick=function(){pw=document.getElementById('pw').value;load()};document.getElementById('pw').onkeydown=function(e){if(e.key==='Enter')go.click()}}
function load(){app.insertAdjacentHTML('afterbegin','<p>Loading…</p>');
 post({action:'list',pw:pw}).then(function(j){if(!j.ok){var e=j.error;pw='';login(e==='denied'?'Wrong password.':e==='noroster'?'The Roster tab is missing in your Sheet. See ADMIN-SETUP.md.':'Something went wrong.');return}
  R=j.roster;S=agg(j.rows);dash()}).catch(function(){login('Could not reach the server. Check the URL and deployment settings.')})}
function blank(){return{last:0,visits:0,top:{},qa:0,qs:0,qn:0,cg:0,cn:0,sp:0,so:0,hints:0,ms:{},as:null,started:0,att:0,best:0,mis:{},tq:{},ev:[]}}
function agg(rs){var o={};rs.forEach(function(r){var d={};try{d=JSON.parse(r.d)}catch(e){}var s=o[r.i]||(o[r.i]=blank());
 var t=new Date(r.t).getTime();if(t>s.last)s.last=t;s.ev.push({t:t,y:r.y,p:r.p,d:d});
 switch(r.y){case'visit':s.visits++;break;case'open':s.top[r.p]=1;break;
  case'quiz':s.qa++;s.qs+=d.s;s.qn+=d.n;(d.mis||[]).forEach(function(m){s.mis[m]=(s.mis[m]||0)+1});var q=s.tq[r.p]||(s.tq[r.p]=[0,0]);q[0]+=d.s;q[1]+=d.n;break;
  case'cards':s.cg+=d.got;s.cn+=d.n;break;case'spot':s.sp++;if(d.ok)s.so++;break;case'coach':s.hints++;break;
  case'ms':s.ms[r.p]=d.done;break;case'assign_start':s.started=1;break;case'assign':s.as=d;s.att++;s.best=Math.max(s.best,d.t);break}});return o}
function st(r){return S[r.id]||blank()}
function ms(s){return Object.keys(s.ms).reduce(function(a,k){return a+s.ms[k]},0)}
function list(){var c=document.getElementById('fc').value,q=document.getElementById('fs').value.toLowerCase();
 return R.filter(function(r){return(!c||r.c===c)&&(!q||r.n.toLowerCase().indexOf(q)>-1||r.id.indexOf(q)>-1)}).sort(function(a,b){return st(b).last-st(a).last||a.n.localeCompare(b.n)})}
var H=['Name','ID','Class','PIN','Last active','Topics opened','Quizzes (avg)','Flashcards got it','Spot first try','Coach hints','Milestones done','Assignment'];
function line(r){var s=st(r),a=s.as;return[r.n,r.id,r.c,r.pin?'Set':'Not yet',s.last?new Date(s.last).toLocaleString():'',Object.keys(s.top).length,s.qa+' ('+pct(s.qs,s.qn)+')',pct(s.cg,s.cn),s.sp?pct(s.so,s.sp):'–',s.hints,ms(s),a?s.best+' / '+a.max+' ('+s.att+' of 3)':(s.started?'In progress':'–')]}
function dash(){var cl=R.map(function(r){return r.c}).filter(function(c,i,z){return z.indexOf(c)===i}).sort(),wk=R.filter(function(r){return Date.now()-st(r).last<6048e5}).length;
 app.innerHTML='<h1>Student progress</h1><p>'+R.length+' students · '+R.filter(function(r){return r.pin}).length+' have set a PIN · '+wk+' active in the last 7 days</p><div class="chips noprint"><select id="fc" style="width:auto" aria-label="Class"><option value="">All classes</option>'+cl.map(function(c){return'<option>'+esc(c)+'</option>'}).join('')+'</select><input id="fs" placeholder="Search name or ID" aria-label="Search name or ID" style="width:230px"><button class="btn y sm" id="rf" type="button">🔄 Refresh</button><button class="btn g sm" id="ex" type="button">⬇️ Export CSV</button><button class="btn w sm" id="lo" type="button">Log out</button></div><div class="card" style="overflow-x:auto"><table id="tb"></table></div><div id="dt"></div>';
 ['fc','fs'].forEach(function(i){document.getElementById(i).oninput=tbl});document.getElementById('rf').onclick=load;document.getElementById('ex').onclick=csv;document.getElementById('lo').onclick=function(){pw='';login()};tbl()}
function tbl(){document.getElementById('tb').innerHTML='<thead><tr>'+H.map(function(h){return'<th scope="col">'+h+'</th>'}).join('')+'<th scope="col">Reset</th></tr></thead><tbody>'+list().map(function(r){var l=line(r),on=Date.now()-st(r).last<600000;
  return'<tr><td><button class="btn w sm" data-d="'+esc(r.id)+'" type="button">'+(on?'🟢 ':'')+esc(l[0])+'</button></td>'+l.slice(1).map(function(c){return'<td>'+esc(c)+'</td>'}).join('')+'<td>'+(r.pin?'<button class="btn p sm" data-r="'+esc(r.id)+'" type="button">Reset PIN</button>':'')+'</td></tr>'}).join('')+'</tbody>';
 [].forEach.call(document.querySelectorAll('#tb button[data-d]'),function(b){b.onclick=function(){detail(R.filter(function(r){return r.id===b.dataset.d})[0])}});
 [].forEach.call(document.querySelectorAll('#tb button[data-r]'),function(b){b.onclick=function(){var r=R.filter(function(x){return x.id===b.dataset.r})[0];
  if(confirm('Reset the PIN for '+r.n+'? They will set a new one on their next login.'))post({action:'reset',pw:pw,id:r.id}).then(function(j){if(j.ok)load();else alert('Could not reset. Try again.')})}})}
function say(e){var d=e.d,t=TT[e.p]||e.p;switch(e.y){case'visit':return'Opened the portal';case'open':return'Opened '+t+' ('+d.m+')';case'quiz':return'Quiz: '+t+' '+d.s+'/'+d.n;case'cards':return'Flashcards: '+t+' got '+d.got+'/'+d.n;case'spot':return'Spot the Mistake: '+t+(d.ok?' (first try)':' (needed retries)');case'coach':return'Coach: '+d.n+' hint(s) on '+t;case'ms':return'Milestones: '+d.done+'/'+d.total+' on '+t;case'assign_start':return'Started assignment attempt '+(d.a||'?');case'assign':return'Assignment attempt '+(d.a||'?')+': '+d.t+'/'+d.max+(d.auto?' (time ran out)':'');default:return e.y}}
function detail(r){var s=st(r),w=Object.keys(s.tq).map(function(k){return[k,s.tq[k]]}).sort(function(a,b){return a[1][0]/a[1][1]-b[1][0]/b[1][1]}).slice(0,3),m=Object.keys(s.mis).sort(function(a,b){return s.mis[b]-s.mis[a]}).slice(0,5);
 document.getElementById('dt').innerHTML='<div class="card"><h2>'+esc(r.n)+' · '+esc(r.c)+' · ID '+esc(r.id)+'</h2><p><b>Weakest quiz topics:</b> '+(w.length?w.map(function(x){return esc(TT[x[0]]||x[0])+' ('+pct(x[1][0],x[1][1])+')'}).join(', '):'no quizzes yet')+'</p><p><b>Common misconceptions:</b> '+(m.length?m.map(function(x){return esc(x)+' ×'+s.mis[x]}).join('; '):'none recorded')+'</p><h3>Recent activity</h3><ul>'+(s.ev.slice(-25).reverse().map(function(e){return'<li>'+esc(new Date(e.t).toLocaleString())+' · '+esc(say(e))+'</li>'}).join('')||'<li>No activity yet</li>')+'</ul></div>';document.getElementById('dt').scrollIntoView()}
function csv(){var t=[H].concat(list().map(line)).map(function(r){return r.map(function(c){c=String(c);if(/^[=+\-@]/.test(c))c="'"+c;return'"'+c.replace(/"/g,'""')+'"'}).join(',')}).join('\n');
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='student-progress.csv';a.click()}
login()})();
