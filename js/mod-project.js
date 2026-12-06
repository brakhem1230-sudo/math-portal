MODS.project={name:'Term Work & Project Hub',em:'🎯',color:'#d9f6a0',desc:'Milestones, rubric, practice problems and self-check.',
run:function(r,t){var p=t.project,key='mp_ms_'+t.id,st=[];try{st=JSON.parse(store.get(key)||'[]')}catch(e){}
var SA=(p.sa||[]).concat(['I can explain my method in my own words.','I checked my work and fixed what I found.','I can tell what is still tricky for me.']);
r.innerHTML='<div class="card"><h2>'+F(p.t)+'</h2><p>'+F(p.d)+'</p><p class="hint">This hub helps you plan and practise. It never completes your graded work. The practice problems below are similar to your task, not the same.</p></div>'+
'<div class="card"><h2>✅ Milestone checklist</h2><div id="ms">'+p.ms.map(function(m,i){return '<label class="chk"><input type="checkbox" data-i="'+i+'"'+(st.indexOf(i)>-1?' checked':'')+'><span>'+F(m[0])+' <span class="badge">'+F(m[1])+'</span></span></label>'}).join('')+'</div><div class="bar"><i id="pb"></i></div></div>'+
'<div class="card"><h2>🗓️ Timeline</h2><div class="tl">'+p.ms.map(function(m){return '<span>'+F(m[1])+': '+F(m[0].split(':')[0])+'</span>'}).join('')+'</div></div>'+
'<div class="card"><h2>📏 Rubric</h2><p>3 = fully meets · 2 = mostly there · 1 = getting started</p><div style="overflow-x:auto"><table><thead><tr><th>Criterion</th><th>What 3 points looks like</th></tr></thead><tbody>'+p.ru.map(function(x){return '<tr><td>'+F(x[0])+'</td><td>'+F(x[1])+'</td></tr>'}).join('')+'</tbody></table></div></div>'+
'<div class="card"><h2>🧪 Practice problems</h2>'+p.sp.map(function(s,i){return '<div class="ex"><b>Practice '+(i+1)+':</b> '+F(s[0])+'<details><summary>Show worked solution</summary><p>'+F(s[1])+'</p></details></div>'}).join('')+'</div>'+
'<div class="card"><h2>🪞 Self-assessment</h2>'+SA.map(function(s){return '<label class="chk"><input type="checkbox"><span>'+F(s)+'</span></label>'}).join('')+'</div>';
function upd(){var n=r.querySelectorAll('#ms input:checked').length;r.querySelector('#pb').style.width=(n/p.ms.length*100)+'%'}upd();
r.querySelector('#ms').onchange=function(){var a=[];[].forEach.call(r.querySelectorAll('#ms input'),function(c,i){if(c.checked)a.push(i)});store.set(key,JSON.stringify(a));upd()}}};
