MODS.quiz={name:'MCQ Quizzes',em:'📝',color:'#ffc2da',desc:'3 levels, from quick practice to real-life problems.',
run:function(r,t){var LV={1:'Level 1 · Fluency',2:'Level 2 · Application',3:'Level 3 · Real-world'},qs=t.quiz.slice().sort(function(a,b){return a.l-b.l}),i=0,sc=0,mis=[];
function show(){
 if(i>=qs.length){track('quiz',t.id,{s:sc,n:qs.length,mis:mis});var cnt={};mis.forEach(function(m){cnt[m]=(cnt[m]||0)+1});var ks=Object.keys(cnt);
  r.innerHTML='<div class="card"><h2>Score: '+sc+' / '+qs.length+(sc>=qs.length*.8?' 🌟':' 💪')+'</h2>'+(ks.length?'<p><b>Ideas to watch:</b></p><ul>'+ks.map(function(k){return '<li>'+F(k)+(cnt[k]>1?' (×'+cnt[k]+')':'')+'</li>'}).join('')+'</ul>':'<p>No slip-ups this time. Great focus!</p>')+'<p class="chips"><button class="btn y" id="rt" type="button">Try again</button><a class="btn p" href="#/m/hub/'+t.id+'">📚 Review lesson</a><a class="btn w" href="#/snap">📊 My Snapshot</a></p></div>';
  r.querySelector('#rt').onclick=function(){i=0;sc=0;mis=[];show()};return}
 var q=qs[i],o=shuffle([{x:q.c,ok:1}].concat(q.w.map(function(w){return{x:w[0],m:w[1],y:w[2]}})));
 r.innerHTML='<div class="card"><p><span class="badge">'+LV[q.l]+'</span> Question '+(i+1)+' of '+qs.length+'</p><div class="bar"><i style="width:'+(i/qs.length*100)+'%"></i></div><h2>'+F(q.q)+'</h2><div id="o">'+o.map(function(x,k){return '<button class="btn opt" type="button" data-k="'+k+'"><b>'+'ABCD'[k]+'.</b> '+F(x.x)+'</button>'}).join('')+'</div><div id="fb" aria-live="polite"></div></div>';
 [].forEach.call(r.querySelectorAll('.opt'),function(b){b.onclick=function(){
  var x=o[b.dataset.k],fb=r.querySelector('#fb');
  [].forEach.call(r.querySelectorAll('.opt'),function(z){z.disabled=true;if(o[z.dataset.k].ok)z.classList.add('right')});
  if(x.ok){sc++;burst(b);fb.innerHTML='<div class="fb ok"><b>✅ Yes!</b> '+F(q.e)+'</div>';SESS.quiz.push({t:t.id,l:q.l,ok:true})}
  else{b.classList.add('wrong');mis.push(x.m);SESS.quiz.push({t:t.id,l:q.l,ok:false,m:x.m});fb.innerHTML='<div class="fb no"><b>Not quite, and that is okay!</b> This choice comes from: <b>'+F(x.m)+'</b>. '+F(x.y)+'<br><b>Correct reasoning:</b> '+F(q.e)+'</div>'}
  fb.insertAdjacentHTML('beforeend','<p><button class="btn y" id="nx" type="button">'+(i+1<qs.length?'Next question':'See my score')+'</button></p>');
  var nx=r.querySelector('#nx');nx.focus();nx.onclick=function(){i++;show();r.querySelector('.card h2').setAttribute('tabindex','-1');r.querySelector('.card h2').focus()}}})}
show()}};
