import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ServiceShowcase = () => {
  const sectionRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightColumnRef = useRef(null);
  const cardsRef = useRef([]);

  const addToCards = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const coreServices = [
    {
      id: "01",
      category: "Long-Term Wealth",
      title: "Retirement Services",
      desc: "Secure your legacy with precision-engineered portfolios designed to outpace inflation and provide sustained, predictable income over decades.",
      metrics: "Targeted Growth & Preservation"
    },
    {
      id: "02",
      category: "Strategic Mapping",
      title: "Goal Planning",
      desc: "Transform abstract financial dreams into concrete, algorithmic roadmaps with defined milestones and adaptive asset allocation.",
      metrics: "Custom Tailored Roadmaps"
    },
    {
      id: "03",
      category: "Capital Appreciation",
      title: "Investment Strategies",
      desc: "Gain access to institutional-grade private markets, sophisticated equities, and real-time algorithmic rebalancing tailored to your risk profile.",
      metrics: "Institutional-Grade Execution"
    },
    {
      id: "04",
      category: "Wealth Protection",
      title: "Tax Planning",
      desc: "Protect your wealth from inefficient tax bleed. Our experts utilize loss harvesting and optimal entity structuring to keep your money yours.",
      metrics: "Maximized Retained Capital"
    },
    {
      id: "05",
      category: "Instant Diversification",
      title: "Mutual Funds",
      desc: "Curated, high-performance mutual fund selections that provide instant diversification managed by elite global analysts.",
      metrics: "Analyzed & Curated Selection"
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      
      // 1. GSAP Pinning for the Left Column
      ScrollTrigger.create({
        trigger: rightColumnRef.current,
        pin: leftTextRef.current,
        start: "top 25%", 
        end: "bottom 80%", 
        pinSpacing: false,
      });

      // 2. Left Text Entrance Animation
      gsap.from(leftTextRef.current.children, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
      });

      // 3. Advanced 3D Card Stacking
      cardsRef.current.forEach((card, index) => {
        if (index !== cardsRef.current.length - 1) {
          gsap.to(card, {
            scrollTrigger: {
              trigger: card,
              start: "top 15%", 
              endTrigger: rightColumnRef.current,
              end: "bottom bottom",
              scrub: true, 
            },
            scale: 0.92 - (index * 0.02), 
            // In light mode, dimming to 0.5 looks cleaner than 0.3
            opacity: 0.5, 
            y: -10 * index, 
            transformOrigin: "top center",
            ease: "none"
          });
        }
      });

      // 4. Subtle rotation for the background geometric element
      gsap.to(".geo-rotate", {
        rotation: 360,
        duration: 40,
        repeat: -1,
        ease: "linear"
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    // Switched to Light Theme Background (#F7F9FC)
    <section ref={sectionRef} className="bg-[#F7F9FC] w-full relative py-32 px-6 lg:px-12">
      
      {/* Light Theme Grid Pattern (Using subtle dark blue lines instead of white) */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 71, 135, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 71, 135, 0.3) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 relative z-10 items-start">
        
        {/* Left Column: Fixed via GSAP Pin */}
        <div className="w-full lg:w-5/12 h-fit pt-12 relative" ref={leftTextRef}>
          
          {/* Animated Geometric Element - Adapted for Light Theme */}
          <div className="absolute -top-10 -left-10 w-64 h-64 border border-[#004787]/10 rounded-full geo-rotate pointer-events-none flex items-center justify-center">
            <div className="w-48 h-48 border border-[#FDC400]/20 rounded-full flex items-center justify-center">
              <div className="w-32 h-32 border border-[#004787]/5 rounded-full"></div>
            </div>
          </div>

          <div className="relative z-10 w-full">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-[#004787]/10 shadow-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-[#FDC400] mr-3 animate-pulse"></span>
              <span className="text-sm font-bold text-[#004787] uppercase tracking-widest">Our Capabilities</span>
            </div>
            
            <h2 className="text-5xl lg:text-7xl font-black text-gray-900 leading-[1.05] mb-8 tracking-tight">
              Engineering <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#004787] to-[#0073D1]">your financial</span> <br />
              <span className="text-[#FDC400]">ecosystem.</span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed max-w-md font-medium border-l-2 border-[#004787]/30 pl-6">
              From foundational tax structuring to algorithmic market deployment, our comprehensive suite of services is designed to compound your wealth securely and efficiently.
            </p>
          </div>
        </div>

        {/* Right Column: Scrolling Cards Area */}
        <div className="w-full lg:w-7/12 flex flex-col pb-[30vh]" ref={rightColumnRef}>
          {coreServices.map((service, index) => (
            <div 
              key={service.id}
              ref={addToCards}
              className="sticky transition-shadow duration-500 will-change-transform"
              style={{ top: `${100 + (index * 15)}px`, zIndex: index + 10 }} 
            >
              {/* Light Theme Card - White frosted glass with subtle blue shadow */}
              <div className="bg-white/90 backdrop-blur-3xl rounded-[2.5rem] p-8 md:p-12 border border-white shadow-xl shadow-[#004787]/5 group relative overflow-hidden my-6 hover:shadow-2xl hover:shadow-[#004787]/10 transition-shadow duration-500">
                
                {/* Premium Lighting Effects inside the card */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#004787] rounded-full mix-blend-multiply filter blur-[100px] opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700"></div>
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#004787]/10 to-transparent"></div>
                
                <div className="flex flex-col md:flex-row gap-10 relative z-10">
                  
                  {/* Left Side: Number & Category */}
                  <div className="md:w-1/3 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-100 pb-8 md:pb-0 relative">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#004787]/10 -ml-4 -mt-4 rounded-tl-lg hidden md:block"></div>
                    
                    <div>
                      <span className="text-[#004787]/10 font-black text-6xl leading-none block mb-4">{service.id}</span>
                      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                        {service.category}
                      </h3>
                    </div>
                  </div>

                  {/* Right Side: Service Details & Explore CTA */}
                  <div className="md:w-2/3 flex flex-col pt-4 md:pt-0 h-full justify-between min-h-[200px]">
                    
                    <div>
                      {/* Changed to Primary Blue for Light Theme contrast */}
                      <div className="inline-flex items-center gap-3 text-[#004787] text-xs font-bold uppercase tracking-widest mb-4">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        {service.metrics}
                      </div>
                      
                      <h4 className="text-3xl font-bold text-gray-900 leading-tight mb-4 group-hover:text-[#004787] transition-colors duration-300">
                        {service.title}
                      </h4>
                      
                      <p className="text-base text-gray-600 leading-relaxed mb-8">
                        {service.desc}
                      </p>
                    </div>

                    {/* Dynamic Explore Button adapted for Light Theme */}
                    <div className="mt-auto">
                      <a href={`/services/${service.title.toLowerCase().replace(' ', '-')}`} className="inline-flex items-center gap-3 group/btn cursor-pointer">
                        <span className="text-[#004787] text-sm font-bold uppercase tracking-widest border-b border-transparent group-hover/btn:border-[#004787] transition-colors duration-300 pb-1">
                          Explore Service
                        </span>
                        <div className="flex items-center overflow-hidden">
                          {/* Chevron 1 */}
                          <svg className="w-4 h-4 text-[#004787] opacity-30 transform group-hover/btn:translate-x-1 group-hover/btn:opacity-100 transition-all duration-300 delay-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                          {/* Chevron 2 */}
                          <svg className="w-4 h-4 text-[#004787] opacity-0 transform -translate-x-2 group-hover/btn:translate-x-1 group-hover/btn:opacity-60 transition-all duration-300 delay-75" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                          {/* Chevron 3 */}
                          <svg className="w-4 h-4 text-[#004787] opacity-0 transform -translate-x-4 group-hover/btn:translate-x-1 group-hover/btn:opacity-30 transition-all duration-300 delay-150" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                        </div>
                      </a>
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

export default ServiceShowcase;