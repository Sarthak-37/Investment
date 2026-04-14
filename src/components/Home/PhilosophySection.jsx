import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const PhilosophySection = () => {
  // Reference for the image container to detect viewport visibility
  const imageRef = useRef(null);
  
  // Trigger when 90% of the element is visible, and only happen once
  const isImageInView = useInView(imageRef, { amount: 0.9, once: true });

  const quoteText = "True innovation happens at the intersection of elegant design and uncompromising precision.";
  
  // Variants for the typewriter container
  const typewriterContainer = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04, // Speed of the typing effect
        delayChildren: 0.5,    // Slight pause before typing starts
      },
    },
  };

  // Variants for each character in the typewriter effect
  const typewriterCharacter = {
    hidden: { opacity: 0, display: "none" },
    visible: { opacity: 1, display: "inline" },
  };

  return (
    <section className="relative w-full bg-white text-black py-24 md:py-32 overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* LEFT SIDE: Image with Typewriter Quote */}
          <div 
            ref={imageRef}
            className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/10 group"
          >
            {/* The Image */}
            <motion.img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
              alt="Corporate Architecture"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Quote Container */}
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
              <div className="mb-4">
                <span className="text-[#004787] text-4xl font-serif">"</span>
              </div>
              
              {/* Typewriter Animation */}
              <motion.h3 
                variants={typewriterContainer}
                initial="hidden"
                animate={isImageInView ? "visible" : "hidden"}
                className="text-2xl md:text-3xl font-medium text-white leading-snug tracking-tight min-h-[120px]"
              >
                {quoteText.split("").map((char, index) => (
                  <motion.span 
                    key={index} 
                    variants={typewriterCharacter}
                    className="inline"
                  >
                    {char}
                  </motion.span>
                ))}
                
                {/* Blinking Cursor at the end */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  className="inline-block w-[3px] h-[1em] bg-[#004787] ml-1 align-middle"
                />
              </motion.h3>
            </div>
          </div>

          {/* RIGHT SIDE: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center max-w-xl"
          >
            {/* Title */}
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 mb-8">
              Our Core <br />
              <span className="text-[#004787]">Philosophy.</span>
            </h2>

            {/* Spacious Paragraph */}
            <p className="text-lg md:text-xl text-zinc-600 leading-loose mb-12">
              We believe that true innovation happens at the intersection of elegant design and robust engineering. Our approach is rooted in the conviction that complex problems deserve beautifully simple solutions. By stripping away the unnecessary, we empower our clients to navigate the digital landscape with clarity, confidence, and unparalleled speed.
            </p>

            {/* Signature / Tag Line */}
            <div className="flex items-center w-full mt-auto pt-4">
              {/* The Horizontal Line taking up the left space */}
              <div className="h-[2px] bg-zinc-200 flex-grow mr-6" />
              
              {/* The Right-Aligned Text */}
              <div className="flex flex-col items-end text-right">
                <span className="text-sm font-bold tracking-widest uppercase text-zinc-900">
                  Marcus Chen
                </span>
                <span className="text-xs font-semibold tracking-wider uppercase text-[#004787] mt-1">
                  CEO & Founder
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;