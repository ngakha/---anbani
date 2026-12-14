// Illustrations share a 1440 x 880 landscape and 100-unit produce icons.
const orchard=(()=>{
 const p=pathArt,o=oval,r=box,g=group,w='#fffaf0',wood='#a55b3b';
 const art=s=>svg(s,'0 0 100 100');
 const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
 const leaf=(x,y,a,c='#219b59')=>g(p('M0 0Q-30 -6 -24 -32Q4 -30 0 0Z',c)+p('M0 0L-16 -20','none','#ffffff55',2),x,y,1,a);
 const bloom=(c=gold)=>repeat(7,i=>g(o(0,-12,8,12,c),0,0,1,360*i/7))+o(0,0,9,9,'#a4532b')+o(-2,-3,4,3,'#dc8233');
 const cap=p('M50 22L27 16L36 29L20 35L42 36L50 46L59 35L80 33L64 26L73 15Z','#158654')+p('M50 26Q51 11 60 7','none','#219552',6);
 const fruits=[
 gardenArt.carrot,
 o(50,58,44,36,'#d6312b')+o(50,52,43,35,'#ff5033')+o(28,47,8,12,'#ff9982')+cap,
 p('M50 96C39 96 6 62 10 42Q14 12 50 24Q86 12 90 42C94 62 61 96 50 96','#f32c50')+repeat(10,i=>o(25+i%4*16+Math.floor(i/4)*4,40+Math.floor(i/4)*16,2.6,4,'#ffce75'))+cap,
 o(50,53,46,40,'#157c57')+o(49,49,44,37,'#64c932')+repeat(5,i=>p('M'+(25+i*12)+' 20Q'+(4+i*22)+' 51 '+(25+i*12)+' 81','none','#239448',6))+o(30,32,8,5,'#fff5'),
 gardenArt.apple,
 o(42,59,36,34,'#ff906b')+o(64,58,29,32,'#ff765c')+o(36,52,26,26,'#ffb86a')+leaf(50,30,7)+leaf(50,30,86,'#68bc35'),
 p('M50 93V50','none','#118552',7)+leaf(50,88,5)+leaf(50,88,90)+g(bloom(),50,37,1.45),
 o(50,86,30,7,'#6c391e28')+p('M50 7C29 7 4 55 22 77Q50 102 78 77C96 55 71 7 50 7','#f2d4ad','#c88352',3)+o(44,48,23,31,'#fff7df'),
 r(31,9,38,39,8,'#c4e8ff')+r(20,33,60,61,13,'#6ab7db')+r(24,37,52,52,11,white)+r(28,7,44,15,6,'#ea6548')+o(50,63,15,16,'#7ed9ff'),
 o(50,52,43,42,'#ad75de')+repeat(5,i=>p('M'+(24+i*11)+' 26Q'+(3+i*11)+' 50 '+(26+i*11)+' 82','none','#e3bdff',5))+p('M17 52Q62 12 86 59M18 65Q56 25 82 71','none','#efd3ff',6)
 ];
 const heart=p('M50 89C-29 34 25 -9 50 26C75 -9 129 34 50 89','#fa5270');
 const droplet=p('M50 6Q-15 88 50 94Q115 88 50 6','#24bfff',white,5)+o(39,61,6,11,'#b2fcff');
 const shovel=g(r(43,6,14,60,4,wood)+r(30,3,40,16,6,'#ffd551')+p('M23 50H77V72Q74 88 50 97Q26 88 23 72Z','#708cb5',white,4)+p('M34 66Q34 77 49 84','none','#c4e5ff',5),46,-19,.95,36);
 const basket=p('M20 49C20 -4 80 -4 80 49','none',wood,8)+g(fruits[4],8,13,.5)+g(fruits[0],55,10,.53)+p('M5 44H95L82 92H18Z','#ee9835',wood,4)+r(3,42,94,12,6,'#ffcf69')+p('M19 66H81M22 79H78','none','#ae6426',5);
 const hammer=g(r(39,26,20,70,7,wood)+r(40,12,34,30,4,'#647cab')+p('M42 11Q17 9 7 36Q31 26 42 35Z','#647cab')+r(69,8,21,39,4,'#324372')+r(45,15,19,6,3,'#b0c6ed'),43,-13,.96,37);
 const shears=p('M20 12L70 73M80 12L30 73','none','#50698d',10)+o(28,74,16,16,red)+o(72,74,16,16,red)+o(28,74,8,8,w)+o(72,74,8,8,w)+o(50,48,5,5,white);
 const sack=p('M28 10H72L64 32C111 84 79 97 50 95C21 97 -11 84 36 32Z','#f8bd62',wood,4)+r(29,24,42,10,4,'#c85436')+leaf(56,77,5)+leaf(56,77,87);
 const fence=repeat(2,i=>r(1,33+i*23,100,12,4,'#b56632')+r(1,31+i*23,100,9,4,'#ffce83'))+repeat(3,i=>g(p('M0 80V21L7 12L15 21V80Z','#ffdf9b','#ba7740',3)+o(7,38,2,2,wood),3+i*40,0));
 const stones=repeat(4,i=>o(23+i%2*50,32+Math.floor(i/2)*32,22,14,'#b58966')+o(23+i%2*50,28+Math.floor(i/2)*32,22,14,'#ffdfa3'));
 const flowers=[red,'#fff',gold].map((c,i)=>g(fruits[6].replaceAll(gold,c),i*28,30-(i%2)*22,.5)).join('');
 function house(col=0,big=false,animal=false){
 const roof=['#e65036','#804ee0','#158eb1','#e89023'][col],side=['#aa332f','#563697','#156282','#ab5f25'][col];
 let s=o(116,176,114,23,'#35532538');
 if(big)s+=g(r(5,85,92,87,4,'#ffdd8f')+p('M-6 95L59 37L107 73L106 93Z',roof)+r(21,108,38,36,5,blue),-36,7);
 s+=p('M26 94L84 39L144 88V183L26 167Z','#fff0be')+p('M144 88L212 65V165L144 183Z','#edb768')+
 p('M21 155L144 171L216 154V168L144 187L21 171Z','#bf7448')+r(163,17,24,61,3,'#b95837')+r(159,13,32,12,3,'#ffae67')+
 p('M80 24L154 11L229 80L150 102Z',side,side,9)+p('M80 19L154 6L229 73L150 94Z',roof)+
 repeat(4,i=>g(p('M0 0L77 -16','none','#ffdb963d',5),92+i*15,34+i*15))+
 p('M11 91L80 25L151 101','none',side,20)+p('M11 84L80 18L151 94','none',roof,18)+p('M11 77L80 11L151 87','none','#fff2b4',5)+
 r(51,99,46,76,8,wood)+r(56,103,36,68,6,animal?'#533443':'#219ca5')+o(85,139,4,4,gold)+
 o(81,74,18,18,w)+o(81,74,13,13,'#60c5ec')+p('M81 61V87M68 74H94','none',w,4)+
 r(157,102,39,40,4,w)+r(162,107,29,29,3,'#60c5ec')+p('M176 105V138M161 121H193','none',w,4)+
 g(flowers,103,126,.65);
 return s
 }
 const mill=p('M36 176L54 44H114L137 176Z','#ffdf9a','#b26b40',4)+p('M33 60L83 5L139 60Z',red)+r(68,123,31,55,12,wood)+
 '<g class="blades">'+repeat(4,i=>g(p('M0 0L-8 -88H17V-36L3 -30V0Z',w,wood,3)+r(-4,-81,16,27,2,'#ffcf5f'),84,74,1,i*90))+'</g>'+o(84,74,12,12,'#f05d47');
 const greenhouse=p('M7 62L59 11L161 6L213 46V125L118 142L7 130Z','#a9eddb','#308c74',6)+g(flowers,34,35,1.2)+g(flowers,126,45,.86)+p('M9 64L118 73L213 46M60 11L118 73V141M68 69V135M160 6L213 46M166 62V131M109 8L166 62','none',w,7);
 const tree=o(59,62,50,47,'#1eac60')+o(28,56,28,30,'#37bc51')+o(85,47,32,33,'#3ec051')+o(54,34,37,32,'#8fd941')+o(44,16,13,6,'#d3f18c');
 function plant(k,step){
 if(!step)return leaf(54,90,12)+leaf(54,90,82);
 if(k===4||k===5)return r(46,51,10,45,5,wood)+g(tree,2,-5,.83)+(step===2?[[12,28],[39,9],[58,37]].map(([x,y])=>g(fruits[k],x,y,.3)).join(''):'');
 if(step===1)return leaf(50,95,-10)+leaf(50,87,118)+leaf(50,73,37)+r(47,52,6,39,3,'#278d50');
 return g(fruits[k],-2,23,.76,-10)+g(fruits[k],41,18,.64,11)
 }
 function critter(k){
 const colour=[w,creamFarm,'#fff9e9',white][k];
 return o(78,101,67,12,'#30572738')+r(64,79,12,25,5,wood)+r(110,80,12,25,5,wood)+o(134,63,14,16,colour)+o(88,63,50,36,colour)+(k===1?o(105,52,18,16,navy):k===2?repeat(5,i=>o(48+i*18,38,17,15,w)):'')+g(k===3?gardenArt.bunny:animalFace([5,2,3][k],false,true),0,-1,.97)
 }
 const creamFarm='#ffeac7';
 const blade=leaf(0,0,14)+leaf(0,0,91);
 function scenery(){
 let s='<defs><linearGradient id="farmGrass" x2="0" y2="1"><stop stop-color="#cef167"/><stop offset="1" stop-color="#77cf53"/></linearGradient></defs>'+r(-1200,-500,3840,750,0,'#8de3ff');
 for(const [x,y] of [[42,86],[940,47],[1310,103],[388,121]])s+=o(x,y,115,25,white)+o(x+30,y-26,52,38,white);
 s+=p('M0 180Q211 5 465 153Q746 12 928 132Q1140 7 1440 176V370H0Z','#59bf95')+p('M-1200 208H0Q360 102 740 180Q1160 93 1440 202H2640V1450H-1200Z','url(#farmGrass)');
 for(let n=0;n<31;n++)s+=pine(n*54,188+n%5*13,.56+(n%4)*.15,n%2?'#16a176':'#168264');
 for(const [x,y] of [[7,251],[1308,269],[1410,332],[399,214],[903,230],[38,749],[1296,761],[1389,641]])s+=r(x-8,y-30,16,54,6,wood)+g(tree,x-64,y-121,1.15);
 s+=p('M-60 388Q363 340 768 358Q983 361 885 534Q754 730 914 926','none','#e5b25b',63)+p('M-60 382Q363 334 768 352Q983 355 885 528Q754 724 914 920','none','#ffdd88',54);
 for(let i=0;i<193;i++){
 const x=(i*277)%1420,y=202+i*123%663;
 if(y>335&&y<399)continue;
 s+=i%6?g(blade,x,y,.18+i%3*.04):g(bloom(i%12?white:'#ff8e81'),x,y,.43)
 }
 s+=o(22,523,136,106,'#55b254')+o(21,511,130,104,'#c6f9c8')+o(18,510,123,96,'#42c4ed')+o(46,501,75,60,'#21b0e6')+'<g class="ripples">'+p('M2 452h62M44 503h70M4 551h55','none','#c1fcfc',6)+'</g>'+o(85,556,25,12,'#2dbe76')+g(bloom('#ffddeb'),84,549,.62);
 s+=g(gardenArt.chick,38,464,.54)+g(leaf(34,583,32),0,0)+g(bloom('#ffdf39'),24,570,.48);
 s+=r(950,317,425,392,60,'#80ca4d')+r(947,306,423,383,54,'#b3e563');
 for(let j=0;j<5;j++)s+=g(fence,950+j*82,270,.86)+g(fence,950+j*82,645,.86);
 for(let j=0;j<3;j++)s+='<g class="butterfly">'+g(o(-9,-5,8,12,['#ff7083','#ffb924','#ad73fa'][j])+o(9,-5,8,12,['#ff7083','#ffb924','#ad73fa'][j])+o(0,0,3,10,navy),[425,930,122][j],[239,275,657][j])+'</g>';
 return s
 }
 function island(){
 return svg(o(240,241,232,57,'#a4faff')+o(240,228,223,58,'#ffcb64')+o(240,210,214,56,'#88db57')+pine(390,210,1.4)+g(house(),118,28,1.06)+g(fence,48,158)+g(critter(1),270,130,1.06)+g(fruits[0],106,144,.93,-10),'0 0 480 310')
 }
 return {art,fruits,basket,hammer,shears,sack,heart,shovel,droplet,fence,flowers,stones,house,greenhouse,mill,plant,critter,scenery,island}
})();
