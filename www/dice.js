(function(){
let busy=false;
const patterns={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function draw(id,n){
const el=document.getElementById(id);
el.innerHTML='';
for(let i=0;i<9;i++){
const p=document.createElement('i');
if(patterns[n].includes(i))p.className='pip';
el.appendChild(p);
}}
window.marsRollDice=function(){
if(busy)return;
busy=true;
const a=1+Math.floor(Math.random()*6);
const b=1+Math.floor(Math.random()*6);
const d1=document.getElementById('marsDie1');
const d2=document.getElementById('marsDie2');
d1.classList.remove('rolling');d2.classList.remove('rolling');
void d1.offsetWidth;
d1.classList.add('rolling');d2.classList.add('rolling');
setTimeout(function(){
draw('marsDie1',a);draw('marsDie2',b);
document.getElementById('marsDiceResult').textContent='مجموع: '+(a+b)+' | '+a+' + '+b;
d1.classList.remove('rolling');d2.classList.remove('rolling');
busy=false;
},650);
};
draw('marsDie1',1);draw('marsDie2',1);
})();
