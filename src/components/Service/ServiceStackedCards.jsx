import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ServiceFullScreenZoom = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const addToCards = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const services = [
    {
      id: "01",
      title: "Retirement Services",
      tagline: "Sustained Generational Income",
      desc: "Secure your legacy with precision-engineered portfolios designed to outpace inflation and provide sustained, predictable income over decades. We build fortresses around your hard-earned capital.",
      image: "https://images.unsplash.com/photo-1562240020-ce31ccb0fa7d?auto=format&fit=crop&q=80&w=1600", 
      features: ["Income Structuring", "Inflation Hedging", "Legacy Protection"],
      stats: [
        { label: "Assets Protected", value: "$2.4B+" },
        { label: "Client Retention", value: "99.2%" },
        { label: "Avg. Yield Increase", value: "8.4%" },
        { label: "Generations Managed", value: "3+" }
      ]
    },
    {
      id: "02",
      title: "Goal Planning",
      tagline: "Algorithmic Wealth Mapping",
      desc: "Transform abstract financial dreams into concrete, algorithmic roadmaps. We define milestones, adapt asset allocation in real-time, and execute with relentless precision.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600", 
      features: ["Milestone Tracking", "Adaptive Allocation", "Risk Assessment"],
      stats: [
        { label: "Roadmaps Engineered", value: "15,000+" },
        { label: "Target Accuracy", value: "98.5%" },
        { label: "Milestones Hit", value: "45,000+" },
        { label: "Algorithm Updates", value: "Daily" }
      ]
    },
    {
      id: "03",
      title: "Investment Strategies",
      tagline: "Institutional-Grade Execution",
      desc: "Gain access to institutional-grade private markets, sophisticated equities, and real-time algorithmic rebalancing tailored specifically to your unique risk profile and horizon.",
      image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=1600", 
      features: ["Private Markets", "Equities", "Algorithmic Rebalancing"],
      stats: [
        { label: "Global Markets", value: "50+" },
        { label: "Execution Speed", value: "< 2ms" },
        { label: "Active Nodes", value: "1,200+" },
        { label: "Data Points/Sec", value: "5M+" }
      ]
    },
    {
      id: "04",
      title: "Tax Planning",
      tagline: "Maximized Retained Capital",
      desc: "Protect your wealth from inefficient tax bleed. Our advisory experts continuously utilize proactive loss harvesting and optimal global entity structuring to keep your money yours.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1600", 
      features: ["Loss Harvesting", "Entity Structuring", "Liability Mitigation"],
      stats: [
        { label: "Capital Retained", value: "$450M+" },
        { label: "Jurisdictions", value: "12" },
        { label: "Audits Passed", value: "100%" },
        { label: "Structures Built", value: "850+" }
      ]
    },
    {
      id: "05",
      title: "Mutual Funds",
      tagline: "Curated Global Diversification",
      desc: "Leverage curated, high-performance mutual fund selections that provide instant global diversification, meticulously managed and vetted by elite financial analysts.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=1600", 
      features: ["Global Exposure", "Vetted Managers", "Instant Diversification"],
      stats: [
        { label: "Curated Funds", value: "Top 1%" },
        { label: "Monitoring", value: "24/7" },
        { label: "Analysts", value: "150+" },
        { label: "Diversification", value: "Maximized" }
      ]
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      
      // 1. Initial Setup
      // First card (index 0) starts at normal position (yPercent: 0).
      // All other cards start off-screen at the bottom (yPercent: 100).
      gsap.set(cardsRef.current, {
        yPercent: (i) => (i === 0 ? 0 : 100),
        scale: 1,
        zIndex: (i) => i, // Stack them sequentially
        transformOrigin: "center center",
      });

      // 2. The Master Scroll Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${(services.length - 1) * 100}%`,
          pin: true,
          scrub: 1, // Smooth scrolling interpretation
        }
      });

      // 3. The Slide Up & Shrink Animation
      cardsRef.current.forEach((card, index) => {
        if (index === 0) return; // Skip the first card (it doesn't slide up)

        const prevCard = cardsRef.current[index - 1];
        const syncLabel = `sync-${index}`;
        tl.add(syncLabel);

        // A. The Previous card shrinks (No fade out, just shrinks and slightly darkens for 3D depth)
        tl.to(prevCard, {
          scale: 0.9,
          filter: "brightness(0.6)", // Dims the card to push it into the background
          ease: "none" // Linear easing is best for scrubbed scrolling
        }, syncLabel);

        // B. The Incoming card slides up from the bottom (0% Y translation)
        tl.to(card, {
          yPercent: 0,
          boxShadow: "0px -30px 50px rgba(0,0,0,0.6)", // Casts a shadow onto the shrinking card below
          ease: "none"
        }, syncLabel);
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    // Base section uses your schema's blue shade as the backdrop when cards shrink
    <section ref={sectionRef} className="bg-[#00386b] w-full h-screen relative overflow-hidden">
      
      {services.map((service, index) => (
        <div 
          key={service.id}
          ref={addToCards}
          className="absolute inset-0 w-full h-full flex flex-col lg:flex-row will-change-transform rounded-2xl lg:rounded-none overflow-hidden"
        >
          
          {/* LEFT: 60% Image Section */}
          <div className="w-full lg:w-[60%] h-[40%] lg:h-full relative overflow-hidden bg-black">
            <img 
              src={service.image} 
              alt={service.title} 
              className="w-full h-full object-cover filter contrast-110"
            />
            
            {/* Ambient gradients to blend the image seamlessly into the right panel */}
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#004787] via-[#004787]/40 to-transparent opacity-80"></div>
            
            <div className="absolute top-8 left-8 lg:top-12 lg:left-12 mix-blend-overlay opacity-30">
              <span className="text-[120px] lg:text-[250px] font-black leading-none text-white">{service.id}</span>
            </div>
          </div>

          {/* RIGHT: 40% Text Content */}
          <div className="w-full lg:w-[40%] h-[60%] lg:h-full bg-[#004787] flex flex-col justify-center px-6 md:px-12 lg:px-16 relative overflow-hidden border-l border-white/5 py-20">
            
            {/* Background Geometric Decor */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle_at_top_right,_#FDC400_0%,_transparent_60%)] opacity-[0.05] pointer-events-none"></div>
            
            <div className="relative z-10 flex-1 flex flex-col justify-center">
              
              <div className="mb-6 lg:mb-8">
                <div className="inline-flex items-center gap-3 text-[#FDC400] text-xs font-bold uppercase tracking-widest mb-4">
                  <span className="w-8 h-px bg-[#FDC400]"></span>
                  {service.tagline}
                </div>
                
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 lg:mb-6 leading-[1.1] tracking-tight">
                  {service.title}
                </h2>
                
                <p className="text-blue-100/80 leading-relaxed text-sm lg:text-lg font-medium max-w-md">
                  {service.desc}
                </p>
              </div>

              {/* Service Capabilities (List) */}
              <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-10">
                {service.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-center gap-4">
                    <div className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-[#FDC400]/10 border border-[#FDC400]/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-[#FDC400]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-white font-semibold tracking-wide text-sm md:text-base">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Enhanced Visual Component: Analytics Grid */}
              <div className="mt-auto pt-6 lg:pt-8 border-t border-white/10">
                <div className="grid grid-cols-2 gap-y-4 lg:gap-y-6 gap-x-4">
                  {service.stats.map((stat, sIndex) => (
                    <div key={sIndex} className="flex flex-col">
                      <span className="text-xl lg:text-3xl font-black text-white mb-1 tracking-tight">
                        {stat.value}
                      </span>
                      <span className="text-[9px] lg:text-xs font-bold text-[#FDC400] uppercase tracking-widest opacity-80">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      ))}
    </section>
  );
};

export default ServiceFullScreenZoom;