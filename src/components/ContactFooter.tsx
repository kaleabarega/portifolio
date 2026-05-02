import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaTelegramPlane, FaViber } from 'react-icons/fa';
import { SiUpwork, SiFiverr } from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const ContactFooter: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Elements to reveal sequentially
      gsap.fromTo('.contact-reveal', 
        { y: 80, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.15, 
          duration: 1.2, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
          }
        }
      );
      
      // Footer bottom row animation
      gsap.fromTo('.footer-bottom',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" ref={containerRef} className="w-full bg-[#0a0a0a] relative pt-32 pb-8 px-6 md:px-12 lg:px-24 overflow-hidden border-t border-white/5">
      
      {/* Massive Glow Background to give a premium tech feel */}
      <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[600px] md:w-[800px] h-[300px] md:h-[400px] bg-blue-600/10 rounded-[100%] blur-[100px] md:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
        
        <div className="overflow-hidden mb-6">
          <p className="contact-reveal text-blue-500 font-mono text-xs md:text-sm tracking-[0.3em] uppercase">
            // What's Next?
          </p>
        </div>

        <div className="overflow-hidden mb-12 max-w-5xl">
          <h2 className="font-fancy contact-reveal text-5xl sm:text-6xl md:text-8xl lg:text-[8rem] font-bold tracking-tighter text-white leading-[1.05]">
            Let's work <br className="md:hidden" /> <span className="text-white/40 italic font-light">together.</span>
          </h2>
        </div>

        <div className="overflow-hidden mb-12 md:mb-16">
          <a 
            href="mailto:kaleabarega22@gmail.com" 
            className="contact-reveal group relative flex items-center justify-center gap-4 text-2xl sm:text-3xl md:text-5xl text-white/80 hover:text-white transition-colors duration-300"
          >
            <span>kaleabarega22@gmail.com</span>
            <div className="w-10 h-10 md:w-16 md:h-16 rounded-full bg-white text-black flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              <ArrowUpRight className="w-5 h-5 md:w-8 md:h-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </div>
            {/* Animated underline */}
            <span className="absolute -bottom-2 md:-bottom-4 left-0 w-0 h-[2px] bg-white transition-all duration-500 ease-out group-hover:w-full" />
          </a>
        </div>

        {/* Social Icons Below Email */}
        <div className="overflow-hidden mb-24 md:mb-32">
          <div className="contact-reveal flex flex-wrap justify-center items-center gap-6 md:gap-10">
            <a href="#" className="flex flex-col items-center gap-3 group">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/10 flex items-center justify-center text-white/60 group-hover:text-[#26A5E4] group-hover:border-[#26A5E4] group-hover:bg-[#26A5E4]/10 transition-all duration-300">
                <FaTelegramPlane size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-xs font-mono text-white/40 group-hover:text-white/80 transition-colors uppercase tracking-widest">Telegram</span>
            </a>

            <a href="#" className="flex flex-col items-center gap-3 group">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/10 flex items-center justify-center text-white/60 group-hover:text-[#E1306C] group-hover:border-[#E1306C] group-hover:bg-[#E1306C]/10 transition-all duration-300">
                <FaInstagram size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-xs font-mono text-white/40 group-hover:text-white/80 transition-colors uppercase tracking-widest">Instagram</span>
            </a>

            <a href="#" className="flex flex-col items-center gap-3 group">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/10 flex items-center justify-center text-white/60 group-hover:text-[#14A800] group-hover:border-[#14A800] group-hover:bg-[#14A800]/10 transition-all duration-300">
                <SiUpwork size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-xs font-mono text-white/40 group-hover:text-white/80 transition-colors uppercase tracking-widest">Upwork</span>
            </a>

            <a href="#" className="flex flex-col items-center gap-3 group">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/10 flex items-center justify-center text-white/60 group-hover:text-[#00b22d] group-hover:border-[#00b22d] group-hover:bg-[#00b22d]/10 transition-all duration-300">
                <SiFiverr size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-xs font-mono text-white/40 group-hover:text-white/80 transition-colors uppercase tracking-widest">Fiverr</span>
            </a>

            <a href="#" className="flex flex-col items-center gap-3 group">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/10 flex items-center justify-center text-white/60 group-hover:text-[#7360F2] group-hover:border-[#7360F2] group-hover:bg-[#7360F2]/10 transition-all duration-300">
                <FaViber size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-xs font-mono text-white/40 group-hover:text-white/80 transition-colors uppercase tracking-widest">Viber</span>
            </a>
          </div>
        </div>

        {/* Footer Bottom Layout */}
        <div className="footer-bottom w-full flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-6 md:gap-0">
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/50 hover:text-white hover:scale-110 transition-all duration-300"><FaGithub size={22} /></a>
            <a href="#" className="text-white/50 hover:text-[#0077B5] hover:scale-110 transition-all duration-300"><FaLinkedin size={22} /></a>
            <a href="#" className="text-white/50 hover:text-[#1DA1F2] hover:scale-110 transition-all duration-300"><FaTwitter size={22} /></a>
          </div>

          <div className="text-white/40 text-xs md:text-sm flex flex-col md:flex-row items-center gap-2 md:gap-8 font-light">
            <p>© {new Date().getFullYear()} Kaleab. All rights reserved.</p>
            <p className="hidden md:block text-white/20">|</p>
            <p>Addis Ababa, Ethiopia</p>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="text-white/50 hover:text-white transition-colors text-sm font-medium tracking-wide flex items-center gap-2 group"
          >
            Back to Top 
            <span className="group-hover:-translate-y-1 transition-transform duration-300">↑</span>
          </button>
          
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;
