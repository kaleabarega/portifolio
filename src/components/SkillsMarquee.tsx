import React from 'react';
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGithub, FaFigma } from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiNextdotjs, SiExpress, SiMongodb, SiTailwindcss, SiWebflow } from 'react-icons/si';

const skills = [
  { name: 'HTML5', icon: <FaHtml5 className="text-[#E34F26]" /> },
  { name: 'CSS3', icon: <FaCss3Alt className="text-[#1572B6]" /> },
  { name: 'JavaScript', icon: <SiJavascript className="text-[#F7DF1E]" /> },
  { name: 'TypeScript', icon: <SiTypescript className="text-[#3178C6]" /> },
  { name: 'React', icon: <FaReact className="text-[#61DAFB]" /> },
  { name: 'Next.js', icon: <SiNextdotjs className="text-white" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-[#339933]" /> },
  { name: 'Express', icon: <SiExpress className="text-white" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-[#47A248]" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#06B6D4]" /> },
  { name: 'GitHub', icon: <FaGithub className="text-white" /> },
  { name: 'Figma', icon: <FaFigma className="text-[#F24E1E]" /> },
  { name: 'Webflow', icon: <SiWebflow className="text-[#4353FF]" /> },
];

const SkillsMarquee: React.FC = () => {
  return (
    <section id="skills" className="w-full bg-[#050505] py-20 overflow-hidden relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-12">
        <h3 className="font-fancy text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
          Tools <span className="text-white/50">& Technologies</span>
        </h3>
        <p className="text-white/50 text-sm md:text-base">The stack I use to build modern digital experiences.</p>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative w-full flex overflow-x-hidden group">
        
        {/* Left/Right fading gradients for smooth entering/exiting */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

        {/* Marquee Track (Double array for infinite loop) */}
        <div className="flex animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap">
          {[...skills, ...skills, ...skills, ...skills].map((skill, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 px-6 py-3 mx-4 bg-[#111] border border-white/10 rounded-full hover:bg-white/10 hover:border-white/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 cursor-default"
            >
              <div className="text-2xl drop-shadow-md">{skill.icon}</div>
              <span className="text-white/80 font-medium tracking-wide">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsMarquee;
