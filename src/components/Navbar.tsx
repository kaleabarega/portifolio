import React from 'react';

const Navbar: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center text-secondary mix-blend-difference">
      <div className="font-fancy text-2xl lg:text-3xl font-bold tracking-tight">KIDO.</div>
      <ul className="flex space-x-6 md:space-x-8 text-xs md:text-sm font-medium tracking-wide">
        <li><a href="#home" onClick={(e) => handleScroll(e, 'home')} className="hover:opacity-70 transition-opacity">Home</a></li>
        <li><a href="#about" onClick={(e) => handleScroll(e, 'about')} className="hover:opacity-70 transition-opacity">About</a></li>
        <li><a href="#skills" onClick={(e) => handleScroll(e, 'skills')} className="hover:opacity-70 transition-opacity">Skills</a></li>
        <li><a href="#works" onClick={(e) => handleScroll(e, 'works')} className="hover:opacity-70 transition-opacity">Works</a></li>
        <li><a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="hover:opacity-70 transition-opacity">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
