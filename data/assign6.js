/* Grade 6 timed assignment. Teachers: edit questions and answers here. Kinds: mc (choices), sel (dropdown), num (number), rx (word match), set (list of numbers), pf (prime factors), fn (custom check). */
window.ASSIGN=window.ASSIGN||{};
(function(){
function mc(q,o,a){return{k:'mc',q:q,o:o,a:a,m:1}}
function it(q,k,a,m,ph,g){return{k:k,q:q,a:a,m:m||1,ph:ph||'',g:g||''}}
function pn(v){var c=String(v).trim().replace(/[−–—]/g,'-').replace(/[$,\s]/g,'').replace(/(°c|°|degrees?|celsius|c|m|kg)$/i,'');return(c===''||!/^-?\d*\.?\d+$/.test(c))?NaN:Number(c)}
var A=[
mc("A bank account balance shows $836,419. What is the place value of the digit 3 in this amount?",["Thousands","Ten thousands","Hundred thousands","Hundreds"],1),
mc("A sports arena recorded an attendance of 64,385 fans. A news report wants to round this figure to the nearest thousand. What number should they publish?",["64,000","64,400","65,000","60,000"],0),
mc("At midnight, the temperature in Toronto was −9°C. By noon, the temperature had risen by 15°C. What was the noon temperature?",["−24°C","−6°C","6°C","24°C"],2),
mc("Four cold rooms are set to different temperatures: Room A (−14°C), Room B (−21°C), Room C (−8°C) and Room D (−19°C). Which cold room is the coldest?",["D","C","B","A"],2),
mc("Knowing that 35 × 40 = 1,400, what is the value of 3.5 × 400?",["140","1,400","14,000","140,000"],1),
mc("Kwame has $520 in his savings account. He mentally subtracts $190 by first subtracting $200 and then adding $10 back. What is his remaining balance?",["$310","$320","$330","$340"],2),
mc("To mentally multiply 45 × 16, Abena doubles 45 to get 90 and halves 16 to get 8. What is the final product of 90 × 8?",["640","720","810","180"],1),
mc("A school bookshop bought two sets of textbooks costing $428 and $299. How can you use a near-multiple mental strategy to find the total cost?",["Add 300 to 428, then add 1","Add 300 to 428, then subtract 1","Subtract 300 from 428, then add 1","Add 200 to 428, then subtract 99"],1),
mc("A farmer harvests 5,914 kg of maize and 2,085 kg of rice. Which estimated total is closest to the actual sum?",["6,000 + 2,000 = 8,000 kg","5,000 + 2,000 = 7,000 kg","6,000 + 3,000 = 9,000 kg","5,900 + 2,000 = 7,900 kg"],0),
mc("A theatre has 1,500 seats. If 945 tickets have been sold, which operation should you use to find how many tickets are left?",["Addition","Subtraction","Multiplication","Division"],1),
mc("A bakery bakes 345 meat pies each day. How many meat pies will they bake in 16 days?",["5,420","5,520","5,620","5,720"],1),
mc("A warehouse crate holds 1,450 tins. If a delivery truck carries 28 crates, how many tins are on the truck in total?",["40,600","39,600","41,600","40,500"],0),
mc("A teacher has 160 exercise books to distribute equally among 14 students. How many leftover books will the teacher have?",["2","4","6","8"],2),
mc("A bottling plant fills 972 bottles in a 9-hour shift. How many bottles are filled per hour?",["108","118","18","107"],0),
mc("A fruit distributor packs 2,232 mangoes into crates containing 12 mangoes each. How many full crates are packed?",["176","186","196","185"],1),
mc("A community project needs to raise $5,400. If 40 donors contribute equal amounts, how much does each donor give?",["$125","$130","$135","$140"],2),
mc("Which of the following numbers is a prime number?",["27","33","37","39"],2),
mc("Evaluate the expression: 18 + 6 × 7 − 4.",["164","56","60","42"],1),
mc("A company generated a profit of $768,410. What is this value rounded to the nearest ten thousand?",["$760,000","$768,000","$770,000","$800,000"],2),
mc("To divide 480 by 4, Kofi halves 480 twice. What is the final result?",["240","120","60","30"],1),
mc("If 0.7 × 8 = 5.6, what is 0.07 × 80?",["0.56","5.6","56","560"],1),
mc("A poultry farmer packages 4,800 eggs into trays of 12. Then, he packages those trays into boxes of 10. Which sequence of operations finds the number of boxes?",["Multiply by 12, then multiply by 10","Divide by 12, then multiply by 10","Divide by 12, then divide by 10","Subtract 12, then subtract 10"],2),
mc("What is the Highest Common Factor (HCF) of 18 and 30?",["3","6","9","15"],1),
mc("How many times greater is the value of the digit 8 in 80,000 than the digit 8 in 800?",["10 times","100 times","1,000 times","10,000 times"],1),
mc("The peak of a hill is 310 meters above sea level (+310 m). A nearby valley floor is 65 meters below sea level (−65 m). What is the vertical distance between the peak and the valley floor?",["245 m","355 m","375 m","385 m"],2),
mc("Which of the following temperatures is warmer than −8°C but colder than 1°C?",["−11°C","−9°C","−4°C","3°C"],2),
mc("The temperature inside a cold storage unit was −16°C. After a power outage, the temperature rose by 11°C. What is the new temperature?",["−27°C","−5°C","5°C","27°C"],1),
mc("To solve 94 − 48 mentally, Efua subtracts 50 from 94 to get 44. What step must she do next to get the correct answer?",["Subtract 2","Add 2","Subtract 8","Add 8"],1),
mc("Which set contains only factors of 24?",["1, 2, 3, 4, 6, 8, 12, 24","2, 4, 6, 8, 10, 12","1, 2, 3, 4, 6, 9, 12, 24","3, 6, 12, 18, 24"],0),
mc("If p × q = 42, then p and q must be:",["Multiples of 42","Prime numbers","Factors of 42","Odd numbers"],2)];
var B=[
it("A number greater than 1 that has more than two factors is called a ______ number.","rx",/^composite( numbers?)?$/i,2),
it("Mensah rounded 684,319 to the nearest 100,000. His answer was ______.","num",700000,2),
it("The numbers 842,190, 824,910, 819,420 and 809,999 are arranged in ______ order.","rx",/(descend|decreas)/i,2,"one word"),
{k:'sel',q:"Insert the correct symbol: 765,432 ___ 765,342",o:["<",">","="],a:1,m:2},
it("The number 3,450 is divisible by 2, 5 and ______.","fn",function(v){var n=pn(v);return n>1&&n!==2&&n!==5&&n%1===0&&3450%n===0},2,"a number"),
it("Write eight million, forty-two thousand and nine in figures.","num",8042009,2),
it("What is the value of the digit 4 in 6,428,915?","fn",function(v){return Math.abs(pn(v)-400000)<1e-9||/four hundred thousand/i.test(v)},2),
it("Calculate 859 × 1,000 =","num",859000,2),
it("The temperature inside a classroom is 22°C, while the temperature outside in the snow is −9°C. How much colder is it outside? (in °C)","num",31,2),
it("List all the factors of 28.","set",[1,2,4,7,14,28],2,"separate with commas")];
var C=[],g;
function c(gr,q,k,a,m,ph){var o=it(q,k,a,m,ph,gr);C.push(o)}
g="1. Complete the multiplication grid. (6 marks)";
[["8 × 30 =",240],["8 × 40 =",320],["60 × 30 =",1800],["60 × 40 =",2400],["12 × 30 =",360],["12 × 40 =",480]].forEach(function(x){c(g,x[0],"num",x[1],1)});
g="2. Read each problem carefully. Type the final answer only.";
c(g,"(a) You go shopping with $40. You buy a backpack for $14.65, a water bottle for $7.80 and a notebook for $5.45. How much change do you receive? (3 marks)","num",12.10,3,"$");
c(g,"(b) The Class 6 students are going on an excursion. Each student has $300. The bus fare is $115.50 and the entry ticket is $84.25. How much money does each student have left for lunch? (2 marks)","num",100.25,2,"$");
g="3. Use the distributive law to make these easier. Type the answer only. (4 marks)";
c(g,"98 × 6 =","num",588,2);c(g,"74 × 5 =","num",370,2);
g="4. Find the prime factors of each number. Type them as a multiplication. (8 marks)";
[["48",[2,2,2,2,3]],["60",[2,2,3,5]],["81",[3,3,3,3]],["90",[2,3,3,5]]].forEach(function(x){c(g,x[0]+" =","pf",x[1],2,"e.g. 2 × 2 × 3")});
g="5. Use partitioning to solve these. Type the answer only. (3 marks)";
c(g,"3,421 × 4 =","num",13684,1);c(g,"856 × 3 =","num",2568,1);c(g,"14.32 × 2 =","num",28.64,1);
g="6. Find the lowest common multiple of each pair. (4 marks)";
c(g,"The lowest common multiple of 8 and 12 is","num",24,2);c(g,"The lowest common multiple of 5 and 7 is","num",35,2);
g="7. Solve these divisions. If there is a remainder, write it like 12 r 3. (4 marks)";
c(g,"854 ÷ 14 =","num",61,2);
c(g,"5,928 ÷ 16 =","fn",function(v){return Math.abs(pn(v)-370.5)<1e-9||/^370\s*(r|rem|remainder)\.?\s*8$/i.test(v.trim())},2,"e.g. 12 r 3");
g="8. Solve these multiplications. Type the answer only. (4 marks)";
c(g,"648 × 24 =","num",15552,2);c(g,"1,357 × 36 =","num",48852,2);
g="9. Order of operations. (6 marks)";
C.push({k:'mc',g:g,q:"Akosua calculates 9 × 5 + 7 and says the answer is 108. How did she get 108?",o:["She added 5 and 7 first, then multiplied by 9","She multiplied 9 × 5 first, then added 7","She added 9, 5 and 7","She multiplied 9, 5 and 7"],a:0,m:2});
C.push({k:'mc',g:g,q:"Kojo calculates 9 × 5 + 7 and says the answer is 52. How did he get 52?",o:["He added 5 and 7 first, then multiplied by 9","He multiplied 9 × 5 first, then added 7","He added 9, 5 and 7","He multiplied 9, 5 and 7"],a:1,m:2});
C.push({k:'mc',g:g,q:"Using the order of operations, whose answer is right?",o:["Akosua","Kojo","Both are right","Neither is right"],a:1,m:2});
g="10. Complete these calculations. (6 marks)";
[["18 × 9 =",162],["46 × 11 =",506],["−35 − 65 =",-100],["52 − (−16) =",68],["−140 + 90 =",-50],["−24 + 30 =",6]].forEach(function(x){c(g,x[0],"num",x[1],1)});
ASSIGN[6]={id:"g6t1",title:"End of Term 1 Numeracy Assignment",cls:"Class Six",min:90,pn:pn,
sections:[{t:"Section A · Multiple choice",p:"Choose the one correct answer for each question.",num:1,items:A},{t:"Section B · Fill in",p:"Type the correct word, symbol or number.",num:1,items:B},{t:"Section C · Short answers",p:"Type the final answer only. There is no space for working.",items:C}]};
})();

