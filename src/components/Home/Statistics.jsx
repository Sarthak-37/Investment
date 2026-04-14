import React, { useState, useEffect, useRef } from 'react';

// Custom lightweight counter hook
const CountUp = ({ end, duration = 2000, prefix = '', suffix = '', shouldStart }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!shouldStart || hasAnimated) return;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      
      // Calculate progress and add an easing function (easeOutExpo) for a premium feel
      let progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOutProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeOutProgress * end));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setHasAnimated(true);
      }
    };
    window.requestAnimationFrame(step);
  }, [shouldStart, end, duration, hasAnimated]);

  return (
    <span>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
};

const Statistics = () => {
  const [triggered, setTriggered] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    // We look for the section itself instead of relying on an external element ID
    // This makes the component fully modular and self-contained
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          // Once triggered, we can stop observing to save resources
          observer.disconnect(); 
        }
      },
      { 
        threshold: 0.2, // Triggers when 20% of the section is visible
        rootMargin: '0px' 
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#004787] py-20 px-8 text-white relative overflow-hidden border-t border-white/10">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FDC400] rounded-full mix-blend-overlay filter blur-[150px] opacity-[0.05] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Stat 1 */}
          <div className={`space-y-3 transition-all duration-1000 transform ${triggered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0ms' }}>
            <div className="text-5xl lg:text-6xl font-black text-[#FDC400] tracking-tight drop-shadow-lg">
              <CountUp end={25} suffix="+" shouldStart={triggered} />
            </div>
            <div className="text-xs lg:text-sm uppercase tracking-widest font-bold text-white/70">Years in Business</div>
          </div>
          
          {/* Stat 2 */}
          <div className={`space-y-3 transition-all duration-1000 transform ${triggered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '150ms' }}>
            <div className="text-5xl lg:text-6xl font-black text-[#FDC400] tracking-tight drop-shadow-lg">
              <CountUp end={1000} suffix="+" shouldStart={triggered} />
            </div>
            <div className="text-xs lg:text-sm uppercase tracking-widest font-bold text-white/70">Private Clients</div>
          </div>
          
          {/* Stat 3 */}
          <div className={`space-y-3 transition-all duration-1000 transform ${triggered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '300ms' }}>
            <div className="text-5xl lg:text-6xl font-black text-[#FDC400] tracking-tight drop-shadow-lg">
              <CountUp end={98} suffix="%" shouldStart={triggered} />
            </div>
            <div className="text-xs lg:text-sm uppercase tracking-widest font-bold text-white/70">Retention Rate</div>
          </div>
          
          {/* Stat 4 */}
          <div className={`space-y-3 transition-all duration-1000 transform ${triggered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '450ms' }}>
            <div className="text-5xl lg:text-6xl font-black text-[#FDC400] tracking-tight drop-shadow-lg">
              <CountUp end={100} suffix="cr+" shouldStart={triggered} />
            </div>
            <div className="text-xs lg:text-sm uppercase tracking-widest font-bold text-white/70">Assets Managed</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Statistics;