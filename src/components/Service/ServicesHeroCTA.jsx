import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const ServicesHeroCTA = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  // Store references to each card for GSAP targeting
  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const services = [
    {
      id: 1,
      name: "Retirement Services",
      image: "https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?auto=format&fit=crop&q=80&w=500",
      // Tailwind positioning classes to scatter them
      position: "top-[0%] right-[10%] w-48 z-10",
      delay: 0
    },
    {
      id: 2,
      name: "Goal Planning",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=500",
      position: "top-[25%] left-[5%] w-56 z-20",
      delay: 0.1
    },
    {
      id: 3,
      name: "Investment",
      image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=500",
      position: "top-[45%] right-[0%] w-60 z-30",
      delay: 0.2
    },
    {
      id: 4,
      name: "Tax Planning",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=500",
      position: "bottom-[5%] left-[15%] w-52 z-40",
      delay: 0.3
    },
    {
      id: 5,
      name: "Mutual Funds",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=500",
      position: "bottom-[15%] right-[25%] w-44 z-50",
      delay: 0.4
    }
  ];

  useEffect(() => {
    // GSAP Context ensures animations are cleaned up properly on unmount
    let ctx = gsap.context(() => {
      
      // 1. Entrance Animation: Cards pop in from below
      gsap.fromTo(cardsRef.current,
        { 
          y: 150, 
          opacity: 0, 
          scale: 0.8,
          rotationZ: () => gsap.utils.random(-15, 15) // Random initial tilt
        },
        { 
          y: 0, 
          opacity: 1, 
          scale: 1, 
          rotationZ: () => gsap.utils.random(-5, 5), // Settle into a slight tilt
          duration: 1.2, 
          stagger: 0.15, 
          ease: "back.out(1.5)",
          onComplete: () => {
            // 2. Continuous Floating Animation
            cardsRef.current.forEach((card, index) => {
              // Create a unique floating timeline for each card
              gsap.to(card, {
                y: `+=${gsap.utils.random(15, 25)}`, // Float up/down
                x: `+=${gsap.utils.random(-10, 10)}`, // Drift left/right
                rotationZ: `+=${gsap.utils.random(-3, 3)}`, // Slight twisting
                duration: gsap.utils.random(3, 5), // Random speed
                yoyo: true, // Go back and forth
                repeat: -1, // Infinite loop
                ease: "sine.inOut",
                delay: index * 0.2 // Desync the floats
              });
            });
          }
        }
      );

      // Animate text entrance
      gsap.fromTo(".hero-text-anim", 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.2 }
      );

    }, containerRef);

    return () => ctx.revert(); // Cleanup GSAP on unmount
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[90vh] w-full bg-[#F7F9FC] flex items-center justify-center overflow-hidden py-24 px-6 lg:px-12">
      
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#004787] rounded-full mix-blend-multiply filter blur-[150px] opacity-10"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#FDC400] rounded-full mix-blend-multiply filter blur-[150px] opacity-10"></div>
      </div>

      <div className="relative max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        
        {/* Left Column: CTA Text */}
        <div className="flex flex-col items-start space-y-8 z-20">
          <div className="hero-text-anim inline-flex items-center px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#FDC400] mr-2 animate-pulse"></span>
            <span className="text-sm font-bold text-[#004787] uppercase tracking-wider">Wealth Management</span>
          </div>
          
          <h1 className="hero-text-anim text-5xl lg:text-7xl font-black text-gray-900 leading-[1.1] tracking-tight">
            Secure Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#004787] to-[#0073D1]">Financial Future.</span>
          </h1>
          
          <p className="hero-text-anim text-lg text-gray-600 max-w-lg leading-relaxed font-medium bg-white/40 backdrop-blur-sm p-4 rounded-2xl border border-white/50">
            From strategic goal planning to dynamic investment portfolios, our expert advisors craft tailored financial ecosystems designed to protect and exponentially grow your wealth.
          </p>
          
          <div className="hero-text-anim pt-4">
            <button className="group relative px-8 py-4 rounded-2xl bg-[#004787] text-white font-bold shadow-xl shadow-[#004787]/30 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#004787]/40">
              {/* Button Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
              <span className="relative flex items-center gap-3 text-lg tracking-wide">
                Explore Services
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: Scattered GSAP Glass Cards */}
        <div className="relative h-[600px] w-full hidden lg:block perspective-1000">
          {services.map((service, index) => (
            <div
              key={service.id}
              ref={addToRefs}
              className={`absolute ${service.position} rounded-2xl p-2 bg-white/40 backdrop-blur-2xl border border-white/60 shadow-2xl shadow-[#004787]/10 group cursor-pointer hover:!z-[60]`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
                <img 
                  src={service.image} 
                  alt={service.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#004787]/60 to-transparent opacity-60"></div>
              </div>

              {/* Glassmorphic Badge overlaid on the image */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-white/90 backdrop-blur-md border border-white/50 py-2 px-3 rounded-lg shadow-lg text-center transform transition-all duration-300 group-hover:-translate-y-2 group-hover:bg-white">
                <span className="text-[#004787] font-bold text-xs md:text-sm whitespace-nowrap">
                  {service.name}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesHeroCTA;