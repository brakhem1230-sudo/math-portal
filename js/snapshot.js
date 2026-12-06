MODS.snap={run:function(r,topics,G){
var by={};function acc(a,key,ok){var o=by[key]||(by[key]={q:[0,0],c:[0,0],s:[0,0]});o[a][1]++;if(ok)o[a][0]++}
SESS.quiz.forEach(function(x){acc('q',x.t,x.ok)});SESS.cards.forEach(function(x){acc('c',x.t,x.ok)});SESS.spot.forEach(function(x){acc('s',x.t,x.ok)});
var mis={};SESS.quiz.forEach(function(x){if(x.m)mis[x.m]=(mis[x.m]||0)+1});
var rows=topics.filter(function(t){return by[t.id]}).map(function(t){var o=by[t.id],n=o.q[1]+o.c[1]+o.s[1],g=o.q[0]+o.c[0]+o.s[0];return{t:t,n:n,p:Math.round(g/n*100)}});
var str=rows.filter(function(x){return x.p>=80}),foc=rows.filter(function(x){return x.p<60});
var mk=Object.keys(mis).sort(function(a,b){return mis[b]-mis[a]}).slice(0,3);
function li(a,f){return a.length?'<ul>'+a.map(f).join('')+'</ul>':'<p>Nothing here yet.</p>'}
if(!rows.length){r.innerHTML='<div class="card"><h2>📊 Mastery Snapshot</h2><p>Your snapshot builds as you play. Try a quiz, a flashcard round or a Spot the Mistake puzzle, then come back!</p><p><a class="btn g" href="#/">Pick a module</a></p></div>';return}
var next=[];foc.forEach(function(x){next.push('Re-read <b>'+F(x.t.title)+'</b> in the Concept Hub, then retry its quiz.')});
mk.forEach(function(m){next.push('Watch out for this idea: '+F(m)+'.')});
if(!SESS.spot.length)next.push('Try a Spot the Mistake puzzle to sharpen your checking skills.');
if(!SESS.cards.length)next.push('Do a flashcard round to lock in the key facts.');
if(!next.length)next.push('Great work! Try a topic you have not visited yet, or a Level 3 quiz again.');
r.innerHTML='<h1>📊 Mastery Snapshot</h1><p>Based on this session only.</p>'+
'<div class="card" style="background:#d9f6a0"><h2>🌟 Strengths</h2>'+li(str,function(x){return '<li>'+F(x.t.title)+' · '+x.p+'%</li>'})+'</div>'+
'<div class="card" style="background:#fff0a6"><h2>🎯 Focus areas</h2>'+li(foc,function(x){return '<li>'+F(x.t.title)+' · '+x.p+'%</li>'})+(rows.length-str.length-foc.length?'<p>Almost there: '+rows.filter(function(x){return x.p>=60&&x.p<80}).map(function(x){return F(x.t.title)}).join(', ')+'</p>':'')+'</div>'+
'<div class="card"><h2>All topics so far</h2>'+rows.map(function(x){return '<p>'+F(x.t.title)+'<span class="bar"><i style="width:'+x.p+'%"></i></span></p>'}).join('')+'</div>'+
'<div class="card" style="background:#e1d2ff"><h2>👣 Next steps</h2>'+li(next,function(x){return '<li>'+x+'</li>'})+'</div>'}};
