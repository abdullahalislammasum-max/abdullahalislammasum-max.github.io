// Each scene returns SVG for a 1080x720 picture area (drawn, no real place copied).
const C={navy:'#0b2545',navy2:'#123a69',gold:'#f2b134',green:'#1fa855',cream:'#fff6e3',red:'#e5483d',sky:'#bfe4f5'};
const r=(x,y,w,h,f,k=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k}" fill="${f}" ${e}/>`;
const c=(x,y,q,f,e='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
const p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const l=(d,s,w,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const el=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const tx=(x,y,s,f,t,e='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-family="Baloo" font-weight="700" ${e}>${t}</text>`;
const g=(t,s)=>`<g transform="${t}">${s}</g>`;
const cloud=(x,y,s,o=1)=>g(`translate(${x} ${y}) scale(${s})`,`<g fill="#fff" opacity="${o}"><circle cx="0" cy="0" r="30"/><circle cx="38" cy="-16" r="40"/><circle cx="84" cy="0" r="32"/><rect x="-30" y="0" width="146" height="31" rx="15"/></g>`);
const plane=(x,y,s,a=0)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,
 p('M-20 -8 L-62 -70 L-38 -70 L34 -8Z','#d5dfea')+p('M-118 -12 L-150 -62 L-126 -62 L-88 -14Z',C.green)+
 p('M-140 -10 Q-128 -22 -90 -22 L100 -22 Q150 -18 158 4 Q150 20 100 22 L-70 22 Q-120 16 -140 -10Z','#fff')+
 p('M-96 16 Q-20 24 100 22 Q150 20 158 4 Q100 12 -116 4Z',C.green)+p('M116 -16 Q136 -12 144 -3 L118 -3Z',C.navy2)+
 [-70,-45,-20,5,30,55,80].map(i=>r(i,-12,11,12,C.navy2,5)).join('')+p('M-14 6 L-74 84 L-46 84 L44 8Z','#b9c8d8')+p('M-112 -2 L-146 22 L-128 22 L-84 2Z','#e9eff6'));
const badge=(x,y,ok)=>c(x,y,46,'#fff')+c(x,y,39,ok?C.green:C.red)+(ok?l(`M${x-17} ${y+1} l12 13 l23 -26`,'#fff',10):l(`M${x-14} ${y-14} l28 28 M${x+14} ${y-14} l-28 28`,'#fff',10));
const label=(x,y,t,f=C.navy,k='#fff',w)=>{w=w||t.length*22+50;return r(x-w/2,y-35,w,66,f,33)+tx(x,y+11,34,k,t)};
const powerbank=(x,y,s,a=0)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,r(-48,-80,96,160,'#26313f',16)+r(-40,-72,80,144,'#35445a',11)+r(-16,-88,32,12,'#8796a8',3)+p('M10 -46 L-22 8 L-2 8 L-10 46 L24 -12 L3 -12Z',C.gold)+[-21,-7,7,21].map((i,n)=>c(i,60,4,n<3?'#4be08a':'#6b7c92')).join(''));
const palm=(x,y,s,f=1)=>g(`translate(${x} ${y}) scale(${s*f} ${s})`,l('M0 0 Q12 -110 44 -200','#8a5a2f',17)+[[-100,20],[-92,-34],[-30,-72],[60,-62],[104,-16],[88,40]].map(([a,b],i)=>p(`M44 -200 Q${44+a*.5} ${-200+b-34} ${44+a} ${-200+b+14} Q${44+a*.5} ${-200+b*.5+4} 44 -200Z`,i%2?'#1c8a4a':'#27a35b')).join('')+c(38,-192,9,'#6b4526')+c(53,-190,9,'#6b4526'));
const bed=(x,y,w,n,col)=>{const pw=(w-30-(n-1)*16)/n;return r(x-14,y-150,w+28,190,'#8a5a2f',20)+r(x,y-136,w,120,'#a8713f',12)+r(x-6,y-40,w+12,150,'#fff',16)+
 Array.from({length:n},(_,i)=>r(x+15+i*(pw+16),y-74,pw,62,'#fff',22,'stroke="#d4dde7" stroke-width="4"')).join('')+
 p(`M${x-10} ${y+20} Q${x+w/2} ${y-2} ${x+w+10} ${y+20} L${x+w+10} ${y+116} Q${x+w+10} ${y+128} ${x+w-2} ${y+128} L${x+2} ${y+128} Q${x-10} ${y+128} ${x-10} ${y+116}Z`,col)+l(`M${x-6} ${y+44} Q${x+w/2} ${y+22} ${x+w+6} ${y+44}`,'#ffffff88',7)+r(x+4,y+126,16,26,'#6b4526',4)+r(x+w-20,y+126,16,26,'#6b4526',4)};
const lamp=(x,y)=>c(x,y+6,64,'#ffe9a8','opacity=".55"')+r(x-4,y,8,58,'#6b4526')+p(`M${x-24} ${y+14} L${x-15} ${y-26} L${x+15} ${y-26} L${x+24} ${y+14}Z`,C.gold)+r(x-34,y+56,68,64,'#a8713f',6)+c(x,y+84,5,C.cream);

const SCENES={
 // air ticket: what goes in the cabin bag, what stays out of the suitcase
 bags(o){return r(0,0,1080,720,C.sky)+r(0,0,1080,470,'#d9f0fa')+c(900,120,62,'#ffd873')+cloud(120,130,1.05)+cloud(610,80,.75,.9)+plane(470,205,1.15,-10)+
  p('M0 430 Q270 385 540 425 T1080 405 V720 H0Z','#9fd3b0')+r(0,520,1080,200,'#f3e2c0')+r(0,520,1080,10,'#dcc597')+
  '<g transform="translate(0 -46)">'+
  // backpack
  el(285,672,175,20,'#00000022')+l('M225 330 Q285 255 345 330',C.navy,18)+r(140,320,290,350,C.green,70)+r(122,455,40,175,'#178544',18)+r(408,455,40,175,'#178544',18)+p('M140 400 Q140 320 210 320 H360 Q430 320 430 400 V425 Q285 470 140 425Z','#178544')+l('M170 436 Q285 472 400 436',C.gold,7)+r(178,500,214,142,'#26b964',26)+powerbank(285,548,.82,0)+
  // suitcase
  el(795,672,165,20,'#00000022')+l('M740 352 V262 H850 V352','#7a8797',15)+r(655,345,280,312,'#f08a3c',34)+[715,765,815,865].map(i=>r(i,372,13,258,'#d9722a',6)).join('')+r(655,345,280,22,'#ffb074',11)+c(700,662,15,C.navy)+c(890,662,15,C.navy)+
  r(735,430,120,160,'#ffffff',18)+powerbank(795,510,.7,0)+l('M745 440 L845 580',C.red,12)+
  badge(430,340,true)+badge(935,345,false)+'</g>'+label(285,670,o.left||'হাতের ব্যাগ',C.green,'#fff',250)+label(795,670,o.right||'চেক-ইন লাগেজ',C.red,'#fff',300)},
 // tour: tea hills in winter light
 teagarden(){const row=(y,a,col)=>l(`M-20 ${y} Q270 ${y-a} 540 ${y} T1100 ${y-10}`,col,26,'stroke-dasharray="1 30"')+l(`M-20 ${y+13} Q270 ${y-a+13} 540 ${y+13} T1100 ${y+3}`,col,15);
  return `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd59a"/><stop offset=".6" stop-color="#ffeccb"/></linearGradient></defs>`+r(0,0,1080,720,'url(#s)')+c(760,215,120,'#fff3c9','opacity=".7"')+c(760,215,78,'#ffc247')+cloud(150,130,1,.8)+cloud(430,210,.6,.7)+
  l('M540 120 q16 -16 30 0 q16 -16 30 0',C.navy,5)+l('M610 160 q12 -12 22 0 q12 -12 22 0',C.navy,4)+l('M490 170 q10 -10 18 0 q10 -10 18 0',C.navy,4)+
  p('M0 350 Q150 240 320 325 Q480 220 660 320 Q850 215 1080 330 V720 H0Z','#9cc9b4')+p('M0 400 Q240 300 480 380 T1080 350 V720 H0Z','#66ad84')+r(0,372,1080,34,'#ffffff',17,'opacity=".28"')+
  p('M0 470 Q270 390 540 465 T1080 440 V720 H0Z','#2f9458')+[500,548,600,656].map((y,i)=>row(y,62-i*8,['#3fae69','#37a460','#4bbd76','#41b06b'][i])).join('')+
  p('M505 720 Q560 620 520 560 Q498 520 540 462 L552 463 Q522 522 556 560 Q606 622 590 720Z','#e9cf9b')+
  // shade tree
  l('M905 600 Q912 480 900 400 M905 490 Q950 450 965 415 M903 470 Q860 440 850 410','#6b4526',15)+el(900,360,120,58,'#1c7f45')+el(840,392,70,38,'#27955a')+el(965,390,74,40,'#27955a')+el(900,338,74,32,'#34a968')+
  // two walkers
  [[532,600,C.red,C.navy],[578,604,C.gold,'#5b3a8c']].map(([x,y,a,b])=>r(x-9,y+14,8,34,b,3)+r(x+2,y+14,8,34,b,3)+r(x-14,y-28,28,46,a,11)+c(x,y-42,14,'#a86f45')+p(`M${x-15} ${y-44} a15 15 0 0 1 30 0 Z`,'#241a14')).join('')},
 // hotel: double and twin room side by side
 rooms(o){const wall=(x,f)=>r(x,0,540,720,f)+r(x,500,540,220,'#d8b78a')+r(x,494,540,12,'#b98f5c');
  return wall(0,'#cfe6ef')+wall(540,'#fbe3bd')+
  // windows
  [170,710].map((x,i)=>r(x,50,200,180,'#fff',12)+r(x+13,63,174,154,i?C.navy2:'#8fd0ee',6)+(i?c(x+135,105,20,'#ffe7a3')+[[40,95],[70,130],[95,90],[150,165]].map(([a,b])=>c(x+a,b,4,'#fff')).join(''):c(x+130,110,24,'#ffd873')+p(`M${x+13} 190 Q${x+60} 145 ${x+110} 185 T${x+187} 175 V217 H${x+13}Z`,'#4caf78'))+r(x+96,63,8,154,'#fff')+p(`M${x-18} 40 H${x+44} Q${x+30} 150 ${x-18} 245Z`,i?C.green:C.gold)+p(`M${x+218} 40 H${x+156} Q${x+170} 150 ${x+218} 245Z`,i?C.green:C.gold)+r(x-30,32,260,14,'#8a5a2f',7)).join('')+
  el(270,600,250,26,'#00000018')+el(810,600,250,26,'#00000018')+
  lamp(62,405)+bed(130,435,300,2,C.green)+lamp(810,405)+bed(590,435,150,1,C.gold)+bed(880,435,150,1,C.gold)+
  r(534,0,12,720,'#fff')+label(270,655,o.left||'ডাবল রুম',C.navy,'#fff',240)+label(810,655,o.right||'টুইন রুম',C.navy,'#fff',240)},
 // any advice: up to four short lines on a checklist. JOB.items=["..."]
 checklist(o){const t=o.items||[],h=Math.min(132,540/t.length);return r(0,0,1080,720,'#d9f0fa')+cloud(90,120,1)+c(960,110,56,'#ffd873')+p('M0 560 Q270 500 540 550 T1080 530 V720 H0Z','#9fd3b0')+r(70,58,940,606,'#0b254522',34)+r(70,46,940,606,'#fff',34)+r(70,46,940,22,C.green,11)+
  t.map((z,i)=>{const y=112+i*h+(540-h*t.length)/2+h/2-16;return c(150,y,34,C.green)+l(`M136 ${y+1} l10 11 l19 -22`,'#fff',8)+`<text x="212" y="${y+15}" font-size="${Math.min(50,Math.floor(1620/Math.max(...t.map(q=>q.length))))}" fill="${C.navy}" font-family="Baloo" font-weight="700">${z}</text>`}).join('')},
 // Saint Martin or any sea beach
 beach(){return `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd6f2"/><stop offset="1" stop-color="#e2f6fb"/></linearGradient></defs>`+r(0,0,1080,720,'url(#s)')+c(770,130,66,'#ffd873')+cloud(330,110,1.1)+cloud(900,210,.7,.9)+r(0,330,1080,240,'#1fa3c4')+r(0,330,1080,54,'#157f9f')+
  [[150,410],[420,430],[700,405],[560,470],[880,455]].map(([x,y])=>l(`M${x} ${y} q20 -13 40 0 q20 13 40 0`,'#bfeaf3',6)).join('')+
  g('translate(470 338)',p('M-130 0 H140 L112 52 H-104Z','#fff')+p('M-122 18 H130 L124 30 H-116Z',C.red)+r(-82,-46,150,46,'#fff',6)+r(-56,-82,92,38,'#fff',6)+r(-8,-116,26,36,C.green,3)+[-66,-36,-6,24].map(i=>r(i,-32,19,17,C.navy2,4)).join('')+r(-44,-70,68,13,C.navy2,4)+l('M-150 58 q26 -13 52 0 t52 0 t52 0 t52 0 t52 0','#bfeaf3',7))+
  p('M0 545 Q300 480 620 540 T1080 515 V720 H0Z','#e9f8fa')+p('M0 566 Q300 502 620 560 T1080 536 V720 H0Z','#f6dfa9')+palm(130,660,1.35)+palm(985,650,1.15,-1)+
  // umbrella and chair
  l('M560 650 L596 478','#8a5a2f',10)+p('M480 510 Q596 400 712 540 Q650 512 598 520 Q540 500 480 510Z',C.red)+p('M560 502 Q580 450 600 468 Q640 480 642 522 Q600 505 560 502Z','#fff')+p('M610 656 L640 612 H742 L770 572 L784 580 L752 630 H652 L628 662Z',C.navy2)+r(650,628,10,36,'#8a5a2f')+r(738,628,10,36,'#8a5a2f')+p('M330 640 l8 -20 l8 20 l20 2 l-15 13 l5 19 l-18 -10 l-18 10 l5 -19 l-15 -13z','#f08a3c')},
 // bus ticket
 bus(){return r(0,0,1080,720,'#d9f0fa')+c(190,120,60,'#ffd873')+cloud(420,120,1.1)+cloud(830,90,.9)+p('M0 400 Q200 290 420 370 Q640 270 860 360 Q980 320 1080 350 V720 H0Z','#9fd3b0')+p('M0 450 Q300 390 560 435 T1080 415 V720 H0Z','#5fb37f')+
  [[70,455],[985,440],[905,452]].map(([x,y])=>r(x-7,y,14,62,'#6b4526',4)+c(x,y-22,48,'#1c8a4a')+c(x+20,y-40,30,'#27a35b')).join('')+r(0,520,1080,200,'#4a5665')+r(0,520,1080,10,'#e9eef3')+[20,230,440,650,860].map(x=>r(x,664,130,12,C.gold,6)).join('')+
  el(545,622,400,18,'#00000044')+r(165,232,760,358,'#fff',44)+p('M165 440 H925 V546 Q925 590 881 590 H209 Q165 590 165 546Z',C.green)+p('M165 440 Q520 400 925 470 V440 Q560 380 165 412Z',C.gold)+r(165,232,760,26,C.green,13)+
  [0,1,2,3,4].map(i=>r(196+i*112,280,98,106,C.navy2,12)+p(`M${206+i*112} 376 L${256+i*112} 290 H${276+i*112} L${226+i*112} 376Z`,'#ffffff22')+c(245+i*112,346,18,'#a86f45')+p(`M${221+i*112} 386 q24 -34 48 0z`,[C.red,C.gold,'#8fd0ee','#f08a3c','#c9a7e8'][i])).join('')+r(766,280,64,262,'#26313f',10)+r(796,280,4,262,'#8796a8')+p('M846 280 H893 Q925 280 925 312 V420 H846Z','#8fd0ee')+r(896,492,40,24,'#ffe7a3',8)+r(896,556,44,20,'#26313f',8)+
  [305,690].map(x=>c(x,590,55,'#1d2530')+c(x,590,26,'#c6d0da')+c(x,590,9,'#1d2530')).join('')},
 // visa and passport help
 visa(){return r(0,0,1080,720,'#fbe7c4')+c(540,330,290,'#fff3d9')+plane(800,150,1,-14)+l('M180 250 Q420 60 660 168',C.navy,6,'stroke-dasharray="2 20"')+c(180,250,13,C.red)+cloud(200,110,.9)+r(0,600,1080,120,'#c98d52')+r(0,600,1080,12,'#a8713f')+
  g('translate(560 200) rotate(7)',r(0,0,330,420,'#fff',14,'stroke="#d8dee6" stroke-width="5"')+r(26,30,140,20,C.navy2,8)+[86,120,154].map(y=>r(26,y,275,13,'#cfd8e2',6)).join('')+r(26,196,104,124,'#dcecf5',8)+c(78,240,24,'#a86f45')+p('M36 320 q42 -62 84 0z',C.green)+[206,238,270,302].map(y=>r(150,y,150,13,'#cfd8e2',6)).join('')+g('translate(232 356) rotate(-14)',r(-88,-36,176,72,'none',12,`stroke="${C.red}" stroke-width="7"`)+tx(0,17,48,C.red,'VISA')))+
  g('translate(230 190) rotate(-8)',r(8,10,310,430,'#00000022',22)+r(0,0,310,430,'#14603a',22)+r(0,0,26,430,'#0e4a2c',12)+tx(168,84,42,C.gold,'PASSPORT')+c(168,220,80,'none',`stroke="${C.gold}" stroke-width="7"`)+el(168,220,36,80,'none',`stroke="${C.gold}" stroke-width="6"`)+l('M88 220 H248 M102 178 H234 M102 262 H234',C.gold,6)+r(108,346,120,13,C.gold,6)+r(128,374,80,13,C.gold,6))+
  badge(905,330,true)},
 // air ticket promotion
 flight(){return `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cb8e6"/><stop offset="1" stop-color="#dff4fb"/></linearGradient></defs>`+r(0,0,1080,720,'url(#s)')+c(900,120,66,'#ffd873')+cloud(150,140,1.3)+cloud(690,90,.8,.9)+plane(560,270,2.5,-9)+cloud(90,420,1.5,.95)+cloud(830,440,1.7,.95)+p('M0 590 Q200 530 400 580 T800 570 T1080 575 V720 H0Z','#8ccf9f')+p('M0 640 Q280 590 560 636 T1080 625 V720 H0Z','#4fae73')+
  g('translate(300 560) rotate(-5)',r(6,8,470,128,'#00000022',18)+r(0,0,470,128,'#fff',18)+p('M0 18 Q0 0 18 0 H452 Q470 0 470 18 V36 H0Z',C.navy2)+l('M350 44 V124','#b8c4d0',4,'stroke-dasharray="6 11"')+tx(84,98,44,C.navy,'DAC')+l('M150 82 H218',C.green,6)+p('M214 68 L240 82 L214 96Z',C.green)+r(262,62,60,14,'#cfd8e2',6)+r(262,88,44,14,'#cfd8e2',6)+[0,9,20,27,39,48,58,68,77].map((i,n)=>r(372+i,54,n%3?4:7,56,C.navy)).join(''))},
 // hotel booking promotion
 hotel(){return r(0,0,1080,720,C.navy2)+c(880,120,54,'#ffe7a3')+c(905,104,48,C.navy2)+[[80,90],[210,50],[330,140],[700,60],[790,190],[990,230],[60,260],[150,190]].map(([x,y])=>c(x,y,4,'#fff')).join('')+p('M0 520 Q250 450 540 500 T1080 480 V720 H0Z','#1a5a46')+r(0,610,1080,110,'#3c4a5c')+
  r(290,120,500,500,'#fff6e3',14)+r(270,104,540,30,C.green,10)+r(400,40,280,72,C.gold,14)+tx(540,92,50,C.navy,'হোটেল')+[0,1,2].map(a=>[0,1,2,3].map(b=>{const on=(a*3+b*2)%5!=1;return r(328+b*112,166+a*104,80,74,on?'#ffd873':'#5b7697',8)+r(366+b*112,166+a*104,5,74,'#fff6e3')+r(322+b*112,240+a*104,92,9,'#d9c39a',4)}).join('')).join('')+
  p('M420 500 H660 L690 530 H390Z',C.red)+r(462,530,156,90,'#35445a',4)+r(537,530,6,90,C.gold)+r(440,612,200,16,'#d9c39a',4)+palm(190,625,1.3)+palm(900,625,1.3,-1)+
  r(806,560,54,62,'#f08a3c',9)+l('M822 560 V538 H844 V560','#c6d0da',6)}
};
