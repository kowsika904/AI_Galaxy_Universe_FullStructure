const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = {

x: null,

y: null,

radius: 120

};

window.addEventListener("mousemove",(e)=>{

mouse.x=e.x;

mouse.y=e.y;

});

window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

init();

});

class Particle{

constructor(x,y,size,dx,dy,color){

this.x=x;

this.y=y;

this.size=size;

this.dx=dx;

this.dy=dy;

this.color=color;

}

draw(){

ctx.beginPath();

ctx.arc(this.x,this.y,this.size,0,Math.PI*2);

ctx.fillStyle=this.color;

ctx.fill();

}

update(){

this.x+=this.dx;

this.y+=this.dy;

if(this.x>canvas.width||this.x<0)

this.dx=-this.dx;

if(this.y>canvas.height||this.y<0)

this.dy=-this.dy;

if(mouse.x!=null){

let dx=mouse.x-this.x;

let dy=mouse.y-this.y;

let distance=Math.sqrt(dx*dx+dy*dy);

if(distance<mouse.radius){

this.x-=dx/50;

this.y-=dy/50;

}

}

this.draw();

}

}

let particles=[];

function init(){

particles=[];

for(let i=0;i<400;i++){

let size=Math.random()*3+1;

let x=Math.random()*canvas.width;

let y=Math.random()*canvas.height;

let dx=(Math.random()-0.5)*1;

let dy=(Math.random()-0.5)*1;

let colors=[

"#ffffff",

"#00ffff",

"#8a2be2",

"#ff66ff",

"#66ccff"

];

let color=

colors[Math.floor(

Math.random()*colors.length

)];

particles.push(

new Particle(

x,

y,

size,

dx,

dy,

color

)

);

}

}

function connect(){

for(let a=0;a<particles.length;a++){

for(let b=a;b<particles.length;b++){

let dx=

particles[a].x-

particles[b].x;

let dy=

particles[a].y-

particles[b].y;

let distance=

dx*dx+dy*dy;

if(distance<6000){

ctx.beginPath();

ctx.strokeStyle=

"rgba(255,255,255,0.15)";

ctx.lineWidth=1;

ctx.moveTo(

particles[a].x,

particles[a].y

);

ctx.lineTo(

particles[b].x,

particles[b].y

);

ctx.stroke();

}

}

}

}

window.addEventListener("click",()=>{

for(let p of particles){

p.dx=(Math.random()-0.5)*8;

p.dy=(Math.random()-0.5)*8;

}

setTimeout(()=>{

for(let p of particles){

p.dx=(Math.random()-0.5);

p.dy=(Math.random()-0.5);

}

},500);

});

function animate(){

ctx.clearRect(

0,

0,

canvas.width,

canvas.height

);

for(let p of particles){

p.update();

}

connect();

requestAnimationFrame(

animate

);

}

init();

animate();