/* Solutions and revision topics. Order matches the questions above. [topic, solution, optional display answer] */
(function(){
var D=ASSIGN[6];D.tries=3;
D.top={pv:{n:"Place value"},rd:{n:"Rounding and estimation"},int:{n:"Integers (negative numbers)"},mul:{n:"Multiplication methods"},div:{n:"Division methods"},op:{n:"Choosing the right operation"},mm:{n:"Mental maths strategies",h:"g6-ops"},bo:{n:"Order of operations",h:"g6-ops"},fm:{n:"Factors, multiples and primes",h:"g6-fmp"},dec:{n:"Decimals and money"}};
var A=[
["pv","In 836,419 the 8 is hundred thousands, 3 is ten thousands and 6 is thousands. So 3 is in the ten thousands place."],
["rd","Look at the hundreds digit. 3 is less than 5, so round down to 64,000."],
["int","Start at −9 and go up 15. 9 gets you to 0, then 6 more makes 6°C."],
["int","The more negative the number, the colder it is. −21 is the lowest, so Room B."],
["mm","3.5 is 10 times smaller than 35 and 400 is 10 times bigger than 40, so the answer stays 1,400."],
["mm","520 − 190 = 520 − 200 + 10 = 320 + 10 = 330."],
["mm","90 × 8 = 720."],
["mm","299 is 1 less than 300. Add 300, then subtract the extra 1."],
["rd","5,914 is about 6,000 and 2,085 is about 2,000, so about 8,000. The exact total is 7,999."],
["op","Tickets left means taking away the sold tickets from all the seats: subtraction (1,500 − 945)."],
["mul","345 × 16 = 345 × 10 + 345 × 6 = 3,450 + 2,070 = 5,520."],
["mul","1,450 × 28 = 1,450 × 20 + 1,450 × 8 = 29,000 + 11,600 = 40,600."],
["div","160 ÷ 14 = 11 remainder 6, because 14 × 11 = 154 and 160 − 154 = 6."],
["div","972 ÷ 9 = 108."],
["div","2,232 ÷ 12 = 186, because 12 × 186 = 2,232."],
["div","5,400 ÷ 40 = 540 ÷ 4 = 135."],
["fm","27 = 3 × 9, 33 = 3 × 11 and 39 = 3 × 13. Only 37 has just two factors, 1 and 37."],
["bo","Multiply first: 6 × 7 = 42. Then 18 + 42 − 4 = 56."],
["rd","The ten thousands digit is 6 and the next digit is 8. 8 is 5 or more, so round up to 770,000."],
["mm","Half of 480 is 240 and half of 240 is 120. Halving twice is dividing by 4."],
["mm","0.07 is 10 times smaller than 0.7 and 80 is 10 times bigger than 8, so the answer stays 5.6."],
["op","4,800 ÷ 12 gives the trays (400). Then 400 ÷ 10 gives the boxes (40). So divide, then divide."],
["fm","Factors of 18: 1, 2, 3, 6, 9, 18. Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30. The biggest shared factor is 6."],
["pv","In 80,000 the 8 is worth 80,000. In 800 the 8 is worth 800. 80,000 ÷ 800 = 100 times."],
["int","The distance from +310 to −65 is 310 + 65 = 375 m."],
["int","On a number line, −4 is to the right of −8 (warmer) and to the left of 1 (colder)."],
["int","Start at −16 and go up 11. That lands on −5°C."],
["mm","Subtracting 50 took away 2 too many, because the number is 48. Add 2 back: 44 + 2 = 46."],
["fm","Factors of 24 are 1, 2, 3, 4, 6, 8, 12, 24. 9 is not a factor, and the other sets leave factors out or list multiples."],
["fm","If p × q = 42, then p and q both divide 42 exactly. That makes them factors of 42."]];
var B=[
["fm","A number with more than two factors is composite, like 12 or 21.","composite"],
["rd","The ten thousands digit is 8, which is 5 or more, so round up to 700,000."],
["pv","Each number is smaller than the one before: 842,190 > 824,910 > 819,420 > 809,999. That is descending order.","descending"],
["pv","Compare from the left. 765,4__ and 765,3__: 4 is bigger than 3, so 765,432 > 765,342."],
["fm","3 + 4 + 5 + 0 = 12 and 3 divides 12, so 3,450 is divisible by 3. (It is also divisible by 6, 10, 15 and more.)","3 (also 6, 10, 15 …)"],
["pv","Eight million is 8,000,000, forty-two thousand is 42,000 and nine is 9. Together: 8,042,009."],
["pv","In 6,428,915 the 6 is millions and the 4 is hundred thousands. So the 4 is worth 400,000.","400,000"],
["pv","Multiplying by 1,000 moves each digit 3 places left: 859 × 1,000 = 859,000."],
["int","22 − (−9) = 22 + 9 = 31°C."],
["fm","Pairs that multiply to 28: 1 × 28, 2 × 14, 4 × 7. The factors are 1, 2, 4, 7, 14, 28."]];
var C=[1,2,3,4,5,6].map(function(i){var p=[[8,30],[8,40],[60,30],[60,40],[12,30],[12,40]][i-1];return["mul",p[0]+" × "+p[1]/10+" = "+p[0]*p[1]/10+", then × 10 = "+p[0]*p[1]+"."]}).concat([
["dec","Add the prices: 14.65 + 7.80 + 5.45 = 27.90. Change = 40 − 27.90 = $12.10.","$12.10"],
["dec","Add the costs: 115.50 + 84.25 = 199.75. Left = 300 − 199.75 = $100.25.","$100.25"],
["mm","98 × 6 = (100 − 2) × 6 = 600 − 12 = 588."],
["mm","74 × 5 = (70 + 4) × 5 = 350 + 20 = 370."],
["fm","48 = 6 × 8 = (2 × 3) × (2 × 2 × 2), so 2 × 2 × 2 × 2 × 3."],
["fm","60 = 6 × 10 = (2 × 3) × (2 × 5), so 2 × 2 × 3 × 5."],
["fm","81 = 9 × 9 = (3 × 3) × (3 × 3), so 3 × 3 × 3 × 3."],
["fm","90 = 9 × 10 = (3 × 3) × (2 × 5), so 2 × 3 × 3 × 5."],
["mul","3,421 × 4 = 12,000 + 1,600 + 80 + 4 = 13,684."],
["mul","856 × 3 = 2,400 + 150 + 18 = 2,568."],
["dec","14.32 × 2 = 28 + 0.6 + 0.04 = 28.64."],
["fm","Multiples of 8: 8, 16, 24 … Multiples of 12: 12, 24 … The first shared multiple is 24."],
["fm","Multiples of 5 reach 35 and multiples of 7 reach 35. The first shared multiple is 35."],
["div","14 × 60 = 840 and 14 × 1 = 14. 840 + 14 = 854, so 854 ÷ 14 = 61."],
["div","16 × 370 = 5,920 and 5,928 − 5,920 = 8. So 370 remainder 8, or 370.5.","370 r 8 (or 370.5)"],
["mul","648 × 24 = 648 × 20 + 648 × 4 = 12,960 + 2,592 = 15,552."],
["mul","1,357 × 36 = 1,357 × 30 + 1,357 × 6 = 40,710 + 8,142 = 48,852."],
["bo","She added first: 5 + 7 = 12, then 9 × 12 = 108. Multiplication must come before addition."],
["bo","He multiplied first: 9 × 5 = 45, then added 7 to get 52."],
["bo","Multiply before you add, so 9 × 5 + 7 = 45 + 7 = 52. Kojo is right."],
["mul","18 × 9 = 18 × 10 − 18 = 180 − 18 = 162."],
["mul","46 × 11 = 460 + 46 = 506."],
["int","−35 − 65 goes further below zero: −(35 + 65) = −100."],
["int","52 − (−16) = 52 + 16 = 68."],
["int","−140 + 90: start 140 below zero and go up 90. You are still 50 below zero: −50."],
["int","−24 + 30 = 30 − 24 = 6."]]);
var all=A.concat(B,C),k=0;
D.sections.forEach(function(s){s.items.forEach(function(x){var e=all[k++];x.t=e[0];x.s=e[1];if(e[2])x.ds=e[2]})});
if(k!==all.length)throw new Error("solutions count mismatch "+k+" vs "+all.length);
})();
