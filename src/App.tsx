import React, { useEffect, useLayoutEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import MyWorks from './components/MyWorks';
import AboutMe from './components/AboutMe';
import SkillsMarquee from './components/SkillsMarquee';
import ContactFooter from './components/ContactFooter';
import { ArrowRight, User } from 'lucide-react';
import { FaReact, FaHtml5, FaCss3Alt, FaNodeJs } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss, SiTypescript } from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroImageContainerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add({
        isDesktop: "(min-width: 1024px)",
        isTablet: "(min-width: 768px) and (max-width: 1023px)",
        isMobile: "(max-width: 767px)"
      }, (context) => {
        // @ts-ignore
        const { isDesktop, isTablet, isMobile } = context.conditions;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=200%',
            pin: pinnedRef.current,
            scrub: 1,
          },
        });

        // 1. Hero Text fades out and moves left
        tl.to(heroTextRef.current, {
          opacity: 0,
          x: -100,
          duration: 1,
          ease: 'power2.inOut',
        }, 0);

        // 2. Dark Overlay fades out
        tl.to(overlayRef.current, {
          opacity: 0,
          duration: 1,
          ease: 'power2.inOut',
        }, 0);

        // 3. Hero Image Container animates from 100vw/100vh to a smaller column layout
        // Using top/left/width/height to smoothly change crop
        tl.to(heroImageContainerRef.current, {
          width: isDesktop ? '40vw' : (isTablet ? '60vw' : '85vw'),
          height: isDesktop ? '80vh' : (isTablet ? '60vh' : '45vh'),
          left: isDesktop ? '55vw' : (isTablet ? '20vw' : '7.5vw'),
          top: isDesktop ? '10vh' : (isTablet ? '5vh' : '5vh'),
          borderRadius: '24px',
          duration: 2,
          ease: 'power2.inOut',
        }, 0);

        // 4. About Section (Text) fades in and slides up
        tl.fromTo(aboutRef.current, {
          opacity: 0,
          y: 50,
          x: 0,
        }, {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: 'power2.out',
        }, 0.5);
      });
    }, containerRef);

    // Refresh ScrollTrigger after a slight delay to ensure dynamic pinning height is calculated
    // This fixes the ContactFooter not being visible because it's triggering too early
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);
    
    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white font-sans selection:bg-white/30 overflow-x-hidden w-full p-0 m-0">
      <Navbar />

      {/* Scroll track container */}
      <div id="home" ref={containerRef} className="h-[300vh] w-full max-w-none relative z-20 p-0 m-0">
        {/* Pinned Viewport */}
        <div
          ref={pinnedRef}
          className="h-[100vh] w-full max-w-none relative overflow-hidden bg-[#0a0a0a] p-0 m-0"
        >

          {/* Revealed Next Section */}
          <div
            ref={aboutRef}
            className="absolute left-0 top-[55vh] lg:top-0 h-[45vh] lg:h-[100vh] w-full lg:w-[50vw] flex flex-col justify-center p-6 sm:p-12 lg:p-24 xl:p-32 opacity-0 z-20 pointer-events-auto"
          >
            <div className="w-full max-w-2xl">
              <h2 className="font-fancy text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 tracking-tight leading-tight">
                I build <span className="text-white/50 italic">digital experiences</span> that make impact.
              </h2>
              <div className="space-y-4 text-sm sm:text-base md:text-lg lg:text-xl text-white/70 max-w-xl mb-6 md:mb-8">
                <p>
                  Bridging the gap between flawless engineering and stunning aesthetics.
                  I create scalable applications that don't just work—they leave a lasting impression.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mt-2">
                <button className="btn-premium flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-white text-black rounded-full font-semibold text-sm md:text-base">
                  View Work <ArrowRight size={16} />
                </button>
                <button className="btn-premium flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 border border-white/30 rounded-full font-semibold bg-white/5 backdrop-blur-md text-sm md:text-base">
                  <User size={16} /> About Me
                </button>
              </div>

              {/* Tech Stack Icons */}
              <div className="mt-8 md:mt-12 flex flex-wrap gap-6 md:gap-8 items-center">
                <div className="group relative flex flex-col items-center justify-center cursor-pointer">
                  <FaReact className="text-3xl sm:text-4xl text-white/50 group-hover:text-[#61DAFB] group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(97,218,251,0.6)] transition-all duration-300" />
                  <span className="absolute -top-8 bg-black/90 text-white/90 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">React</span>
                </div>
                <div className="group relative flex flex-col items-center justify-center cursor-pointer">
                  <SiJavascript className="text-3xl sm:text-4xl text-white/50 group-hover:text-[#F7DF1E] group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(247,223,30,0.6)] transition-all duration-300" />
                  <span className="absolute -top-8 bg-black/90 text-white/90 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">JavaScript</span>
                </div>
                <div className="group relative flex flex-col items-center justify-center cursor-pointer">
                  <SiTypescript className="text-3xl sm:text-4xl text-white/50 group-hover:text-[#3178C6] group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(49,120,198,0.6)] transition-all duration-300" />
                  <span className="absolute -top-8 bg-black/90 text-white/90 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">TypeScript</span>
                </div>
                <div className="group relative flex flex-col items-center justify-center cursor-pointer">
                  <FaHtml5 className="text-3xl sm:text-4xl text-white/50 group-hover:text-[#E34F26] group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(227,79,38,0.6)] transition-all duration-300" />
                  <span className="absolute -top-8 bg-black/90 text-white/90 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">HTML5</span>
                </div>
                <div className="group relative flex flex-col items-center justify-center cursor-pointer">
                  <FaCss3Alt className="text-3xl sm:text-4xl text-white/50 group-hover:text-[#1572B6] group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(21,114,182,0.6)] transition-all duration-300" />
                  <span className="absolute -top-8 bg-black/90 text-white/90 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">CSS3</span>
                </div>
                <div className="group relative flex flex-col items-center justify-center cursor-pointer">
                  <SiTailwindcss className="text-3xl sm:text-4xl text-white/50 group-hover:text-[#06B6D4] group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(6,182,212,0.6)] transition-all duration-300" />
                  <span className="absolute -top-8 bg-black/90 text-white/90 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">Tailwind</span>
                </div>
                <div className="group relative flex flex-col items-center justify-center cursor-pointer">
                  <FaNodeJs className="text-3xl sm:text-4xl text-white/50 group-hover:text-[#339933] group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(51,153,51,0.6)] transition-all duration-300" />
                  <span className="absolute -top-8 bg-black/90 text-white/90 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">Node.js</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image Container */}
          <div
            ref={heroImageContainerRef}
            className="absolute inset-0 w-full h-[100vh] z-10 overflow-hidden m-0 p-0"
          >
            {/* Dark gradient overlay on left for text readability */}
            <div ref={overlayRef} className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent z-10 pointer-events-none" />

            <img
              src="/hero-image.png"
              alt="Kaleab"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>

          {/* Hero Text */}
          <div
            ref={heroTextRef}
            className="absolute z-20 top-[40%] sm:top-1/2 -translate-y-1/2 left-6 sm:left-12 lg:left-24 flex flex-col items-start pointer-events-auto max-w-3xl"
          >
            <h1 className="font-fancy text-5xl sm:text-7xl lg:text-8xl xl:text-[9rem] font-bold tracking-tighter mb-4 text-white leading-none">
              Hey, I'm Kaleab
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-light text-white/80 tracking-wide">
              Full Stack Developer
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-30">
        <MyWorks />
        <AboutMe />
        <SkillsMarquee />
        <ContactFooter />
      </div>
    </div>
  );
};

export default App;
