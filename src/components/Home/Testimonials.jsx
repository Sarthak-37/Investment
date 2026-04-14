import React from 'react';

const testimonials = [
  {
    name: "Marcus Thorne",
    role: "Chairman, Thorne Enterprises",
    quote: "Enrich Investments doesn't just manage capital; they architect legacies. Their attention to structural integrity in our portfolio has been transformative.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256"
  },
  {
    name: "Elena Vancamp",
    role: "Global Philanthropist",
    quote: "Their institutional-grade rigor combined with a deeply personal advisory approach is unique in the industry. They navigate complexities with precision.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256"
  },
  {
    name: "Lord Julian Sterling",
    role: "Sterling Private Office",
    quote: "Discretion and results are the two pillars of our partnership. Enrich Investments has consistently outperformed benchmarks while maintaining absolute privacy.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=256"
  },
  {
    name: "Dr. Sarah Chen",
    role: "Chen Family Foundation",
    quote: "The transition of our family assets to the next generation was handled with remarkable sensitivity and strategic foresight. Truly institutional-grade stewardship.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=256"
  },
  {
    name: "Alistair Moretti",
    role: "CEO, Moretti Capital",
    quote: "Their tax optimization strategies have been instrumental in our international expansion. A partner that understands the nuances of global jurisdiction.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256"
  },
  {
    name: "Lady Catherine Brooke",
    role: "Brooke Heritage Trust",
    quote: "In an era of volatility, Enrich Investments provides the calm and the clarity required to make significant institutional moves. They are our most trusted advisors.",
    image: "https://images.unsplash.com/photo-1598550874175-4d0ef43ce2eb?auto=format&fit=crop&q=80&w=256"
  }
];

const TestimonialCard = ({ testimonial }) => (
  /* Replaced border-secondary-container with your #FDC400 gold */
  <div className="flex-shrink-0 w-[400px] bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-[#FDC400]/50 transition-colors duration-500 flex flex-col justify-between mx-4">
    <div>
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          /* Replaced text-secondary-container with your #FDC400 gold */
          <span key={i} className="material-symbols-outlined text-[#FDC400] text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
        ))}
      </div>
      <p className="font-lato text-white/90 italic leading-relaxed mb-8">"{testimonial.quote}"</p>
    </div>
    <div className="flex items-center gap-4">
      {/* Replaced border-secondary-container with your #FDC400 gold */}
      <img alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border border-[#FDC400]/30" src={testimonial.image} />
      <div>
        {/* Replaced text-secondary-container with your #FDC400 gold */}
        <h4 className="text-[#FDC400] font-bold text-sm">{testimonial.name}</h4>
        <p className="text-white/60 text-xs uppercase tracking-widest">{testimonial.role}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const firstRow = testimonials.slice(0, 3);
  const secondRow = testimonials.slice(3, 6);

  return (
    // The background color is perfectly aligned with your schema
    <section className="bg-[#004787] py-24 overflow-hidden relative">
      
      {/* Optional: Added subtle gradient masks on the edges to make the marquee fade out elegantly */}
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#004787] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#004787] to-transparent z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-8 mb-16 relative z-20">
        <div className="text-center">
          {/* Replaced text-secondary-container with your #FDC400 gold */}
          <h2 className="text-4xl lg:text-5xl font-playfair font-medium text-[#FDC400] tracking-tight">The Voice of Trust</h2>
          {/* Replaced bg-secondary-container with your #FDC400 gold */}
          <div className="w-20 h-1 bg-[#FDC400] mx-auto mt-6 rounded-full"></div>
        </div>
      </div>

      <div className="space-y-12">
        {/* Row 1: Right to Left */}
        {/* The hover:pause-marquee is a great CSS addition to let users read the cards */}
        <div className="relative flex overflow-hidden group">
          <div 
            className="flex animate-marquee gap-0 w-max group-hover:[animation-play-state:paused]"
            style={{ '--duration': '60s' }}
          >
            {[...firstRow, ...firstRow, ...firstRow, ...firstRow].map((item, i) => (
              <TestimonialCard key={i} testimonial={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Left to Right */}
        <div className="relative flex overflow-hidden group">
          <div 
            className="flex animate-marquee-reverse gap-0 w-max group-hover:[animation-play-state:paused]"
            style={{ '--duration': '60s' }}
          >
            {[...secondRow, ...secondRow, ...secondRow, ...secondRow].map((item, i) => (
              <TestimonialCard key={i} testimonial={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;