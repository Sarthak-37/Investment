import React, { useEffect, useRef, useState } from 'react';

// Hook 1: Detects entering/exiting for card animations
const useScrollReveal = (threshold = 0.2) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold, rootMargin: '-10% 0px -15% 0px' }
    );
    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold]);

  return [ref, isVisible];
};

// Hook 2: Calculates scroll progress specifically for the timeline line
const useTimelineProgress = () => {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how far the container has scrolled relative to the middle of the screen
      const scrolled = (viewportHeight / 2) - rect.top;
      const total = rect.height;
      
      let percent = (scrolled / total) * 100;
      // Clamp between 0 and 100
      percent = Math.max(0, Math.min(100, percent));
      setProgress(percent);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return [containerRef, progress];
};

// Timeline Card Component
const TimelineItem = ({ year, title, description }) => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div ref={ref} className="relative pl-12 md:pl-24 py-16 group">
      {/* Animated Timeline Dot */}
      <div 
        className={`absolute left-[4px] md:left-[12px] top-16 w-6 h-6 rounded-full border-4 border-[#F7F9FC] shadow-sm transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] z-20 
          ${isVisible ? 'bg-[#FDC400] scale-125 shadow-lg shadow-[#FDC400]/50' : 'bg-[#004787]/30 scale-75'}`}
      ></div>

      {/* Card Content */}
      <div 
        className={`bg-white/90 backdrop-blur-xl rounded-2xl p-8 border border-white shadow-xl shadow-[#004787]/5 transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] relative z-20
          ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'}
          hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#004787]/15 hover:border-[#004787]/20`}
      >
        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-4">
          <span className="text-3xl font-extrabold text-[#004787] tracking-tight">
            {year}
          </span>
          <div className="h-1.5 w-1.5 rounded-full bg-[#6C5200] hidden md:block opacity-60"></div>
          <h3 className="text-xl font-bold text-gray-900 leading-tight">
            {title}
          </h3>
        </div>
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

// Main Component
const AboutTimeline = () => {
  const [timelineRef, progress] = useTimelineProgress();

  const milestones = [
    {
      id: 1,
      year: "2020",
      title: "The Genesis",
      description: "Founded with a vision to bridge the gap between complex software architecture and intuitive user experiences. Our first major client recognized our commitment to pixel-perfect delivery."
    },
    {
      id: 2,
      year: "2022",
      title: "Scaling Operations",
      description: "Expanded our team of core developers and designers. Successfully launched over 50+ enterprise solutions, maintaining a 99% client retention rate."
    },
    {
      id: 3,
      year: "2024",
      title: "Global Recognition",
      description: "Awarded 'Best Digital Innovation' for our proprietary workflow automation tools. Opened our second headquarters to support our growing international client base."
    },
    {
      id: 4,
      year: "2026",
      title: "AI & The Future",
      description: "Pioneering the integration of autonomous agentic workflows into everyday business SaaS platforms, setting a new standard for operational efficiency."
    }
  ];

  return (
    <section className="bg-[#F7F9FC] w-full relative pb-32 pt-16">
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[30%] left-[-5%] w-96 h-96 bg-[#004787] rounded-full mix-blend-multiply filter blur-[150px] opacity-10 pointer-events-none z-0"></div>

      {/* Main Container 
          CRITICAL FIX: Removed `items-start` from the parent.
          By default, flex items stretch. This means the left column wrapper
          will be exactly as tall as the scrolling right column.
      */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 relative z-10">
        
        {/* Left Column (Wrapper) - This column is tall! */}
        <div className="w-full lg:w-5/12 relative">
          
          {/* THE STICKY CONTENT - This box slides down inside the tall wrapper */}
          <div className="lg:sticky lg:top-32 pt-12 lg:pt-0 h-fit space-y-6 relative z-20">
            
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-[#004787]/10 shadow-sm relative z-10">
              <span className="w-2 h-2 rounded-full bg-[#004787] mr-2 animate-pulse"></span>
              <span className="text-sm font-semibold text-[#004787] uppercase tracking-wider">Our Journey</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-[1.1] relative z-10">
              A History of <br />
              <span className="text-[#004787]">Relentless Innovation</span>
            </h2>
            
            <p className="text-lg text-gray-800 leading-relaxed font-medium bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-white/60 shadow-lg shadow-[#004787]/5 relative overflow-hidden z-10">
              <span className="absolute top-0 left-0 w-1 h-full bg-[#004787]"></span>
              From our humble beginnings to becoming a leader in digital transformation, our timeline is defined by the milestones we've achieved alongside our visionary partners. Every year represents a leap forward in technology and design.
            </p>
            
            <div className="pt-4 relative z-10">
              <div className="flex items-center gap-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white shadow-md inline-flex hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-default">
                <div className="w-12 h-12 rounded-full bg-[#004787] shadow-lg flex items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-white/20 blur-[2px] rounded-full top-[-50%]"></div>
                  <span className="text-[#FDC400] text-xl relative z-10">✦</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Proven Track Record</p>
                  <p className="text-xs text-[#6C5200] font-medium">Years of consistent delivery</p>
                </div>
              </div>
            </div>

          </div>

          {/* Background Image - Positioned below paragraph and faded */}
          <div className="absolute inset-0 top-[25%] w-full h-150 pointer-events-none z-0 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
              alt="Company Background" 
              className="w-full h-full object-cover grayscale opacity-60"
            />
            {/* Fade overlay to blend with background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F7F9FC]/30 to-[#F7F9FC] pointer-events-none"></div>
          </div>
        </div>

        {/* Right Column: Scrolling Timeline */}
        <div className="w-full lg:w-7/12 relative z-10" ref={timelineRef}>
          
          {/* THE MASTER TIMELINE TRACK */}
          <div className="absolute left-[14px] md:left-[22px] top-12 bottom-12 w-1.5 bg-[#004787]/10 rounded-full overflow-hidden z-0">
            {/* THE FILLING GRADIENT PROGRESS */}
            <div 
              className="absolute top-0 left-0 w-full rounded-full bg-gradient-to-b from-[#004787] via-[#004787] to-[#FDC400] transition-all duration-200 ease-out"
              style={{ height: `${progress}%` }}
            ></div>
          </div>
          
          <div className="flex flex-col pt-8 lg:pt-0">
            {milestones.map((milestone) => (
              <TimelineItem 
                key={milestone.id}
                year={milestone.year}
                title={milestone.title}
                description={milestone.description}
              />
            ))}
            {/* Spacer to allow scrolling past the last item smoothly */}
            <div className="h-[20vh]"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutTimeline;