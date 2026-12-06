/* Admin dashboard. The password is checked by the Google Apps Script, never in this file. */
(function(){
var URL_=(window.MP_CONFIG||{}).url,app=document.getElementById('app'),TT={},rows=[],S={},pw='';
Object.keys(MATH_DATA).forEach(function(g){MATH_DATA[g].forEach(function(t){TT[t.id]=t.title})});
function pct(a,n){return n?Math.round(a/n*100)+'%':'–'}
function login(msg){app.innerHTML='<div class="card" style="max-width:420px;margin:30px auto"><h1>Teacher login</h1><p>'+(URL_?'Enter your admin password.':'<b>Not set up yet.</b> Add your Apps Script URL to data/config.js (see ADMIN-SETUP.md).')+'</p><label for="pw">Password</label><input id="pw" type="password" autocomplete="current-password"><p id="m" role="alert" style="color:#b3261e;font-weight:800">'+(msg||'')+'</p><button class="btn p" id="go" type="button"'+(URL_?'':' disabled')+'>Open dashboard</button></div>';
 var go=document.getElementById('go');go.onclick=function(){pw=document.getElementById('pw').value;load()};document.getElementById('pw').onkeydown=function(e){if(e.key==='Enter')go.click()}}
function load(){app.insertAdjacentHTML('afterbegin','<p id="ld">Loading…</p>');
 fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'list',pw:pw})}).then(function(r){return r.json()}).then(function(j){
  if(!j.ok){pw='';login('Wrong password.');return}rows=j.rows;S=agg(rows);dash()}).catch(function(){login('Could not reach the server. Check the URL and deployment settings.')})}
function agg(rs){var o={};rs.forEach(function(r){var d={};try{d=JSON.parse(r.d)}catch(e){}var k=r.g+'|'+String(r.n).toLowerCase().replace(/\s+/g,' ').trim();
 var s=o[k]||(o[k]={name:r.n,g:r.g,last:0,visits:0,top:{},qa:0,qs:0,qn:0,cg:0,cn:0,sp:0,so:0,hints:0,ms:{},as:null,started:0,mis:{},tq:{},ev:[]});
 var t=new Date(r.t).getTime();if(t>s.last)s.last=t;s.ev.push({t:t,y:r.y,p:r.p,d:d});
 switch(r.y){case'visit':s.visits++;break;case'open':s.top[r.p]=1;break;
  case'quiz':s.qa++;s.qs+=d.s;s.qn+=d.n;(d.mis||[]).forEach(function(m){s.mis[m]=(s.mis[m]||0)+1});var q=s.tq[r.p]||(s.tq[r.p]=[0,0]);q[0]+=d.s;q[1]+=d.n;break;
  case'cards':s.cg+=d.got;s.cn+=d.n;break;case'spot':s.sp++;if(d.ok)s.so++;break;case'coach':s.hints++;break;
  case'ms':s.ms[r.p]=d.done;break;case'assign_start':s.started=1;break;case'assign':s.as=d;break}});return o}
function ms(s){return Object.keys(s.ms).reduce(function(a,k){return a+s.ms[k]},0)}
function list(){var g=document.getElementById('fg').value,q=document.getElementById('fs').value.toLowerCase();
 return Object.keys(S).map(function(k){return S[k]}).filter(function(s){return(!g||s.g===g)&&(!q||s.name.toLowerCase().indexOf(q)>-1)}).sort(function(a,b){return b.last-a.last})}
function dash(){app.innerHTML='<h1>Student progress</h1><p>'+Object.keys(S).length+' students · '+rows.length+' events loaded</p><div class="chips noprint"><select id="fg" style="width:auto" aria-label="Grade"><option value="">All grades</option><option>6</option><option>7</option><option>8</option><option>9</option></select><input id="fs" placeholder="Search name" aria-label="Search name" style="width:220px"><button class="btn y sm" id="rf" type="button">🔄 Refresh</button><button class="btn g sm" id="ex" type="button">⬇️ Export CSV</button><button class="btn w sm" id="lo" type="button">Log out</button></div><div class="card" style="overflow-x:auto"><table id="tb"></table></div><div id="dt"></div>';
 ['fg','fs'].forEach(function(i){document.getElementById(i).oninput=tbl});document.getElementById('rf').onclick=load;document.getElementById('ex').onclick=csv;document.getElementById('lo').onclick=function(){pw='';login()};tbl()}
