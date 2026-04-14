import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const ServicesGrid = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const expandedContentRef = useRef([]);
  const collapsedContentRef = useRef([]);
  const visualRef = useRef([]);

  // Data for the 5 Services
  const services = [
    {
      id: "01",
      name: "Retirement Services",
      desc: "Secure your legacy with precision-engineered retirement portfolios designed to outpace inflation and minimize risk over decades.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    },
    {
      id: "02",
      name: "Goal Planning",
      desc: "Transform abstract financial dreams into concrete, algorithmic roadmaps with defined milestones and adaptive asset allocation.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
    },
    {
      id: "03",
      name: "Investment",
      desc: "Gain access to institutional-grade private markets, sophisticated equities, and real-time algorithmic rebalancing.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
    },
    {
      id: "04",
      name: "Tax Planning",
      desc: "Protect your wealth from inefficient tax bleed. Our experts utilize loss harvesting and optimal entity structuring to keep your money yours.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    },
    {
      id: "05",
      name: "Mutual Funds",
      desc: "Curated, high-performance mutual fund selections that provide instant diversification managed by elite global analysts.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /> 
    }
  ];

  const addToRefs = (refArray) => (el) => {
    if (el && !refArray.current.includes(el)) {
      refArray.current.push(el);
    }
  };

  useEffect(() => {
    gsap.set(expandedContentRef.current, { opacity: 0, x: 20, display: 'none' });
    gsap.set(visualRef.current, { scale: 0.5, opacity: 0 });
  }, []);

  const handleMouseEnter = (index) => {
    gsap.to(cardsRef.current, {
      flex: (i) => i === index ? "1 1 70%" : "1 1 7.5%",
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto"
    });

    gsap.to(collapsedContentRef.current, { 
      opacity: 0, 
      duration: 0.3, 
      overwrite: "auto" 
    });

    gsap.set(expandedContentRef.current[index], { display: 'flex' });
    gsap.to(expandedContentRef.current[index], {
      opacity: 1,
      x: 0,
      duration: 0.6,
      delay: 0.2,
      ease: "power2.out",
      overwrite: "auto"
    });

    cardsRef.current.forEach((_, i) => {
      if (i !== index) {
        gsap.to(expandedContentRef.current[i], { opacity: 0, x: 20, duration: 0.2, onComplete: () => {
          gsap.set(expandedContentRef.current[i], { display: 'none' });
        }});
      }
    });

    gsap.to(visualRef.current[index], {
      scale: 1.5,
      opacity: 0.08, 
      duration: 1.5,
      ease: "expo.out",
      overwrite: "auto"
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardsRef.current, {
      flex: "1 1 20%",
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto"
    });

    gsap.to(expandedContentRef.current, {
      opacity: 0,
      x: 20,
      duration: 0.3,
      onComplete: () => gsap.set(expandedContentRef.current, { display: 'none' }),
      overwrite: "auto"
    });

    gsap.to(collapsedContentRef.current, {
      opacity: 1,
      duration: 0.5,
      delay: 0.3,
      overwrite: "auto"
    });

    gsap.to(visualRef.current, {
      scale: 0.5,
      opacity: 0,
      duration: 0.8,
      overwrite: "auto"
    });
  };

  return (
    <section className="bg-[#F7F9FC] w-full py-32 px-6 lg:px-12 relative overflow-hidden">
      
      {/* Light Theme Background Decor */}
      <div className="absolute top-[10%] right-[-5%] w-[600px] h-[600px] bg-[#004787] rounded-full mix-blend-multiply filter blur-[200px] opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#FDC400] rounded-full mix-blend-multiply filter blur-[200px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col h-[700px] relative z-10">
        
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-[#004787]/10 shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#004787] mr-2"></span>
            <span className="text-sm font-semibold text-[#004787] uppercase tracking-wider">Our Solutions</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
            Our Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#004787] to-[#0073D1]">Expertise.</span>
          </h2>
          <p className="text-gray-600 mt-4 max-w-xl text-lg">
            Hover to explore the sophisticated financial instruments and strategic planning services we deploy to engineer your wealth.
          </p>
        </div>

        {/* GSAP Flex Accordion Container */}
        <div 
          ref={containerRef} 
          onMouseLeave={handleMouseLeave}
          className="flex-1 flex flex-col lg:flex-row gap-3 md:gap-4 w-full h-full"
        >
          {services.map((service, index) => (
            <div
              key={service.id}
              ref={addToRefs(cardsRef)}
              onMouseEnter={() => handleMouseEnter(index)}
              className="relative rounded-[2rem] bg-white/80 border border-[#004787]/10 shadow-xl shadow-[#004787]/5 backdrop-blur-xl overflow-hidden cursor-pointer flex-shrink-0 group hover:shadow-2xl hover:border-[#004787]/30 transition-shadow duration-500"
              style={{ flex: "1 1 20%" }} 
            >
              
              {/* Premium Animated Background Blob */}
              <div 
                ref={addToRefs(visualRef)}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_#004787_0%,_transparent_70%)] pointer-events-none"
              ></div>

              {/* === COLLAPSED STATE (The Vertical Spines) === */}
              <div 
                ref={addToRefs(collapsedContentRef)}
                className="absolute inset-0 flex flex-col items-center justify-between py-10 pointer-events-none"
              >
                <span className="text-2xl font-black text-[#004787]/20 tracking-widest">{service.id}</span>
                
                {/* SVG Icon */}
                <div className="w-12 h-12 rounded-full bg-[#F7F9FC] flex items-center justify-center shadow-inner mt-4">
                  <svg className="w-6 h-6 text-[#004787]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {service.icon}
                  </svg>
                </div>

                {/* Horizontal Stacked Title (One Word Per Line) */}
                <div className="mt-auto pb-4 w-full px-2">
                  <h3 className="text-sm md:text-base font-bold text-gray-900 text-center leading-tight tracking-wide">
                    {service.name.split(' ').map((word, wIndex) => (
                      <span key={wIndex} className="block">{word}</span>
                    ))}
                  </h3>
                </div>
              </div>

              {/* === EXPANDED STATE (The Full Content) === */}
              <div 
                ref={addToRefs(expandedContentRef)}
                className="absolute inset-0 p-10 flex-col justify-between hidden"
              >
                {/* Top Section: Number & Icon */}
                <div className="flex justify-between items-start">
                  <span className="text-7xl font-black text-[#004787]/15 tracking-tighter leading-none -ml-2 -mt-2">
                    {service.id}
                  </span>
                  <div className="w-16 h-16 rounded-full bg-[#004787] flex items-center justify-center shadow-lg shadow-[#004787]/20">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {service.icon}
                    </svg>
                  </div>
                </div>

                {/* Bottom Section: Text & Diagonal Arrow */}
                <div className="relative z-10 w-full lg:w-[85%]">
                  <h3 className="text-3xl lg:text-5xl font-black text-[#004787] mb-4 leading-tight">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-10 max-w-lg text-lg">
                    {service.desc}
                  </p>
                  
                  <a 
                    href={`/services/${service.name.toLowerCase().replace(' ', '-')}`}
                    className="inline-flex items-center gap-4 group/btn"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#004787] text-white flex items-center justify-center transform transition-transform duration-300 group-hover/btn:scale-110 group-hover/btn:bg-[#FDC400] group-hover/btn:text-[#004787] shadow-lg">
                      <svg className="w-6 h-6 transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                    <span className="text-[#004787] font-bold tracking-wider uppercase text-sm border-b-2 border-transparent group-hover/btn:border-[#004787] transition-colors duration-300 pb-1">
                      Explore Service
                    </span>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;