import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Using the requested color #004787 as the primary accent
const primaryBlue = "#004787";

const slides = [
  {
    id: 1,
    label: "Innovation Leader",
    title: "Revolutionize Your Digital Presence",
    description: "We engineering world-class digital platforms that combine cutting-edge technology with immersive user experiences to define the future of your industry.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2560&auto=format&fit=crop", // Tech/Engineering vibe
    ctaPrimary: "Explore Solutions",
    ctaSecondary: "View Case Studies"
  },
  {
    id: 2,
    label: "Future Proof Tech",
    title: "Scalable Architecture for Global Enterprise",
    description: "Build on a foundation designed for growth. Our cloud-native solutions ensure peak performance, unparalleled security, and seamless scalability.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2560&auto=format&fit=crop", // Space/Data vibe
    ctaPrimary: "Platform Overview",
    ctaSecondary: "Request Demo"
  },
  {
    id: 3,
    label: "Design Driven",
    title: "Immersive Experiences That Convert",
    description: "Move beyond standard UI. We craft deeply engaging, motion-rich interfaces that captivate users and drive measurable business results.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2560&auto=format&fit=crop", // Sleek Retro Tech vibe
    ctaPrimary: "Our Process",
    ctaSecondary: "Contact Sales"
  }
];

// Framer Motion Variants for staggered text animation
const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Delay between children animations
      delayChildren: 0.3,   // Waiting for image transition to settle slightly
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 100, damping: 20 } 
  },
};

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  // state to determine direction of slide for specific animations if needed
  const [direction, setDirection] = useState(0); 

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  // Autoplay functionality
  useEffect(() => {
    const timer = setInterval(nextSlide, 8000); // 8 seconds per slide
    return () => clearInterval(timer);
  }, [nextSlide]);

  const currentSlide = slides[currentIndex];

  return (
    // Height set to 90vh to leave room for the header without requiring scroll immediately
    <section className="relative w-full h-[90vh] overflow-hidden bg-black text-white">
      
      {/* 1. Image Layer with Cross-fade Animation */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={currentSlide.title}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.6, scale: 1 }} // Opacity < 1 for text readability over image
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} // Premium custom ease
          />
        </AnimatePresence>
        
        {/* Subtle vignette overlay to ensure bottom-left text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
      </div>

      {/* 2. Content Layer (Left Aligned, wide container) */}
      <div className="relative z-20 max-w-[95rem] mx-auto h-full px-6 md:px-10 flex items-center justify-start">
        
        {/* AnimatePresence allows components to animate out when they are removed from the React tree */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            variants={textContainerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="flex flex-col gap-5 max-w-4xl left-align"
          >
            {/* Label - Modern Fintech Pulse Badge */}
            <motion.div 
              variants={textItemVariants}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-[0_0_20px_-5px_rgba(0,71,135,0.4)] w-55 justify-center"
            >
              {/* Pulsing Real-time Dot */}
              <span className="relative flex h-2 w-2">
                <span 
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: primaryBlue }}
                ></span>
                <span 
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: primaryBlue }}
                ></span>
              </span>
              
              {/* Crisp, widely-tracked text */}
              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-zinc-200 mt-[1px]">
                {currentSlide.label}
              </span>
            </motion.div>

            {/* Title - Large, bold typography */}
            <motion.h1 
              variants={textItemVariants}
              className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-white"
            >
              {currentSlide.title}
            </motion.h1>

            {/* Description - readable size, grayed for hierarchy */}
            <motion.p 
              variants={textItemVariants}
              className="text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl mt-2"
            >
              {currentSlide.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={textItemVariants}
              className="flex flex-wrap gap-4 mt-6"
            >
              <button 
                className="px-8 py-4 text-base font-bold text-white rounded-full hover:scale-105 transition-all duration-300 shadow-lg"
                style={{ backgroundColor: primaryBlue, boxShadow: `0 10px 30px -5px ${primaryBlue}40` }}
              >
                {currentSlide.ctaPrimary}
              </button>
              <button 
                className="px-8 py-4 text-base font-bold text-white bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:scale-105 transition-all duration-300 backdrop-blur-sm"
              >
                {currentSlide.ctaSecondary}
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3. Navigation Controls (Premium Glassmorphism) */}
      <div className="absolute bottom-10 right-10 z-30 flex items-center gap-4">
        {/* Arrow Controls */}
        <div className="flex gap-2 bg-white/5 border border-white/10 backdrop-blur-xl rounded-full p-1.5 shadow-2xl">
          <button 
            onClick={prevSlide}
            className="p-3 rounded-full text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={nextSlide}
            className="p-3 rounded-full text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex gap-2.5 px-1">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className="relative w-12 h-1.5 group"
              aria-label={`Go to slide ${index + 1}`}
            >
              {/* Background of dot */}
              <div className="absolute inset-0 rounded-full bg-zinc-600 transition-colors group-hover:bg-zinc-500" />
              {/* Active visual filler */}
              {index === currentIndex && (
                <motion.div 
                  layoutId="activeHeroDot"
                  className="absolute inset-0 rounded-full z-10"
                  style={{ backgroundColor: primaryBlue }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;