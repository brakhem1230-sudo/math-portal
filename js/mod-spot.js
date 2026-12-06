MODS.spot={name:'Spot the Mistake',em:'🔍',color:'#ffd2ae',desc:'Find the wrong step. Then see your Mastery Snapshot.',
run:function(r,t){var S=t.spot,i=0;
function show(){
 if(i>=S.length){r.innerHTML='<div class="card"><h2>Detective work done! 🕵️</h2><p>You checked '+S.length+' solutions.</p><p class="chips"><a class="btn g" href="#/snap">📊 See my Mastery Snapshot</a><a class="btn w" href="#/m/quiz/'+t.id+'">📝 Take the quiz</a></p></div>';return}
 var s=S[i],bad=0,fixed=false;
 r.innerHTML='<div class="card"><p><span class="badge">Puzzle '+(i+1)+' of '+S.length+'</span></p><h2>'+F(s[0])+'</h2><p>One step has a mistake. Tap it!</p><div id="st">'+s[1].map(function(x,k){return '<button class="btn step" type="button" data-k="'+k+'"><b>Step '+(k+1)+':</b> '+F(x)+'</button>'}).join('')+'</div><div id="fb" aria-live="polite"></div></div>';
 [].forEach.call(r.querySelectorAll('.step'),function(b){b.onclick=function(){if(fixed)return;var fb=r.querySelector('#fb');
  if(+b.dataset.k===s[2]){fixed=true;b.classList.add('wrong');burst(b);SESS.spot.push({t:t.id,ok:bad===0});track('spot',t.id,{ok:bad===0});
   fb.innerHTML='<div class="fb ok"><b>🎯 Found it!</b> '+F(s[3])+'</div><p><button class="btn y" id="nx" type="button">'+(i+1<S.length?'Next puzzle':'Finish')+'</button></p>';
   var nx=r.querySelector('#nx');nx.focus();nx.onclick=function(){i++;show()}}
  else{bad++;fb.innerHTML='<div class="fb no">That step is fine. Look again. 🔎</div>'}}})}
show()}};
