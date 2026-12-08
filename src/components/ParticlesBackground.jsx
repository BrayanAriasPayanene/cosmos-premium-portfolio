import {useEffect,useRef} from 'react';
export default function ParticlesBackground({active}){
 const ref=useRef(null);
 useEffect(()=>{
 if(!active)return;
 const canvas=ref.current,ctx=canvas.getContext('2d');if(!ctx)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let frame=0,w=0,h=0,stars=[],last=0;
 function resize(){w=window.innerWidth;h=window.innerHeight;const d=Math.min(window.devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);stars=Array.from({length:Math.min(170,Math.max(55,Math.round(w*h/8500)))},()=>({x:Math.random()*w,y:Math.random()*h,r:.3+Math.random()*1.15,a:Math.random()*6.28,v:.025+Math.random()*.09}));if(reduced.matches)draw(0,false)}
 function draw(t,animate=true){const dt=last?Math.min(t-last,40)/16.67:1;last=t;ctx.clearRect(0,0,w,h);for(const star of stars){if(animate){star.y-=star.v*dt;if(star.y<0)star.y=h;}ctx.globalAlpha=.25+.5*(.5+.5*Math.sin(t*.0008+star.a));ctx.fillStyle='#c4dbff';ctx.beginPath();ctx.arc(star.x,star.y,star.r,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;if(animate&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(draw)}
 function restart(){cancelAnimationFrame(frame);last=0;if(!document.hidden){if(reduced.matches)draw(0,false);else frame=requestAnimationFrame(draw)}}
 resize();restart();window.addEventListener('resize',resize);document.addEventListener('visibilitychange',restart);reduced.addEventListener('change',restart);return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',restart);reduced.removeEventListener('change',restart)};
 },[active]);
 return <div className="cosmos" aria-hidden="true">{active&&<><div className="nebula"/><canvas ref={ref}/><div className="meteor meteor-one"/><div className="meteor meteor-two"/></>}</div>
}