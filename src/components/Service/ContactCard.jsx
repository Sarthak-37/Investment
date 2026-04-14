import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa';

const ContactCard = () => {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const contentRefs = useRef([]);

  // Helper to neatly collect refs for the staggered animation
  const addToContent = (el) => {
    if (el && !contentRefs.current.includes(el)) {
      contentRefs.current.push(el);
    }
  };

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Using a GSAP Timeline guarantees the sequence fires correctly
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Card fades and scales up
      tl.from(cardRef.current, {
        y: 40,
        opacity: 0,
        scale: 0.98,
        duration: 0.8
      })
      // 2. Sticker Image pops out
      .from(imageRef.current, {
        x: -50,
        opacity: 0,
        rotationZ: -5,
        duration: 0.8,
        ease: 'back.out(1.5)'
      }, "-=0.4") // Start slightly before the card finishes
      // 3. Text, Line, and Buttons stagger in reliably
      .from(contentRefs.current, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15
      }, "-=0.4");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full py-24 px-4 sm:px-6 lg:px-12 bg-[#F7F9FC] flex justify-center items-center relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#004787] rounded-full mix-blend-multiply filter blur-[200px] opacity-[0.04] pointer-events-none"></div>

      {/* Main Card - FULL WIDTH (w-full) */}
      <div 
        ref={cardRef}
        className="bg-white rounded-[2.5rem] shadow-2xl shadow-[#004787]/10 p-8 md:p-12 lg:p-16 w-full lg:max-w-7xl flex flex-col md:flex-row items-center gap-12 relative overflow-visible border border-[#004787]/5"
      >
        
        {/* Left Side: Cutout/Sticker Image */}
        <div className="w-full md:w-5/12 flex justify-center md:justify-end relative z-20">
          <div 
            ref={imageRef}
            // Negative margins pull the image out. 
            className="w-[280px] sm:w-[320px] md:w-[450px] -mt-16 md:-mt-32 md:-ml-12 drop-shadow-2xl"
          >
            {/* PRO TRICK: Using mix-blend-darken on an image with a light background 
              automatically acts like a transparent PNG cutout!
            */}
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
              alt="Financial Advisor" 
              className="w-full h-auto object-contain filter contrast-125 mix-blend-darken"
            />
          </div>
        </div>

        {/* Right Side: Contact Content */}
        <div className="w-full md:w-7/12 flex flex-col items-center md:items-start text-center md:text-left relative z-10">
          
          <div ref={addToContent} className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#004787]/5 border border-[#004787]/10 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FDC400] mr-2 animate-pulse"></span>
            <span className="text-xs font-bold text-[#004787] uppercase tracking-wider">Ready to talk?</span>
          </div>

          <h2 ref={addToContent} className="text-4xl md:text-5xl lg:text-6xl font-black text-[#004787] mb-4 tracking-tight leading-tight">
            Let's Engineer Your <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#004787] to-[#0073D1]">Financial Future.</span>
          </h2>
          
          <p ref={addToContent} className="text-gray-600 text-lg leading-relaxed mb-8 max-w-lg">
            Whether you need comprehensive portfolio restructuring or quick insights on tax optimization, our advisory team is on standby to assist you directly.
          </p>
          
          {/* Amazing Gradient Separator Line */}
          <div 
            ref={addToContent}
            className="h-[3px] w-full max-w-[80%] md:max-w-full bg-gradient-to-r from-[#004787] via-[#FDC400] to-transparent rounded-full mb-8"
          ></div>

          {/* Action Buttons Row */}
          <div ref={addToContent} className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
            
            {/* Mail Button */}
            <a 
              href="mailto:hello@yourcompany.com"
              className="group flex items-center justify-center gap-3 bg-white text-[#004787] font-bold text-sm md:text-base px-8 py-4 rounded-xl border-2 border-[#004787]/20 hover:border-[#004787] hover:bg-[#004787] hover:text-white transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1"
            >
              <FaEnvelope className="text-xl group-hover:scale-110 transition-transform" />
              <span>Email Us</span>
            </a>

            {/* WhatsApp Button - using standard WhatsApp Green */}
            <a 
              href="https://wa.me/1234567890" 
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold text-sm md:text-base px-8 py-4 rounded-xl hover:bg-[#1EBE5D] transition-all duration-300 shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/50 hover:-translate-y-1"
            >
              <FaWhatsapp className="text-2xl group-hover:rotate-12 transition-transform" />
              <span>WhatsApp Chat</span>
            </a>
            
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactCard;