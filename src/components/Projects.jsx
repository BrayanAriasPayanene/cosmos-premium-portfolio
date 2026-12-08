import {useState} from 'react';
import {motion as M,useReducedMotion} from 'framer-motion';
import {ArrowUpRight} from 'lucide-react';
const projects = [
  { 
    title: 'Portafolio',
    description: 'Diseño personal con React y Tailwind CSS inspirado en el cosmos.',
    image: '/portafolio.jpg.webp',
    link: 'https://mi-portafolio-iota-two.vercel.app/',
  },
  {
    title: 'Contador de Clics',
    description: 'App para contar clics usando React funcional y hooks.',
    image: '/contador.jpg.webp',
    link: 'https://contador-de-clics-beryl.vercel.app/',
  },
  {
    title: 'CRUD Finanzauto',
    description: 'Gestión de clientes con React, hooks y almacenamiento local.',
    image: '/crud-finanzauto.jpg.webp',
    link: 'https://crud-finanzauto.vercel.app/crear',
  },
  {
    title: 'Tienda tecnológica',
    description: 'Aplicación de gestión de inventario y clientes con React y Hooks.',
    image: '/tecnologica.webp',
    link: 'https://inventario-frontend-eight.vercel.app/',
  },
  {
    title: 'API Clima 3D',
    description: 'Aplicación web que consume datos de una API de clima en tiempo real.',
    image: '/api-clima.webp',
    link: 'https://api-clima-3d.vercel.app/',
  },
];

export default function Projects({en=false}){const reduce=useReducedMotion();const [filter,setFilter]=useState("All");const tags=[["React","Tailwind"],["React","JavaScript"],["React","CRUD"],["React","CRUD"],["API","JavaScript"]];const titles=["Portfolio","Click counter","Finanzauto CRUD","Technology store","3D Weather API"];const descriptions=["Personal portfolio inspired by the cosmos.","Click counter built with React hooks.","Customer management with React and local storage.","Inventory and customer management application.","Web application consuming real-time weather data."];return <section id="projects" className="section wrap"><div className="section-head"><span className="eyebrow">03 / PORTFOLIO</span><h2>{en?"Selected projects.":"Proyectos seleccionados."}</h2><p>{en?"Applications I built to continue learning.":"Aplicaciones y experiencias que he desarrollado para seguir creciendo."}</p></div><div className="filters" aria-label={en?"Project filters":"Filtros de proyectos"}>{["All","React","JavaScript","Tailwind","CRUD","API"].map(t=><button key={t} aria-pressed={filter===t} onClick={()=>setFilter(t)}>{t==="All"?(en?"All":"Todos"):t}</button>)}</div><div className="project-grid">{projects.map((p,i)=>(filter==="All"||tags[i].includes(filter))&&<M.article key={p.title} className="glass project" initial={reduce?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:reduce?0:i%3*.08}}><div className="project-img"><img src={p.image} alt={'Captura de '+p.title} loading="lazy"/></div><div className="project-body"><span className="eyebrow">{en?"PROJECT":"PROYECTO"} 0{i+1}</span><h3>{en?titles[i]:p.title}</h3><p>{en?descriptions[i]:p.description}</p><div className="project-tags">{tags[i].map(t=><span key={t}>{t}</span>)}</div><a href={p.link} target="_blank" rel="noopener noreferrer" className="project-link">{en?"View project":"Ver proyecto"} <ArrowUpRight size={17}/></a></div></M.article>)}</div></section>}
