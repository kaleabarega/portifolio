import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaReact, FaNodeJs, FaGithub } from 'react-icons/fa';
import { SiTailwindcss, SiNextdotjs, SiMongodb, SiTypescript, SiFirebase } from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const works = [
  {
    id: 1,
    title: 'E-commerce Website',
    description: 'A premium, high-performance headless e-commerce platform built for scale. Featuring seamless animations, real-time inventory, and a bespoke user experience.',
    image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2000&auto=format&fit=crop',
    github: 'https://github.com/kaleabarega',
    tech: [
      { name: 'Next.js', icon: <SiNextdotjs /> },
      { name: 'React', icon: <FaReact /> },
      { name: 'Tailwind', icon: <SiTailwindcss /> },
    ],
  },
  {
    id: 2,
    title: 'Gaming Cafe Booking System',
    description: 'An immersive booking platform for premium gaming centers. Users can reserve stations, order food, and view live availability in a sleek dashboard.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2000&auto=format&fit=crop',
    github: 'https://github.com/kaleabarega',
    tech: [
      { name: 'React', icon: <FaReact /> },
      { name: 'TypeScript', icon: <SiTypescript /> },
      { name: 'Node.js', icon: <FaNodeJs /> },
      { name: 'MongoDB', icon: <SiMongodb /> },
    ],
  },
  {
    id: 3,
    title: 'Ethiopia Esports Platform',
    description: 'The official platform for PUBG Esports in Ethiopia. Features real-time tournament brackets, live streaming integration, and team rankings.',
    image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=2000&auto=format&fit=crop',
    github: 'https://github.com/kaleabarega',
    tech: [
      { name: 'React', icon: <FaReact /> },
      { name: 'Tailwind', icon: <SiTailwindcss /> },
      { name: 'Firebase', icon: <SiFirebase /> },
    ],
  }
];

