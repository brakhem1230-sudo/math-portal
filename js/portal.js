/* Router + dashboard. Modules register in MODS; this file renders tiles, topic pickers, and the page shell. */
(function(){
var NAME=store.get('mp_name'),G=parseInt(store.get('mp_grade'),10);
if(!NAME||!G||!store.get('mp_id')||!store.get('mp_tok')){location.replace('index.html');return}
var topics=MATH_DATA[G]||[],app=document.getElementById('app');
document.getElementById('who').textContent=NAME+' · Grade '+G;track('visit','',{});
var ORDER=['hub','cards','quiz','project','coach','spot'];
function home(){
  app.innerHTML='<div class="hero"><span class="big" aria-hidden="true">👋</span><div><h1>Hi, '+esc(NAME)+'!</h1><p style="margin:0">Grade '+G+' · pick a tile to start.</p></div></div>'+
  '<p><button class="btn w sm" id="nu" type="button">Not you? Log out</button></p><div class="grid">'+
  ORDER.map(function(k){var m=MODS[k];return '<a class="tile" style="--c:'+m.color+'" href="#/m/'+k+'"><span class="em" aria-hidden="true">'+m.em+'</span><h3>'+m.name+'</h3><p>'+m.desc+'</p></a>'}).join('')+((window.ASSIGN&&ASSIGN[G])?'<a class="tile" style="--c:'+MODS.assign.color+'" href="#/assign"><span class="em" aria-hidden="true">'+MODS.assign.em+'</span><h3>'+ASSIGN[G].title+'</h3><p>'+ASSIGN[G].min+' minutes · answers only</p></a>':'')+'</div>';
  document.getElementById('nu').onclick=function(){logout();location.href='index.html'};
}
function picker(k){var m=MODS[k];
  app.innerHTML='<h1><span aria-hidden="true">'+m.em+'</span> '+m.name+'</h1><p>Choose a topic for Grade '+G+':</p><div class="chips">'+
  topics.map(function(t){return '<a class="btn chip" style="--c:'+m.color+'" href="#/m/'+k+'/'+t.id+'"><span aria-hidden="true">'+t.em+'</span> '+F(t.title)+'</a>'}).join('')+'</div>';
}
function topicPage(k,id){var m=MODS[k],t=topics.filter(function(x){return x.id===id})[0];
  if(!t){picker(k);return}
  var rv=t.rv||(k==='project'&&t.project&&t.project.rv);
  app.innerHTML='<p><a class="btn w sm" href="#/m/'+k+'">← Other topics</a></p><div class="card" style="background:'+m.color+'"><h1 style="margin:0"><span aria-hidden="true">'+m.em+'</span> '+F(t.title)+'</h1>'+(rv?' '+RV:'')+'</div><div id="mod"></div>';
  track('open',t.id,{m:k});m.run(document.getElementById('mod'),t,topics);
}
function route(){
  var p=location.hash.replace(/^#\/?/,'').split('/');
  if(p[0]==='m'&&MODS[p[1]]){p[2]?topicPage(p[1],p[2]):picker(p[1])}
  else if(p[0]==='assign'&&window.ASSIGN&&ASSIGN[G]){MODS.assign.run(app,G)}
  else if(p[0]==='snap'){MODS.snap.run(app,topics,G)}
  else home();
  window.scrollTo(0,0);app.focus({preventScroll:true});
}
window.addEventListener('hashchange',route);route();
})();
