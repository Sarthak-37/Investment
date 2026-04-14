import React, { useRef, useState, useEffect } from 'react';

const AboutTeam = () => {
  const carouselRef = useRef(null);
  
  // State to track scroll position boundaries
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const teamMembers = [
    {
      id: 1,
      name: "Sarthak Mhatre",
      position: "Lead Full-Stack Architect",
      description: "Driving the technical vision and engineering excellence. Specializes in scalable MERN architectures, agentic AI workflows, and building ultra-premium UI experiences that convert.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      name: "Elena Rodriguez",
      position: "Head of Product Design",
      description: "The mastermind behind our pixel-perfect interfaces. Elena bridges the gap between raw data and human empathy, ensuring every digital interaction feels intuitive and flawless.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      name: "Marcus Chen",
      position: "Chief Technology Officer",
      description: "With over a decade of experience scaling enterprise infrastructure, Marcus ensures our systems deliver 99.9% uptime while pioneering our integration of blockchain and ML.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      name: "Sophia Patel",
      position: "Director of Operations",
      description: "The heartbeat of our delivery pipeline. Sophia translates complex client requirements into agile, actionable blueprints, ensuring every project launches on time and on budget.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 5,
      name: "David Kim",
      position: "AI Integration Specialist",
      description: "Leading our DevForge initiatives. David builds the autonomous agents and RAG systems that give our clients a distinct, intelligent advantage in their respective markets.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 6,
      name: "Amara Singh",
      position: "Frontend Motion Engineer",
      description: "Turns static designs into kinetic masterpieces. Amara is the reason our applications don't just function—they breathe, move, and react seamlessly to user intent.",
      image: "https://images.unsplash.com/photo-1598550874175-4d0ef43ce2eb?auto=format&fit=crop&q=80&w=800"
    }
  ];

  // Logic to calculate exact scroll boundaries
  const handleScroll = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      
      // Check if at the absolute start
      setIsAtStart(scrollLeft <= 0);
      
      // Check if at the absolute end (using a 2px buffer for sub-pixel rendering quirks)
      setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 2);
    }
  };

  // Run calculation on mount and window resize
  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, []);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-[#004787] w-full py-24 relative overflow-hidden">
      
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white rounded-full mix-blend-overlay filter blur-[200px] opacity-5 pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-96 h-96 bg-[#FDC400] rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header & Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm shadow-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FDC400] mr-2"></span>
              <span className="text-sm font-semibold text-white uppercase tracking-wider">The Visionaries</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              Meet the Minds Behind <br />
              <span className="text-[#FDC400]">The Magic.</span>
            </h2>
          </div>

          <div className="flex gap-4">
            {/* Left Button with Dynamic Opacity */}
            <button 
              onClick={scrollLeft}
              disabled={isAtStart}
              className={`w-14 h-14 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-[#FDC400] hover:text-[#004787] hover:border-[#FDC400] transition-all duration-500 group shadow-lg
                ${isAtStart ? 'opacity-0 pointer-events-none translate-x-4' : 'opacity-100 translate-x-0'}
              `}
              aria-label="Scroll Left"
            >
              <svg className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Right Button with Dynamic Opacity */}
            <button 
              onClick={scrollRight}
              disabled={isAtEnd}
              className={`w-14 h-14 rounded-full bg-white border border-white flex items-center justify-center text-[#004787] hover:bg-[#FDC400] hover:border-[#FDC400] transition-all duration-500 group shadow-[0_0_20px_rgba(253,196,0,0.3)]
                ${isAtEnd ? 'opacity-0 pointer-events-none -translate-x-4' : 'opacity-100 translate-x-0'}
              `}
              aria-label="Scroll Right"
            >
              <svg className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Track 
            Added `scroll-smooth` for native touch/trackpad smoothness and attached the `onScroll` listener.
        */}
        <div 
          ref={carouselRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-12 pt-4 hide-scrollbar items-start scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style dangerouslySetInnerHTML={{__html: `
            .hide-scrollbar::-webkit-scrollbar { display: none; }
          `}} />

          {teamMembers.map((member) => (
            <div 
              key={member.id} 
              className="group relative bg-white rounded-[2rem] p-4 transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] hover:shadow-2xl hover:shadow-[#000000]/40 flex-none w-[85vw] md:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] snap-start border border-white hover:border-[#FDC400]/50 cursor-pointer"
            >
              <div className="overflow-hidden rounded-3xl relative h-64 w-full bg-[#F7F9FC]">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] group-hover:scale-110"
                />
                
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md text-[#004787] font-bold px-3 py-1.5 rounded-xl shadow-lg border border-white/50 transform translate-y-0 transition-transform duration-500 group-hover:-translate-y-2 max-w-[90%]">
                  <div className="flex items-center gap-2 text-xs md:text-sm tracking-wide truncate">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FDC400] flex-shrink-0"></span>
                    <span className="truncate">{member.position}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 px-2 pb-2">
                <h3 className="text-xl font-black text-[#004787] mb-1 truncate">
                  {member.name}
                </h3>
                
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]">
                  <div className="overflow-hidden">
                    <p className="pt-3 text-sm text-gray-600 font-medium leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-150">
                      {member.description}
                    </p>
                    
                    <div className="pt-4 pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-300">
                       <span className="text-[#004787] font-bold text-xs uppercase tracking-wider flex items-center gap-1 hover:text-[#FDC400] transition-colors">
                         Connect Profile
                         <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                       </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutTeam;