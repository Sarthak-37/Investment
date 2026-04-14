import React, { useState, useEffect } from 'react';

const AboutHeroCTA = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Data for the rotating overlapping cards
  const floatingCards = [
    {
      id: 1,
      tag: "Innovation",
      title: "Building the Future",
      description: "Pioneering solutions that drive digital transformation and elevate user experiences globally.",
      metric: "99.9%",
      metricLabel: "Uptime Guaranteed"
    },
    {
      id: 2,
      tag: "Excellence",
      title: "Award-Winning UI/UX",
      description: "Crafting pixel-perfect, responsive interfaces that merge aesthetic brilliance with deep functionality.",
      metric: "50+",
      metricLabel: "Global Awards"
    },
    {
      id: 3,
      tag: "Strategy",
      title: "Data-Driven Growth",
      description: "Leveraging advanced analytics and intelligent workflows to scale businesses exponentially.",
      metric: "4x",
      metricLabel: "Revenue Multiplier"
    }
  ];

  // Auto-cycle the cards smoothly
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % floatingCards.length);
    }, 4000); // Changes every 4 seconds
    return () => clearInterval(interval);
  }, [floatingCards.length]);

  return (
    <section className="relative min-h-[90vh] w-full bg-[#F7F9FC] flex items-center justify-center overflow-hidden py-20 px-6 lg:px-12">
      
      {/* Subtle Background Glow/Gradient Mesh */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#004787] rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[#FDC400] rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        
        {/* Left Column: Text & CTA */}
        <div className="flex flex-col items-start space-y-8">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-[#004787]/10 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#FDC400] mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-[#6C5200]">Discover Our Story</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-[#004787] leading-[1.1]">
            Innovating the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#004787] to-[#0073D1]">
              Digital Horizon
            </span>
          </h1>
          
          <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
            We merge cutting-edge technology with visionary design to build scalable, high-performance solutions. Experience the intersection of logic and creativity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="px-8 py-4 rounded-xl bg-[#004787] text-white font-semibold shadow-lg shadow-[#004787]/30 hover:bg-[#00386b] hover:-translate-y-1 transition-all duration-300">
              Explore Our Vision
            </button>
            <button className="px-8 py-4 rounded-xl bg-white text-[#004787] font-semibold border border-[#004787]/20 shadow-sm hover:shadow-md hover:border-[#004787]/40 hover:-translate-y-1 transition-all duration-300">
              Meet the Team
            </button>
          </div>
        </div>

        {/* Right Column: Free-form Overlapping Cards */}
        <div className="relative h-[500px] w-full flex items-center justify-center perspective-1000">
          {floatingCards.map((card, index) => {
            // Calculate relative position based on active index
            const isCardActive = index === activeIndex;
            const isCardNext = index === (activeIndex + 1) % floatingCards.length;
            const isCardPrev = index === (activeIndex - 1 + floatingCards.length) % floatingCards.length;

            // Define styling based on state
            let cardStyles = "opacity-0 translate-y-12 scale-90 z-0"; // Default hidden state
            
            if (isCardActive) {
              cardStyles = "opacity-100 translate-y-0 translate-x-0 scale-100 z-30 shadow-2xl shadow-[#004787]/15 backdrop-blur-xl border-white/60";
            } else if (isCardNext) {
              cardStyles = "opacity-60 -translate-y-6 translate-x-12 scale-95 z-20 shadow-xl backdrop-blur-md border-white/30";
            } else if (isCardPrev) {
              cardStyles = "opacity-60 translate-y-6 -translate-x-12 scale-95 z-10 shadow-lg backdrop-blur-sm border-white/20";
            }

            return (
              <div
                key={card.id}
                className={`absolute w-80 p-8 rounded-3xl bg-white/70 border cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] ${cardStyles}`}
                onClick={() => setActiveIndex(index)}
              >
                {/* Card Top Accent Line */}
                <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-[#FDC400] to-[#6C5200] rounded-b-md opacity-80"></div>
                
                <div className="flex justify-between items-start mb-6 mt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#004787] bg-[#004787]/10 px-3 py-1 rounded-full">
                    {card.tag}
                  </span>
                  {/* Subtle decorative dots */}
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#6C5200]/40"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#6C5200]/40"></div>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
                  {card.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-8 leading-relaxed">
                  {card.description}
                </p>
                
                <div className="pt-6 border-t border-gray-200/50 flex items-end justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      {card.metricLabel}
                    </p>
                    <p className="text-3xl font-extrabold text-[#004787] mt-1">
                      {card.metric}
                    </p>
                  </div>
                  {/* Small Action Icon */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${isCardActive ? 'bg-[#004787] text-white' : 'bg-gray-100 text-gray-400'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutHeroCTA;