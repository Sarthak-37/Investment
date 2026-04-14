import React, { useEffect, useRef, useState } from 'react';

// Scroll reveal hook for kinetic entry
const useScrollReveal = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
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

const AboutAwardsGallery = () => {
  const [sectionRef, isSectionVisible] = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState('All');
  const [isAnimating, setIsAnimating] = useState(false);

  // Gallery Data
  const galleryItems = [
    {
      id: 1,
      title: "ISO 27001:2022 Certification",
      category: "Licenses",
      issuer: "International Organization for Standardization",
      year: "2024",
      image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&q=80&w=600" // Abstract secure tech representation
    },
    {
      id: 2,
      title: "Best Enterprise UI Innovation",
      category: "Awards",
      issuer: "Global Digital Design Awards",
      year: "2025",
      image: "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=600" // Abstract golden/award representation
    },
    {
      id: 3,
      title: "SOC 2 Type II Compliance",
      category: "Licenses",
      issuer: "AICPA Accredited Auditors",
      year: "2025",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600" // Abstract document/audit representation
    },
    {
      id: 4,
      title: "Top 50 Tech Innovators",
      category: "Recognitions",
      issuer: "TechCrunch Disrupt",
      year: "2026",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600" // Abstract tech event representation
    },
    {
      id: 5,
      title: "Data Privacy Framework (GDPR)",
      category: "Licenses",
      issuer: "European Data Protection Board",
      year: "2023",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600" // Abstract global network
    },
    {
      id: 6,
      title: "Excellence in AI Architecture",
      category: "Awards",
      issuer: "AI Engineering Guild",
      year: "2026",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=600" // Abstract AI pattern
    }
  ];

  const categories = ['All', 'Licenses', 'Awards', 'Recognitions'];

  // Smooth filtering transition logic
  const handleCategoryChange = (category) => {
    if (category === activeCategory) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveCategory(category);
      setIsAnimating(false);
    }, 300); // Wait for fade out, then swap data and fade in
  };

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section className="bg-[#F7F9FC] w-full py-24 relative overflow-hidden">
      
      {/* Background Gradients & Accents */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#004787]/20 to-transparent"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#004787] rounded-full mix-blend-multiply filter blur-[200px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10" ref={sectionRef}>
        
        {/* Header Area */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ease-out ${isSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-[#004787]/10 shadow-sm mb-6">
            <span className="text-xl leading-none mr-2 text-[#FDC400]">🏆</span>
            <span className="text-sm font-semibold text-[#004787] uppercase tracking-wider">Proof of Excellence</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6">
            Accreditations & <br />
            <span className="text-[#004787]">Global Recognition.</span>
          </h2>
          <p className="text-lg text-gray-600">
            Our commitment to quality, security, and innovation is validated by the world's most rigorous governing bodies and industry leaders.
          </p>
        </div>

        {/* Dynamic Filter Tabs */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-200 ease-out ${isSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 shadow-sm border 
                ${activeCategory === category 
                  ? 'bg-[#004787] text-white border-[#004787] shadow-lg shadow-[#004787]/30 scale-105' 
                  : 'bg-white text-gray-600 border-white hover:border-[#004787]/30 hover:text-[#004787]'}
              `}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Advanced Gallery Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500 ease-in-out ${isAnimating ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'} ${isSectionVisible && !isAnimating ? 'opacity-100' : 'opacity-0'}`}>
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              // Staggering the entrance of cards
              className="group relative h-80 rounded-[2rem] overflow-hidden bg-white shadow-xl shadow-[#004787]/5 border border-white cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background Image Image */}
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] group-hover:scale-110 grayscale-[30%]"
              />
              
              {/* Base gradient to ensure text is always readable even before hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent"></div>

              {/* Default State Content (Bottom) */}
              <div className="absolute bottom-0 left-0 w-full p-6 transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] group-hover:translate-y-8 group-hover:opacity-0">
                <span className="inline-block px-3 py-1 mb-3 rounded-md bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider border border-white/30">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-white leading-tight">
                  {item.title}
                </h3>
              </div>

              {/* Hover State: Deep Blue Glass Overlay */}
              <div className="absolute inset-0 bg-[#004787]/100 backdrop-blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-500 flex flex-col justify-between p-8 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]">
                
                {/* Top of Hover State */}
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[#FDC400] text-3xl">✦</span>
                    <span className="text-white/60 font-bold text-sm bg-white/10 px-3 py-1 rounded-full">{item.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white leading-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#F7F9FC]/80 text-sm font-medium">
                    Issued by:<br/>
                    <span className="text-white font-bold">{item.issuer}</span>
                  </p>
                </div>

                {/* Bottom of Hover State */}
                <div className="pt-4 border-t border-white/20">
                  <div className="flex items-center gap-2 text-[#FDC400] font-bold text-sm uppercase tracking-wider group/btn">
                    View Credential
                    <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </div>
                </div>

              </div>
              
              {/* Subtle animated border shine effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#FDC400]/50 rounded-[2rem] transition-colors duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutAwardsGallery;