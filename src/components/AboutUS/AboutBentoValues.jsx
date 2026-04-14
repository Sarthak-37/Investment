import React, { useEffect, useRef, useState } from 'react';

// Reusing the scroll reveal hook for consistent kinetic movement across the page
const useScrollReveal = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold, rootMargin: '0px 0px -10% 0px' }
    );
    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold]);

  return [ref, isVisible];
};

const AboutBentoValues = () => {
  const [gridRef, isGridVisible] = useScrollReveal();

  return (
    <section className="bg-[#F7F9FC] w-full py-24 relative overflow-hidden">
      
      {/* Subtle Background Lighting */}
      <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] bg-[#004787] rounded-full mix-blend-multiply filter blur-[150px] opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-[#004787]/10 shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#004787] mr-2"></span>
            <span className="text-sm font-semibold text-[#004787] uppercase tracking-wider">Our DNA</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
            The Principles That <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#004787] to-[#0073D1]">Guide Our Code.</span>
          </h2>
        </div>

        {/* THE BENTO GRID 
          Mobile: 1 column. Tablet: 2 columns. Desktop: 4 columns.
        */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[220px]"
        >
          
          {/* 1. VISION - Anchor Card (Dark, Double Width, Double Height) */}
          <div 
            className={`group lg:col-span-2 lg:row-span-2 rounded-[2.5rem] bg-[#004787] p-10 lg:p-12 relative overflow-hidden flex flex-col justify-between shadow-2xl transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]
              ${isGridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'}
            `}
            style={{ transitionDelay: '0ms' }}
          >
            {/* Animated background accent inside the dark card */}
            <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-gradient-to-bl from-[#FDC400]/20 to-transparent rounded-full blur-3xl transition-transform duration-1000 group-hover:scale-110"></div>
            
            <div className="relative z-10">
              <span className="inline-block px-4 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-sm font-bold uppercase tracking-widest border border-white/20 mb-6">
                Our Vision
              </span>
              <h3 className="text-3xl lg:text-4xl font-black text-white leading-snug mb-4">
                Architecting the <span className="text-[#FDC400]">Autonomous</span> Digital Frontier.
              </h3>
            </div>
            
            <p className="text-[#F7F9FC]/80 text-lg leading-relaxed relative z-10 font-medium">
              We envision a future where complex software systems operate with breathtaking simplicity. By merging intelligent AI workflows with ultra-premium design, we empower humanity to focus on creation rather than configuration.
            </p>
          </div>

          {/* 2. MISSION - Wide Card (Light, Double Width, Single Height) */}
          <div 
            className={`group lg:col-span-2 lg:row-span-1 rounded-[2.5rem] bg-white/80 backdrop-blur-xl border border-white p-8 lg:p-10 shadow-xl shadow-[#004787]/5 flex flex-col justify-center transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] hover:shadow-2xl hover:border-[#004787]/20 hover:-translate-y-1
              ${isGridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'}
            `}
            style={{ transitionDelay: '150ms' }}
          >
            <div className="flex items-start justify-between mb-4">
              <span className="text-[#004787] text-sm font-black uppercase tracking-widest bg-[#004787]/5 px-4 py-1 rounded-full">
                Our Mission
              </span>
              <div className="w-10 h-10 rounded-full bg-[#F7F9FC] flex items-center justify-center text-[#6C5200] group-hover:bg-[#FDC400] group-hover:text-[#004787] transition-colors duration-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
            </div>
            <h3 className="text-xl lg:text-2xl font-bold text-gray-900 leading-tight">
              To bridge the gap between heavy enterprise architecture and flawless human-centric experiences.
            </h3>
          </div>

          {/* 3. CORE VALUE 1 - Square Card */}
          <div 
            className={`group lg:col-span-1 lg:row-span-1 rounded-[2.5rem] bg-white/80 backdrop-blur-xl border border-white p-8 shadow-xl shadow-[#004787]/5 flex flex-col justify-between transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] hover:shadow-2xl hover:border-[#FDC400]/50 hover:-translate-y-1 overflow-hidden relative
              ${isGridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'}
            `}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-[#FDC400] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
            <div className="w-12 h-12 rounded-2xl bg-[#004787]/5 flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform duration-500">
               <span className="text-[#004787] text-2xl">✦</span>
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Radical Innovation</h4>
              <p className="text-sm text-gray-600 leading-relaxed">Pushing boundaries with cutting-edge tech.</p>
            </div>
          </div>

          {/* 4. CORE VALUE 2 - Square Card */}
          <div 
            className={`group lg:col-span-1 lg:row-span-1 rounded-[2.5rem] bg-white/80 backdrop-blur-xl border border-white p-8 shadow-xl shadow-[#004787]/5 flex flex-col justify-between transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] hover:shadow-2xl hover:border-[#004787]/20 hover:-translate-y-1 overflow-hidden relative
              ${isGridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'}
            `}
            style={{ transitionDelay: '450ms' }}
          >
            <div className="absolute top-0 right-0 w-1 h-full bg-[#004787] transform translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
            <div className="w-12 h-12 rounded-2xl bg-[#004787]/5 flex items-center justify-center mb-4 transform group-hover:rotate-12 transition-transform duration-500">
               <svg className="w-6 h-6 text-[#004787]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4V5a2 2 0 00-2-2H9a2 2 0 00-2 2v14a2 2 0 002 2h6a2 2 0 002-2v-4" /></svg>
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Uncompromising Quality</h4>
              <p className="text-sm text-gray-600 leading-relaxed">Pixel-perfect delivery, down to the last line of code.</p>
            </div>
          </div>

          {/* 5. CORE VALUE 3 - Wide Card spanning bottom left */}
          <div 
            className={`group lg:col-span-2 lg:row-span-1 rounded-[2.5rem] bg-white/80 backdrop-blur-xl border border-white p-8 lg:p-10 shadow-xl shadow-[#004787]/5 flex flex-col justify-center transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] hover:shadow-2xl hover:border-[#004787]/20 hover:-translate-y-1
              ${isGridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'}
            `}
            style={{ transitionDelay: '600ms' }}
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 shrink-0 rounded-full bg-[#F7F9FC] border border-gray-100 flex items-center justify-center shadow-inner group-hover:shadow-[#004787]/20 transition-all duration-500">
                 <svg className="w-8 h-8 text-[#6C5200]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Client-Centric Agility</h4>
                <p className="text-gray-600 leading-relaxed">We adapt quickly to market shifts, treating every client’s business goals with the exact same urgency and care as our own.</p>
              </div>
            </div>
          </div>

          {/* 6. CORE VALUE 4 - Wide Card spanning bottom right */}
          <div 
            className={`group lg:col-span-2 lg:row-span-1 rounded-[2.5rem] bg-white/80 backdrop-blur-xl border border-white p-8 lg:p-10 shadow-xl shadow-[#004787]/5 flex flex-col justify-center transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] hover:shadow-2xl hover:border-[#FDC400]/50 hover:-translate-y-1 relative overflow-hidden
              ${isGridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'}
            `}
            style={{ transitionDelay: '750ms' }}
          >
             {/* Micro-interaction pattern */}
             <div className="absolute right-[-10%] bottom-[-20%] opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                <svg width="200" height="200" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 0L100 50L50 100L0 50L50 0Z" fill="#004787"/>
                </svg>
             </div>

            <div className="flex items-center gap-6 relative z-10">
              <div className="w-16 h-16 shrink-0 rounded-full bg-[#004787] flex items-center justify-center shadow-lg group-hover:bg-[#FDC400] transition-colors duration-500">
                 <svg className="w-7 h-7 text-white group-hover:text-[#004787]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Data-Driven Integrity</h4>
                <p className="text-gray-600 leading-relaxed">No guesswork. We rely on hard analytics, rigorous testing, and transparent communication to guide every project phase.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutBentoValues;