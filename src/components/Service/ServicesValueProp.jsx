import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Register the GSAP plugin
gsap.registerPlugin(ScrollTrigger);

const ServicesValueProp = () => {
  const sectionRef = useRef(null);
  const leftTextRef = useRef(null);
  const cardsRef = useRef([]);

  // Helper to add dynamic refs
  const addToCards = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const painPoints = [
    {
      id: "01",
      threat: "The Silent Drain",
      problem: "Stagnant cash and standard portfolios lose purchasing power daily due to unpredictable inflation rates.",
      solutionTitle: "Dynamic Yield Allocation",
      solutionDesc: "We deploy algorithms that outpace inflation by continuously identifying high-yield, risk-adjusted assets in real-time."
    },
    {
      id: "02",
      threat: "Tax Inefficiency",
      problem: "Complex and shifting tax codes quietly erode your compounding returns, leaving money on the table.",
      solutionTitle: "Proactive Loss Harvesting",
      solutionDesc: "Our advisory team continuously restructures your portfolio to minimize liabilities and maximize your retained wealth."
    },
    {
      id: "03",
      threat: "Emotional Volatility",
      problem: "Human psychology and panic during market dips are the absolute enemies of long-term investment success.",
      solutionTitle: "Algorithmic Precision",
      solutionDesc: "We replace reactive guesswork with institutional-grade, data-backed execution. Zero emotion, pure strategy."
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      
      // 1. Fade in the left text when the section enters the viewport
      gsap.from(leftTextRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%", // Triggers when top of section hits 60% of viewport
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // 2. Card Stacking & Focus Animation using ScrollTrigger
      cardsRef.current.forEach((card, i) => {
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: "top center", // When the card hits the center of the screen
            end: "bottom center", // When the card leaves the center
            scrub: true, // Smooth scrubbing tied to scrollbar
            toggleClass: "active-card", // We'll use CSS to drive the glow based on this class
          },
          // Slight scale down and fade out as it moves past the center to simulate depth
          scale: 0.95,
          opacity: 0.4,
          y: -20,
          scrollTrigger: {
            trigger: card,
            start: "top 20%", // When it reaches the top of the sticky stack
            end: "bottom top",
            scrub: true,
          }
        });
      });

    }, sectionRef);

    return () => ctx.revert(); // Cleanup GSAP on unmount
  }, []);

  return (
    // We use the dark primary color here to create a serious, premium contrast to the light Hero section
    <section ref={sectionRef} className="bg-[#004787] w-full relative py-32 px-6 lg:px-12 overflow-visible">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white rounded-full mix-blend-overlay filter blur-[200px] opacity-5 pointer-events-none"></div>

      {/* Main Container - items-start is CRITICAL for sticky to work */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-16 lg:gap-24 relative z-10">
        
        {/* Left Column: The Hook (Sticky) */}
        <div className="w-full lg:w-5/12 lg:sticky lg:top-40 pt-12 lg:pt-0" ref={leftTextRef}>
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FDC400] mr-2"></span>
            <span className="text-sm font-semibold text-white uppercase tracking-wider">The Reality of Wealth</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
            Growing capital <br />
            <span className="text-white/40">is only half</span> <br />
            <span className="text-[#FDC400]">the equation.</span>
          </h2>
          
          <p className="text-lg text-blue-100/80 leading-relaxed max-w-md font-medium">
            Protecting your assets from invisible market forces is the real challenge. We don't just invest your money; we architect an impenetrable fortress around it.
          </p>
        </div>

        {/* Right Column: Scrolling Cards */}
        <div className="w-full lg:w-7/12 flex flex-col gap-8 pb-32">
          {painPoints.map((point, index) => (
            <div 
              key={point.id}
              ref={addToCards}
              // Using sticky and top offsets so they physically stack on top of each other like a deck of cards
              className={`sticky transition-all duration-700 ease-out`}
              style={{ top: `${120 + (index * 20)}px` }} 
            >
              <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-8 md:p-10 border border-white/10 shadow-2xl shadow-black/20 group relative overflow-hidden transition-all duration-500 hover:border-white/30">
                
                {/* Accent line that fills on hover */}
                <div className="absolute top-0 left-0 w-1 h-full bg-[#FDC400] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                
                <div className="flex flex-col md:flex-row gap-8 relative z-10">
                  
                  {/* The Problem (Left side of card) */}
                  <div className="flex-1 space-y-4 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-8">
                    <div className="flex items-center gap-3">
                      <span className="text-white/30 font-black text-3xl">{point.id}</span>
                      <h3 className="text-xl font-bold text-white uppercase tracking-wide">Threat: <br/>{point.threat}</h3>
                    </div>
                    <p className="text-sm text-blue-100/60 leading-relaxed font-medium">
                      {point.problem}
                    </p>
                  </div>

                  {/* The Solution (Right side of card) */}
                  <div className="flex-1 space-y-4 pt-2 md:pt-0">
                    <div className="inline-flex items-center gap-2 text-[#FDC400] text-sm font-bold uppercase tracking-wider mb-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                      Our Solution
                    </div>
                    <h4 className="text-lg font-bold text-white leading-tight">
                      {point.solutionTitle}
                    </h4>
                    <p className="text-sm text-white/90 leading-relaxed">
                      {point.solutionDesc}
                    </p>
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

export default ServicesValueProp;