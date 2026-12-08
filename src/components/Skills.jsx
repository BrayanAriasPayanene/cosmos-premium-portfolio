import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss, SiJson, SiExpress } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-600 text-5xl" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-600 text-5xl" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-5xl" /> },
  { name: "React", icon: <FaReact className="text-cyan-400 text-5xl " /> },
  { name: "Tailwind", icon: <SiTailwindcss className="text-sky-400 text-5xl" /> },
  { name: "JSON", icon: <SiJson className="text-green-400 text-5xl" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-600 text-5xl" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-800 dark:text-gray-300 text-5xl" /> },
];

export default function Skills({en=false}){return <section id="skills" className="section wrap"><div className="section-head"><span className="eyebrow">02 / STACK</span><h2>{en ? "My technology stack." : "Mi universo tecnológico."}</h2><p>{en ? "Tools I use and technologies I continue to learn." : "Herramientas que utilizo y tecnologías que sigo aprendiendo."}</p></div><div className="skill-grid">{skills.map(skill=><div className="glass skill" key={skill.name}>{skill.icon}<strong>{skill.name}</strong></div>)}</div></section>}
