MODS.cards={name:'Flashcards',em:'🃏',color:'#fff0a6',desc:'Flip-card drills and a printable study table.',
run:function(r,t){var C=t.cards.slice(0,8);
r.innerHTML='<div class="chips noprint"><button class="btn y" id="m1" type="button">🃏 Flip drill</button><button class="btn w" id="m2" type="button">🖨️ Study table</button></div><div id="v"></div>';
var v=r.querySelector('#v');r.querySelector('#m1').onclick=function(){drill(C)};r.querySelector('#m2').onclick=table;
function table(){v.innerHTML='<div class="card"><p class="print-only"><b>'+esc(t.title)+'</b> · study table</p><p class="noprint"><button class="btn g" id="pr" type="button">🖨️ Print</button></p><table><thead><tr><th>#</th><th>Prompt</th><th>Answer</th></tr></thead><tbody>'+C.map(function(c,i){return '<tr><td>'+(i+1)+'</td><td>'+F(c[0])+'</td><td>'+F(c[1])+'</td></tr>'}).join('')+'</tbody></table></div>';v.querySelector('#pr').onclick=function(){window.print()}}
function drill(deck){var i=0,need=[],got=0;
function show(){
 if(i>=deck.length){track('cards',t.id,{got:got,need:need.length,n:deck.length});v.innerHTML='<div class="card"><h2>Round done! 🎉</h2><p>Got it: <b>'+got+'</b> · Need practice: <b>'+need.length+'</b></p><p class="chips">'+(need.length?'<button class="btn p" id="rm" type="button">Practise the ones I missed</button>':'')+'<button class="btn y" id="ra" type="button">Go again</button><a class="btn w" href="#/snap">📊 My Snapshot</a></p></div>';
  var rm=v.querySelector('#rm');if(rm)rm.onclick=function(){drill(need)};v.querySelector('#ra').onclick=function(){drill(C)};return}
 var c=deck[i];
 v.innerHTML='<p>Card '+(i+1)+' of '+deck.length+'</p><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+deck.length+'" aria-valuenow="'+i+'"><i style="width:'+(i/deck.length*100)+'%"></i></div>'+
 '<div class="flip" id="fl"><button type="button" aria-label="Flip card"><span class="f">'+F(c[0])+'</span><span class="b">'+F(c[1])+'</span></button></div><p id="hn">Tap the card to flip it.</p><p class="chips" id="ac" hidden><button class="btn g" id="g" type="button">✅ Got it</button><button class="btn p" id="n" type="button">🔁 Need practice</button></p>';
 var fl=v.querySelector('#fl');fl.querySelector('button').onclick=function(){fl.classList.toggle('on');v.querySelector('#ac').hidden=!fl.classList.contains('on');v.querySelector('#hn').hidden=fl.classList.contains('on')};
 function done(ok){SESS.cards.push({t:t.id,ok:ok});if(ok)got++;else need.push(c);i++;show();var b=v.querySelector('button');if(b)b.focus()}
 v.querySelector('#g').onclick=function(){burst(this);done(true)};v.querySelector('#n').onclick=function(){done(false)}}
show()}
drill(C)}};
