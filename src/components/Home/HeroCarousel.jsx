import React, { useState, useEffect } from 'react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200", // Swapped to high-quality placeholders
    title: "Global Strategy",
    subtitle: "Metropolitan Core Holdings",
    mainTitle: (
      <>
        The Architecture of <br />
        <span className="italic font-light text-gray-500">Enduring Wealth.</span>
      </>
    ),
    description: "Bespoke financial stewardship engineered for multi-generational performance and absolute structural integrity."
  },
  {
    image: "https://images.unsplash.com/photo-1578509376662-81c002778007?auto=format&fit=crop&q=80&w=1200",
    title: "Heritage Preservation",
    subtitle: "Legacy Asset Architecture",
    mainTitle: (
      <>
        Preserving the Legacy of <br />
        <span className="italic font-light text-gray-500">Generations.</span>
      </>
    ),
    description: "Strategic heritage management designed to protect and propagate your family's global influence."
  },
  {
    image: "https://images.unsplash.com/photo-1554469295-88e2c6509f6e?auto=format&fit=crop&q=80&w=1200",
    title: "Future Growth",
    subtitle: "Institutional Structural Integrity",
    mainTitle: (
      <>
        Engineering the Future of <br />
        <span className="italic font-light text-gray-500">Institutional Capital.</span>
      </>
    ),
    description: "Data-driven institutional rigor meeting visionary investment advisory for the modern era."
  }
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-32 pb-32 overflow-hidden px-8 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Content */}
        <div className="lg:col-span-6 space-y-10">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#004787]/10 text-[#004787] text-xs font-bold tracking-widest uppercase mb-4 w-fit border border-[#004787]/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FDC400] animate-pulse"></span>
            Institutional Excellence
          </div>
          
          <div className="relative overflow-hidden min-h-[400px]">
            <div 
              className="flex transition-transform duration-1000 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={index} className="min-w-full">
                  <h1 className="text-5xl lg:text-7xl font-bold text-[#004787] leading-[1.1] -tracking-[0.02em] mb-6">
                    {slide.mainTitle}
                  </h1>
                  <p className="text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed mb-8">
                    {slide.description}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-6 pt-4">
                    <button className="bg-[#FDC400] text-[#004787] px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#FDC400]/20 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#FDC400]/30 transition-all duration-300">
                      Start Your Legacy
                    </button>
                    <button className="group flex items-center gap-2 text-[#004787] font-bold text-lg hover:gap-4 transition-all duration-300">
                      View Portfolios
                      <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fixed the empty grid by adding placeholder metrics */}
          <div className="pt-12 grid gap-8 border-t border-gray-200 grid-cols-2 mt-8">
            <div>
              <div className="text-3xl font-bold text-[#004787]">$2.4B+</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 mt-1">Assets Managed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#004787]">150+</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 mt-1">Global Institutions</div>
            </div>
          </div>
        </div>

        {/* Right Carousel Content */}
        <div className="lg:col-span-6 relative">
          <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-[#004787]/10 relative bg-gray-100 border border-white/50">
            <div 
              className="flex h-full transition-transform duration-1000 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={index} className="min-w-full h-full relative">
                  <img
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    src={slide.image}
                  />
                  
                  {/* Overlay Glass Card */}
                  <div className="absolute bottom-8 left-8 right-8 bg-white/70 backdrop-blur-xl p-6 rounded-2xl border border-white/40 shadow-lg">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#004787]">{slide.title}</h3>
                        <p className="text-sm text-gray-600 font-medium">{slide.subtitle}</p>
                      </div>
                      <div className="bg-[#FDC400]/20 p-2 rounded-lg border border-[#FDC400]/30">
                        <span className="material-symbols-outlined text-[#6C5200]">trending_up</span>
                      </div>
                    </div>
                    
                    {/* Fixed Progress Bar classes */}
                    <div className="w-full bg-[#004787]/10 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#004787] h-full transition-all ease-linear duration-[4000ms]"
                        style={{ width: currentSlide === index ? '100%' : '0%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Carousel Indicators */}
            <div className="absolute top-1/2 -translate-y-1/2 right-6 flex flex-col gap-3 z-20">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'w-3 h-3 bg-white shadow-md'
                      : 'w-2 h-2 bg-white/50 hover:bg-white'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default HeroCarousel;