import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, MonitorSmartphone, LayoutTemplate } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const AboutMe: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        }
      });

      // Cool Blur/Shade reveal for elements
      tl.fromTo('.about-anim', 
        { opacity: 0, y: 60, filter: 'blur(10px)', scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)',
          scale: 1,
          duration: 1.2, 
          stagger: 0.15, 
          ease: 'power3.out',
        }
      );

      // Parallax effect on the background glow
      gsap.to('.bg-glow-parallax', {
        y: 200,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      id="about" 
      className="w-full bg-[#050505] relative py-24 md:py-32 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Subtle futuristic background glow */}
      <div className="bg-glow-parallax absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto mb-12 md:mb-20 relative z-10">
        <h2 className="font-fancy text-4xl md:text-6xl font-bold tracking-tight text-white">
          About <span className="text-white/50 italic">Me.</span>
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center relative z-10">
        
        {/* LEFT: Portrait Image */}
        <div className="about-anim lg:col-span-5 relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden group">
          {/* High-tech border glow */}
          <div className="absolute inset-0 border border-white/10 rounded-3xl z-20 pointer-events-none group-hover:border-blue-500/30 transition-colors duration-500" />
          
          <img 
            src="/kaleab.png" 
            alt="Kaleab - Web Developer" 
            className="w-full h-full object-cover object-center transform transition-transform duration-[2s] group-hover:scale-105"
          />
          
          {/* Subtle gradient overlay at bottom for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80 z-10" />
        </div>

        {/* RIGHT: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="about-anim">
            <span className="text-blue-500/80 font-mono text-sm tracking-[0.2em] uppercase mb-4 block">
              // Who I Am
            </span>
            <h2 className="font-fancy text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
              Engineering the <span className="text-white/50 italic">Future</span> of the Web.
            </h2>
          </div>

          <div className="about-anim space-y-6 text-white/70 text-base md:text-lg lg:text-xl font-light max-w-2xl leading-relaxed mb-10">
            <p>
              I'm a passionate Full Stack Web Developer and UI/UX enthusiast based in Ethiopia. 
              I specialize in bridging the gap between elegant design and robust backend architecture to deliver seamless digital experiences.
            </p>
            <p>
              From building high-performance headless e-commerce platforms to engineering immersive gaming café booking systems and official esports platforms, my goal is to craft modern applications that are as visually stunning as they are technically sound.
            </p>
          </div>

          {/* Highlighted Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
            
            <div className="about-anim group">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors duration-300">
                <Code2 className="text-white/60 group-hover:text-blue-400 transition-colors" size={24} />
              </div>
              <h4 className="text-white font-semibold mb-2">Frontend Engineering</h4>
              <p className="text-sm text-white/50 leading-relaxed">
                Writing clean, scalable, and highly optimized code for modern browsers.
              </p>
            </div>

            <div className="about-anim group">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors duration-300">
                <LayoutTemplate className="text-white/60 group-hover:text-blue-400 transition-colors" size={24} />
              </div>
              <h4 className="text-white font-semibold mb-2">UI/UX Design</h4>
              <p className="text-sm text-white/50 leading-relaxed">
                Crafting pixel-perfect, intuitive interfaces with a focus on user experience.
              </p>
            </div>

            <div className="about-anim group">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors duration-300">
                <MonitorSmartphone className="text-white/60 group-hover:text-blue-400 transition-colors" size={24} />
              </div>
              <h4 className="text-white font-semibold mb-2">Full Stack Dev</h4>
              <p className="text-sm text-white/50 leading-relaxed">
                Building end-to-end applications from database architecture to deployment.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutMe;
