MODS.hub={name:'Concept Hub',em:'📚',color:'#cfe0ff',desc:'Plain-English lessons, formulas and worked examples.',
run:function(r,t){var L=t.lesson;
r.innerHTML='<div class="card"><h2>In plain English</h2><p>'+F(L.s)+'</p></div>'+
'<div class="card"><h2>🔑 Key formulas</h2>'+L.f.map(function(x){return '<div class="formula">'+F(x)+'</div>'}).join('')+'</div>'+
'<div class="card"><h2>Worked examples</h2>'+L.ex.map(function(e,i){return '<div class="ex"><b>Example '+(i+1)+':</b> '+F(e[0])+'<ol>'+e[1].map(function(s){return '<li>'+F(s)+'</li>'}).join('')+'</ol></div>'}).join('')+'</div>'+
'<div class="trap"><h2>⚠️ Common Trap Alert</h2><p>'+F(L.tr)+'</p></div>'+
'<p class="chips"><a class="btn p" href="#/m/cards/'+t.id+'">🃏 Flashcards</a><a class="btn p" href="#/m/quiz/'+t.id+'">📝 Quiz me</a><a class="btn w" href="#/m/spot/'+t.id+'">🔍 Spot the mistake</a></p>'}};