function line(s){var a=s.as;return[s.name,s.g,s.last?new Date(s.last).toLocaleString():'',Object.keys(s.top).length,s.qa+' ('+pct(s.qs,s.qn)+')',pct(s.cg,s.cn),s.sp?pct(s.so,s.sp):'–',s.hints,ms(s),a?a.t+' / '+a.max:(s.started?'In progress':'–')]}
function tbl(){var H=['Name','Grade','Last active','Topics opened','Quizzes (avg)','Flashcards got it','Spot first try','Coach hints','Milestones done','Assignment'];
 document.getElementById('tb').innerHTML='<thead><tr>'+H.map(function(h){return'<th scope="col">'+h+'</th>'}).join('')+'</tr></thead><tbody>'+list().map(function(s){var l=line(s),on=Date.now()-s.last<600000;
  return'<tr><td><button class="btn w sm" data-k="'+esc(s.g+'|'+s.name.toLowerCase().replace(/\s+/g,' ').trim())+'" type="button">'+(on?'🟢 ':'')+esc(l[0])+'</button></td>'+l.slice(1).map(function(c){return'<td>'+esc(c)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody>';
 [].forEach.call(document.querySelectorAll('#tb button'),function(b){b.onclick=function(){detail(S[b.dataset.k])}})}
function say(e){var d=e.d;switch(e.y){case'visit':return'Opened the portal';case'open':return'Opened '+(TT[e.p]||e.p)+' ('+d.m+')';case'quiz':return'Quiz: '+(TT[e.p]||e.p)+' '+d.s+'/'+d.n;case'cards':return'Flashcards: '+(TT[e.p]||e.p)+' got '+d.got+'/'+d.n;case'spot':return'Spot the Mistake: '+(TT[e.p]||e.p)+(d.ok?' (first try)':' (needed retries)');case'coach':return'Coach: '+d.n+' hint(s) on '+(TT[e.p]||e.p);case'ms':return'Milestones: '+d.done+'/'+d.total+' on '+(TT[e.p]||e.p);case'assign_start':return'Started the assignment';case'assign':return'Submitted the assignment: '+d.t+'/'+d.max+(d.auto?' (time ran out)':'');default:return e.y}}
function detail(s){var w=Object.keys(s.tq).map(function(k){return[k,s.tq[k]]}).sort(function(a,b){return a[1][0]/a[1][1]-b[1][0]/b[1][1]}).slice(0,3),m=Object.keys(s.mis).sort(function(a,b){return s.mis[b]-s.mis[a]}).slice(0,5);
 document.getElementById('dt').innerHTML='<div class="card"><h2>'+esc(s.name)+' · Grade '+esc(s.g)+'</h2><p><b>Weakest quiz topics:</b> '+(w.length?w.map(function(x){return esc(TT[x[0]]||x[0])+' ('+pct(x[1][0],x[1][1])+')'}).join(', '):'no quizzes yet')+'</p><p><b>Common misconceptions:</b> '+(m.length?m.map(function(x){return esc(x)+' ×'+s.mis[x]}).join('; '):'none recorded')+'</p><h3>Recent activity</h3><ul>'+s.ev.slice(-25).reverse().map(function(e){return'<li>'+esc(new Date(e.t).toLocaleString())+' · '+esc(say(e))+'</li>'}).join('')+'</ul></div>';document.getElementById('dt').scrollIntoView()}
function csv(){var H=['Name','Grade','Last active','Topics opened','Quizzes (avg)','Flashcards got it','Spot first try','Coach hints','Milestones done','Assignment'];
 var t=[H].concat(list().map(line)).map(function(r){return r.map(function(c){c=String(c);if(/^[=+\-@]/.test(c))c="'"+c;return'"'+c.replace(/"/g,'""')+'"'}).join(',')}).join('\n');
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='student-progress.csv';a.click()}
login()})();