const MyWorks: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -window.innerWidth * 0.85, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: window.innerWidth * 0.85, behavior: 'smooth' });
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        // Desktop Stacking Animation
        const cards = gsap.utils.toArray('.work-card-desktop') as HTMLElement[];
        
        // Pin the entire section for the duration of the cards animation
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: `+=${cards.length * 100}%`,
            pin: true,
            scrub: 1,
          }
        });

        cards.forEach((card, i) => {
          if (i === 0) return; // First card is already visible

          tl.fromTo(card, 
            { y: '100%', boxShadow: '0 -20px 40px rgba(0,0,0,0.8)' },
            { y: '0%', duration: 1, ease: 'power2.inOut' },
            i * 1 // Start time corresponds to its index
          );

          for (let j = 0; j < i; j++) {
            const prevCard = cards[j];
            const scaleDown = 1 - ((i - j) * 0.05); // 0.95, 0.90
            const pushUp = -((i - j) * 5); // -5%, -10%
            
            tl.to(prevCard, {
              scale: scaleDown,
              y: `${pushUp}%`,
              duration: 1,
              ease: 'power2.inOut',
            }, i * 1);
            
            const overlay = prevCard.querySelector('.card-overlay');
            if (overlay) {
              tl.to(overlay, {
                opacity: (i - j) * 0.4,
                duration: 1,
                ease: 'power2.inOut',
              }, i * 1);
            }
          }
        });
      });

      mm.add("(max-width: 767px)", () => {
        // Simple fade up for the mobile container
        gsap.fromTo(containerRef.current, 
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: containerRef.current, start: 'top 80%' } }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="works" className="w-full bg-[#0a0a0a] relative z-30 pt-16 md:pt-0 overflow-hidden" ref={containerRef}>
      
      <div className="h-screen w-full relative flex flex-col px-0 md:px-12 lg:px-24">
        
        {/* Fixed Title inside the pinned area */}
        <div className="w-full max-w-7xl mx-auto mt-6 md:mt-12 z-50 mb-4 md:mb-0 px-6 md:px-0">
          <h2 className="font-fancy text-4xl md:text-6xl font-bold tracking-tight text-white">
            My <span className="text-white/50 italic">Works.</span>
          </h2>
          <p className="text-white/50 mt-2 text-lg">Selected projects & case studies.</p>
        </div>

        {/* Cards Container — wraps both mobile arrows and cards */}
        <div className="flex-1 flex flex-col mt-0 md:mt-8 relative">

          {/* Mobile Navigation Arrows — centered, overlaid on cards */}
          <div className="md:hidden flex justify-center items-center gap-4 mb-3 relative z-50">
            <button onClick={scrollLeft} className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center bg-black/60 text-white active:scale-90 transition-transform">
              <ChevronLeft size={18} />
            </button>
            <span className="text-white/40 text-xs font-mono tracking-widest uppercase">Swipe</span>
            <button onClick={scrollRight} className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center bg-black/60 text-white active:scale-90 transition-transform">
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Cards scroll container */}
          <div 
            ref={scrollContainerRef}
            className="w-full max-w-7xl mx-auto relative h-[72vh] md:h-[75vh] flex overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none md:block perspective-1000 scrollbar-hide md:px-0"
          >
          
          {works.map((work, index) => (
            <div 
              key={work.id}
              className="work-card-desktop w-[calc(100vw-3rem)] shrink-0 md:w-full md:h-full relative md:absolute top-0 left-0 bg-[#121212] rounded-[2rem] border border-white/5 overflow-hidden flex flex-col md:flex-row shadow-2xl origin-top snap-center first:ml-6 last:mr-6 md:first:ml-0 md:last:mr-0"
              style={{ zIndex: index + 1 }}
            >
              {/* Dark Overlay for depth illusion */}
              <div className="card-overlay absolute inset-0 bg-black pointer-events-none opacity-0 z-20 transition-opacity duration-300" />
              
              {/* LEFT: Content */}
              <div className="w-full md:w-[45%] h-[55%] md:h-full p-6 md:p-12 lg:p-16 flex flex-col justify-center relative z-10">
                <span className="text-white/30 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-4 md:mb-6 block">
                  0{index + 1} // Selected Work
                </span>
                <h3 className="font-fancy text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 tracking-tight leading-tight">
                  {work.title}
                </h3>
                <p className="text-white/60 text-xs md:text-base lg:text-lg mb-6 md:mb-8 max-w-md leading-relaxed line-clamp-3 md:line-clamp-none">
                  {work.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-6 md:mb-12">
                  {work.tech.map((t, i) => (
                    <div key={i} className="group/icon relative flex items-center justify-center cursor-pointer">
                      <div className="text-xl md:text-2xl lg:text-3xl text-white/40 group-hover/icon:text-white transition-colors duration-300">
                        {t.icon}
                      </div>
                      <span className="absolute -top-10 bg-black text-white text-[10px] md:text-xs px-2 py-1 md:px-3 md:py-1.5 rounded opacity-0 group-hover/icon:opacity-100 transition-opacity whitespace-nowrap border border-white/10 shadow-xl pointer-events-none">
                        {t.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 mt-auto md:mt-0">
                  <button className="btn-premium group flex items-center gap-2 md:gap-3 w-max px-5 py-2.5 md:px-8 md:py-4 bg-white text-black rounded-full font-semibold text-xs md:text-base">
                    View Project <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
                  </button>
                  <a
                    href={work.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-premium flex items-center gap-2 w-max px-5 py-2.5 md:px-6 md:py-4 border border-white/20 text-white rounded-full font-semibold text-xs md:text-base hover:border-white/60 hover:bg-white/5 transition-all duration-300"
                  >
                    <FaGithub size={16} /> GitHub
                  </a>
                </div>
              </div>

              {/* RIGHT: Image */}
              <div className="w-full md:w-[55%] h-[45%] md:h-full relative overflow-hidden group border-t md:border-t-0 md:border-l border-white/5 bg-[#0a0a0a]">
                {/* Very subtle parallax container */}
                <div className="w-full h-full transform scale-110">
                  <img 
                    src={work.image} 
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyWorks;
