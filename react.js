import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code, User, BookOpen, Send, Menu, X, PenTool, Sparkles } from 'lucide-react';

const MangaPortfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Smooth scroll handler
  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  // Navigation Items
  const navItems = [
    { id: 'about', label: 'CHARACTER' },
    { id: 'skills', label: 'ABILITIES' },
    { id: 'projects', label: 'ARCS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  // Custom "Ink" Button Component
  const InkButton = ({ children, onClick, className = "", icon: Icon }) => (
    <button
      onClick={onClick}
      className={`
        relative group px-6 py-3 font-bold text-lg border-4 border-black bg-white text-black
        transition-all duration-200 
        hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
        active:translate-y-0 active:shadow-none
        flex items-center gap-2
        ${className}
      `}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </button>
  );

  // Custom Section Title styled like a Chapter Header
  const SectionTitle = ({ number, title, subtitle }) => (
    <div className="mb-12 relative">
      <div className="absolute -left-4 -top-6 text-6xl font-black text-gray-100 -z-10 select-none">
        {number}
      </div>
      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter border-b-4 border-black inline-block pb-2">
        {title}
      </h2>
      <p className="mt-2 text-lg font-medium text-gray-600 italic">
        // {subtitle}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white overflow-x-hidden">
      
      {/* --- BACKGROUND PATTERN (Speed Lines) --- */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0" 
           style={{
             backgroundImage: `repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)`,
             backgroundSize: '20px 20px'
           }}>
      </div>

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 left-0 w-full bg-white border-b-4 border-black z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo / Name */}
            <div 
              onClick={() => scrollToSection('home')}
              className="text-2xl font-black tracking-tighter cursor-pointer border-2 border-black px-2 py-1 bg-black text-white hover:bg-white hover:text-black transition-colors"
            >
              DEV.STUDENT
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="font-bold uppercase tracking-wide hover:underline decoration-4 underline-offset-4"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 border-2 border-black">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden border-t-4 border-black bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-4 text-xl font-black uppercase hover:bg-black hover:text-white transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNlNWU1ZTUiLz48L3N2Zz4=')]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-black text-white font-bold text-sm tracking-widest uppercase -rotate-2">
              Chapter 1: The Beginning
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter">
              FULL STACK<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-black" style={{WebkitTextStroke: '2px black'}}>DEVELOPER</span>
            </h1>
            <p className="text-xl md:text-2xl font-medium border-l-8 border-black pl-6 py-2">
              "I build web experiences with the precision of a pen stroke."
            </p>
            <div className="flex flex-wrap gap-4">
              <InkButton onClick={() => scrollToSection('projects')} icon={Code}>
                VIEW PROJECTS
              </InkButton>
              <InkButton onClick={() => scrollToSection('contact')} icon={Mail}>
                CONTACT ME
              </InkButton>
            </div>
          </div>

          {/* Hero Image / Manga Panel */}
          <div className="relative">
            {/* Decorative background shape */}
            <div className="absolute inset-0 bg-black translate-x-4 translate-y-4 border-2 border-black"></div>
            
            <div className="relative bg-white border-4 border-black p-4 aspect-square flex flex-col items-center justify-center overflow-hidden">
               {/* Screentone effect overlay */}
               <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2.5px)', backgroundSize: '12px 12px'}}></div>
               
               <div className="z-10 text-center">
                 <div className="w-48 h-48 mx-auto bg-gray-200 border-4 border-black rounded-full mb-6 flex items-center justify-center relative overflow-hidden group">
                    <User size={80} className="text-black group-hover:scale-110 transition-transform duration-300" />
                    {/* Speed lines on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-[repeating-conic-gradient(from_0deg,#000_0deg_10deg,transparent_10deg_20deg)] transition-opacity duration-300"></div>
                 </div>
                 <div className="bg-black text-white px-4 py-1 inline-block font-bold text-xl -rotate-1">
                   ALEX RIVER
                 </div>
                 <p className="mt-4 font-bold text-lg">LEVEL 21 • CS STUDENT</p>
               </div>

               {/* Corner accents */}
               <div className="absolute top-0 left-0 w-8 h-8 border-t-8 border-l-8 border-black"></div>
               <div className="absolute bottom-0 right-0 w-8 h-8 border-b-8 border-r-8 border-black"></div>
            </div>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 border-t-4 border-black">
        <div className="max-w-4xl mx-auto">
          <SectionTitle number="01" title="CHARACTER PROFILE" subtitle="Who is behind the screen?" />
          
          <div className="bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] transition-shadow duration-300">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 text-lg font-medium leading-relaxed">
                <p className="mb-6">
                  <span className="text-4xl float-left mr-2 font-black mt-[-10px]">H</span>
                  ello! I'm a Computer Science student with a passion for building digital worlds. 
                  Like a manga artist perfecting their ink work, I strive for clean, efficient, and expressive code.
                </p>
                <p className="mb-6">
                  My journey started with simple HTML pages, but my arc has evolved into full-stack development using modern technologies like React, Node.js, and Python.
                </p>
                <div className="flex gap-4 mt-8">
                  <a href="#" className="flex items-center gap-2 font-bold hover:underline">
                    <Github className="w-5 h-5" /> GitHub
                  </a>
                  <a href="#" className="flex items-center gap-2 font-bold hover:underline">
                    <Linkedin className="w-5 h-5" /> LinkedIn
                  </a>
                </div>
              </div>
              
              {/* Stats Box */}
              <div className="w-full md:w-64 border-2 border-black p-4 bg-gray-50 h-fit">
                <h3 className="font-black border-b-2 border-black pb-2 mb-4 text-xl">STATS</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Creativity', val: 90 },
                    { label: 'Logic', val: 85 },
                    { label: 'Caffeine', val: 100 },
                    { label: 'Sleep', val: 40 }
                  ].map(stat => (
                    <div key={stat.label}>
                      <div className="flex justify-between font-bold text-sm mb-1">
                        <span>{stat.label}</span>
                        <span>{stat.val}/100</span>
                      </div>
                      <div className="w-full h-3 border-2 border-black p-0.5">
                        <div 
                          className="h-full bg-black transition-all duration-1000 ease-out"
                          style={{ width: `${stat.val}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-black text-white relative overflow-hidden">
        {/* Decorative inverted patterns */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-difference opacity-20 -translate-y-1/2 translate-x-1/2"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter border-b-4 border-white inline-block pb-2">
              ABILITIES
            </h2>
            <p className="mt-2 text-lg font-medium text-gray-400 italic">
              // The tools of the trade
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Skill Category 1 */}
            <div className="border-4 border-white p-6 relative group hover:bg-white hover:text-black transition-colors duration-300">
              <div className="absolute -top-4 -right-4 bg-white text-black font-black px-3 py-1 border-2 border-black transform rotate-3 group-hover:rotate-0 transition-transform">
                FRONTEND
              </div>
              <Sparkles className="w-8 h-8 mb-4" />
              <ul className="space-y-2 font-bold text-lg">
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> React.js / Next.js</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> Tailwind CSS</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> TypeScript</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> Framer Motion</li>
              </ul>
            </div>

            {/* Skill Category 2 */}
            <div className="border-4 border-white p-6 relative group hover:bg-white hover:text-black transition-colors duration-300">
              <div className="absolute -top-4 -right-4 bg-white text-black font-black px-3 py-1 border-2 border-black transform -rotate-2 group-hover:rotate-0 transition-transform">
                BACKEND
              </div>
              <Code className="w-8 h-8 mb-4" />
              <ul className="space-y-2 font-bold text-lg">
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> Node.js / Express</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> Python / Django</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> PostgreSQL</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> RESTful APIs</li>
              </ul>
            </div>

            {/* Skill Category 3 */}
            <div className="border-4 border-white p-6 relative group hover:bg-white hover:text-black transition-colors duration-300">
              <div className="absolute -top-4 -right-4 bg-white text-black font-black px-3 py-1 border-2 border-black transform rotate-1 group-hover:rotate-0 transition-transform">
                TOOLS
              </div>
              <PenTool className="w-8 h-8 mb-4" />
              <ul className="space-y-2 font-bold text-lg">
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> Git / GitHub</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> Figma</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> VS Code</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-current"></div> Vercel</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b-4 border-black">
        <div className="max-w-7xl mx-auto">
          <SectionTitle number="02" title="STORY ARCS" subtitle="Selected Projects" />

          {/* Project Grid - Styled like irregular manga panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-min">
            
            {/* Project 1 (Large) */}
            <div className="lg:col-span-8 bg-white border-4 border-black p-0 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
              <div className="h-64 w-full bg-gray-200 border-b-4 border-black relative overflow-hidden group">
                 {/* Mock Content */}
                 <div className="absolute inset-0 flex items-center justify-center text-4xl font-black text-gray-300 select-none group-hover:scale-110 transition-transform duration-500">
                    PROJECT IMAGE
                 </div>
                 <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 font-bold text-sm">
                   FEATURED
                 </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-black uppercase mb-2">E-Commerce Platform</h3>
                <p className="font-medium text-gray-600 mb-4">
                  A fully functional shopping experience built with React and Firebase. Features real-time inventory and Stripe payments.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['React', 'Firebase', 'Stripe'].map(tag => (
                    <span key={tag} className="px-2 py-1 border-2 border-black text-xs font-bold uppercase hover:bg-black hover:text-white transition-colors cursor-default">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href="#" className="flex items-center font-bold border-b-2 border-black hover:bg-black hover:text-white transition-all px-1">
                    <ExternalLink className="w-4 h-4 mr-1" /> Live Demo
                  </a>
                  <a href="#" className="flex items-center font-bold border-b-2 border-black hover:bg-black hover:text-white transition-all px-1">
                    <Github className="w-4 h-4 mr-1" /> Code
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2 (Vertical) */}
            <div className="lg:col-span-4 bg-white border-4 border-black p-0 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform flex flex-col">
              <div className="flex-1 p-8 flex flex-col justify-center bg-black text-white">
                 <h3 className="text-3xl font-black uppercase leading-none mb-4">
                   AI Task Manager
                 </h3>
                 <p className="font-medium text-gray-300 mb-6">
                   Smart todo list that prioritizes tasks using NLP.
                 </p>
                 <div className="flex flex-wrap gap-2">
                   {['Python', 'OpenAI', 'React'].map(tag => (
                      <span key={tag} className="px-2 py-1 border-2 border-white text-xs font-bold uppercase">
                        {tag}
                      </span>
                   ))}
                 </div>
              </div>
              <div className="p-4 border-t-4 border-black bg-white">
                 <a href="#" className="block text-center w-full border-2 border-black py-2 font-bold hover:bg-black hover:text-white transition-colors">
                   VIEW CASE STUDY
                 </a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="lg:col-span-5 bg-white border-4 border-black p-0 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
               <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-black uppercase">Weather Dashboard</h3>
                  <div className="bg-black text-white p-1">
                    <BookOpen size={16} />
                  </div>
                </div>
                <p className="font-medium text-gray-600 mb-4 text-sm">
                  Data visualization project consuming open weather APIs to display forecast trends.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['D3.js', 'API', 'CSS'].map(tag => (
                    <span key={tag} className="px-2 py-1 border-2 border-black text-xs font-bold uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="lg:col-span-7 bg-white border-4 border-black p-0 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform relative overflow-hidden">
               {/* Background pattern */}
               <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 50%, #000 50%, #000 75%, transparent 75%, transparent)', backgroundSize: '10px 10px'}}></div>
               
               <div className="p-8 relative z-10 flex flex-col sm:flex-row items-center gap-6">
                 <div className="flex-1">
                   <h3 className="text-2xl font-black uppercase mb-2">Portfolio v1</h3>
                   <p className="font-medium text-gray-600">
                     My previous portfolio site. A showcase of how much I've grown since year 1.
                   </p>
                 </div>
                 <InkButton>
                   ARCHIVE
                 </InkButton>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block border-4 border-black p-12 bg-white shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] relative">
            {/* Speech bubble tail */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-black"></div>
            <div className="absolute -bottom-[26px] left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[24px] border-t-white"></div>

            <h2 className="text-4xl font-black uppercase mb-6">Start a New Arc?</h2>
            <p className="text-xl font-medium mb-8">
              I'm currently available for freelance work and internships. <br/>
              Let's create something awesome together.
            </p>
            
            <form className="text-left space-y-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block font-bold uppercase text-sm mb-1">Name</label>
                <input type="text" className="w-full border-2 border-black p-3 font-medium focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow bg-gray-50" placeholder="Your Name" />
              </div>
              <div>
                <label className="block font-bold uppercase text-sm mb-1">Email</label>
                <input type="email" className="w-full border-2 border-black p-3 font-medium focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow bg-gray-50" placeholder="email@example.com" />
              </div>
              <div>
                <label className="block font-bold uppercase text-sm mb-1">Message</label>
                <textarea rows="4" className="w-full border-2 border-black p-3 font-medium focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow bg-gray-50" placeholder="Tell me about your project..."></textarea>
              </div>
              <button className="w-full bg-black text-white font-black uppercase py-4 text-lg hover:bg-gray-800 transition-colors flex justify-center items-center gap-2 group">
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                Send Transmission
              </button>
            </form>
          </div>

          <div className="mt-20 pt-10 border-t-4 border-black flex flex-col md:flex-row justify-between items-center opacity-60">
             <p className="font-bold">© {new Date().getFullYear()} Alex River. All rights reserved.</p>
             <p className="font-bold italic">"To be continued..."</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MangaPortfolio;

