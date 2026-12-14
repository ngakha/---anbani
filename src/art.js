const svg=(s,v='0 0 160 120')=>'<svg viewBox="'+v+'" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
const oval=(x,y,r,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'"/>';
const box=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const pathArt=(d,c,stroke='none',w=0)=>'<path d="'+d+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const group=(s,x,y,z=1,r=0)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+z+')">'+s+'</g>';
const white='#fff',navy='#393275',gold='#ffcf35',red='#ff526d',blue='#27b5fa',purple='#9057f9';
function pine(x,y,z=1,c='#13b570'){
 return group(box(-6,-35,12,36,6,'#b26941')+[-39,-56,-71].map((a,j)=>group(pathArt('M0 -27L-24 9Q0 20 24 9Z',c,c,8)+pathArt('M0 -28L-20 10Q-8 14 0 12Z','#fff3'),0,a,1-j*.15)).join(''),x,y,z)
}
function fishArt(c){
 return pathArt('M50 53 Q-5 -3 17 59 Q-5 122 50 70Z',c)+pathArt('M67 31Q61 4 98 19L110 38Z',c)+oval(90,60,58,39,c)+oval(92,78,40,16,'#fff4')+oval(111,49,13,14,white)+oval(114,50,7,9,navy)+oval(116,47,3,3,white)+pathArt('M123 69Q133 76 140 65','none',navy,4)+oval(67,63,19,12,'#fff7')
}
function illustration(k){
 let s='';
 if(k==='forest')s=pine(40,108,.8)+pine(119,108,1,'#137787')+pine(77,111,1.1,'#20ca75')+oval(78,83,12,12,gold)+oval(78,83,6,6,white);
 if(k==='fish')s=oval(80,94,78,19,'#40cbff')+group(fishArt('#ff873b'),0,-3)+oval(143,18,8,8,white)+oval(155,3,4,4,white);
 if(k==='balloon')s=[red,blue,gold].map((c,j)=>group(pathArt('M0 30Q-9 48 0 75','none',navy,2)+oval(0,0,29,34,c)+oval(-11,-12,7,10,'#fff9')+pathArt('M0 27L-6 40H6Z',c),[40,120,80][j],[50,50,28][j],1,[-24,24,0][j])).join('');
 if(k==='trace')s=[27,125,76].map((x,j)=>group(box(-18,0,36,56,6,j===2?'#fff5d1':white)+box(-12,-15,4,16,2,navy)+pathArt('M-9 -15V-29L14 -22Z',red)+pathArt('M-24 0L0 -35L24 0Z',j===2?red:purple)+box(-6,9,12,21,6,blue),x,j===2?41:62)).join('')+box(23,78,111,37,6,'#ffd974')+box(62,83,28,32,14,navy);
 if(k==='paint')s=pathArt('M35 94C-33 28 85 -14 128 29Q169 71 110 68Q82 65 96 87Q109 128 35 94','#ffdc94','#cd7441',4)+inks.slice(0,5).map((c,j)=>oval([39,32,58,87,114][j],[77,48,29,30,45][j],11,11,c)).join('')+group(box(-6,-54,12,80,6,purple)+box(-8,14,16,16,2,white)+pathArt('M-8 29Q-22 40 -3 53Q4 56 2 68Q26 37 8 29Z',red),111,56,1,35);
 if(k==='train')s=box(32,25,21,50,5,navy)+box(24,19,37,15,6,red)+box(12,52,127,44,12,blue)+box(82,19,59,79,6,red)+box(73,11,76,15,7,gold)+box(94,32,33,29,6,'#bdffff')+box(7,79,142,16,7,purple)+[32,72,118].map(x=>oval(x,97,17,17,navy)+oval(x,97,9,9,gold)).join('')+oval(44,5,12,9,white);
 if(k==='memory'||k==='first')s=[-14,12].map((r,j)=>group(box(-36,-45,72,90,10,white)+box(-30,-39,60,78,8,j?purple:red)+'<text text-anchor="middle" y="13" fill="white" font-size="48">'+(j&&k==='first'?'?':'ა')+'</text>',j?107:49,j?64:52,1,r)).join('');
 if(k==='puzzle')s=group(box(15,11,66,95,12,blue)+box(84,11,54,95,12,gold)+oval(81,58,18,18,blue)+oval(44,11,14,14,blue)+oval(138,56,14,14,gold)+oval(111,11,13,13,'#83da77'),4,3,.97,-4);
 return svg(oval(80,108,68,10,'#35785445')+s)
}
function landscape(){
 let seed=15;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 let coast='M235 154 Q354 70 536 118 Q722 153 895 108 Q1139 75 1200 219 Q1240 282 1161 348 Q1394 471 1170 580 Q1290 759 1031 786 Q844 852 639 780 Q345 861 190 742 Q108 667 195 578 Q-7 466 179 350 Q99 226 235 154Z';
 let s='<defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#62dbfc"/><stop offset="1" stop-color="#13b5dd"/></linearGradient><linearGradient id="land" x2=".3" y2="1"><stop stop-color="#caf66a"/><stop offset="1" stop-color="#78da63"/></linearGradient></defs>'+box(0,0,1360,900,0,'url(#sea)');
 for(let j=0;j<100;j++)s+=group(pathArt('M0 0q10 8 20 0q10 8 20 0','none','#ffffff63',4),rand()*1360,rand()*900,.4+rand());
 s+=group(pathArt(coast,'#34e5ed','#83fafa',65),0,24)+group(pathArt(coast,'#e6a34e','#e6a34e',40),0,18)+pathArt(coast,'#ffe397','#ffe397',40)+group(pathArt(coast,'#56bf68'),0,12)+pathArt(coast,'url(#land)');
 const road='M340 249Q480 152 680 233T1020 250C1301 370 1159 477 1020 454Q859 409 680 470T340 457C51 415 137 703 340 670Q515 600 680 681T1020 675';
 s+=pathArt(road,'none','#ffdf96',38)+pathArt(road,'none','#fff8cf',6).replace('<path','<path stroke-dasharray="12 20"');
 for(let j=0;j<160;j++){
 const x=212+rand()*916,y=165+rand()*576;
 s+=rand()<.72?group(pathArt('M-6 0L-10 -6M0 0L1 -9M6 0L11 -5','none','#439f544f',4),x,y,rand()*.7+.5):oval(x,y,6,6,white)+oval(x,y,3,3,'#ffb237')
 }
 for(const [x,y] of [[196,309],[484,363],[846,206],[1140,310],[155,517],[526,573],[833,604],[1111,755],[510,758],[906,762]]){
 s+=pine(x-24,y,.54)+pine(x+8,y,.83,'#148e71')+pine(x+33,y+12,.5,'#23ba74')
 }
 return s
}
