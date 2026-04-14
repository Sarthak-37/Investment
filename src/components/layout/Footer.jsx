// import React from 'react';
// import { motion } from 'framer-motion';
// import { MapPin, Phone, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
// import { FaFacebook, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";

// const quickLinks = ['About Us', 'Careers', 'Our Services', 'Case Studies', 'Blog', 'Help Center'];
// const legalLinks = ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security', 'Accessibility'];
// const socials = [
//   { icon: FaFacebook, name: 'Facebook' },
//   { icon: FaTwitter, name: 'Twitter' },
//   { icon: FaInstagram, name: 'Instagram' },
//   { icon: FaLinkedin, name: 'LinkedIn' },
// ];

// // Helper array for mocking the calendar grid
// const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);
// const emptyStartDays = Array.from({ length: 5 }, (_, i) => i); 

// const Footer = () => {
//   return (
//     <footer className="relative w-full overflow-hidden bg-black text-white pt-28 pb-8 border-t border-zinc-800">
      
//       {/* 1. Background Effect: Radial Gradient with WIDER Concurrent Rings */}
//       <div 
//         className="absolute inset-0 z-0 pointer-events-none opacity-40"
//         style={{
//           background: `
//             repeating-radial-gradient(
//               circle at 50% 100%, 
//               transparent 0, 
//               transparent 80px, 
//               rgba(255,255,255,0.04) 80px, 
//               rgba(255,255,255,0.04) 82px
//             ),
//             radial-gradient(circle at 50% 100%, rgba(50,50,50,1) 0%, rgba(0,0,0,1) 70%)
//           `
//         }}
//       />

//       {/* 2. Giant Fading Platform Name */}
//       <div 
//         className="absolute bottom-[-8%] left-0 w-full text-center z-0 pointer-events-none select-none"
//         style={{
//           WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 10%, rgba(0,0,0,0) 80%)',
//           maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 10%, rgba(0,0,0,0) 80%)'
//         }}
//       >
//         <span className="text-[22vw] font-black leading-none tracking-tighter text-zinc-900/80">
//           BRAND
//         </span>
//       </div>

//       {/* 3. Main Content Grid */}
//       <div className="relative z-10 max-w-[90rem] mx-auto px-4 md:px-8">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10 pb-24">
          
//           {/* LEFT WRAPPER: Info, Links, Legal, and Newsletter/Contact */}
//           <div className="lg:col-span-8 flex flex-col justify-between gap-12">
            
//             {/* Inner Grid for the 3 top columns */}
//             <div className="grid grid-cols-1 md:grid-cols-8 gap-12">
//               <motion.div 
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6 }}
//                 className="md:col-span-4 flex flex-col gap-6"
//               >
//                 <h2 className="text-5xl font-black tracking-tight">BRAND.</h2>
//                 <p className="text-zinc-400 leading-relaxed text-base mt-2 pr-4">
//                   Elevating digital experiences through precision engineering and immersive design. We build platforms that define the future, crafting scalable, world-class solutions for forward-thinking enterprises globally.
//                 </p>
                
//                 <div className="flex flex-col gap-5 mt-4 text-base text-zinc-300">
//                   <a href="#" className="flex items-center gap-4 hover:text-white transition-colors">
//                     <MapPin className="w-5 h-5 text-zinc-500" />
//                     123 Innovation Drive, Tech District, CA 90210
//                   </a>
//                   <a href="tel:+1234567890" className="flex items-center gap-4 hover:text-white transition-colors">
//                     <Phone className="w-5 h-5 text-zinc-500" />
//                     +1 (234) 567-890
//                   </a>
//                   <a href="mailto:hello@brand.com" className="flex items-center gap-4 hover:text-white transition-colors">
//                     <Mail className="w-5 h-5 text-zinc-500" />
//                     hello@brand.com
//                   </a>
//                 </div>
//               </motion.div>

//               <motion.div 
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: 0.2 }}
//                 className="md:col-span-2 flex flex-col"
//               >
//                 <h3 className="text-xl font-bold mb-6 text-white">Quick Links</h3>
//                 <ul className="flex flex-col gap-4">
//                   {quickLinks.map((link) => (
//                     <li key={link}>
//                       <a href="#" className="text-base text-zinc-400 hover:text-white transition-colors">
//                         {link}
//                       </a>
//                     </li>
//                   ))}
//                 </ul>
//               </motion.div>

//               <motion.div 
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: 0.3 }}
//                 className="md:col-span-2 flex flex-col"
//               >
//                 <h3 className="text-xl font-bold mb-6 text-white">Legal</h3>
//                 <ul className="flex flex-col gap-4">
//                   {legalLinks.map((link) => (
//                     <li key={link}>
//                       <a href="#" className="text-base text-zinc-400 hover:text-white transition-colors">
//                         {link}
//                       </a>
//                     </li>
//                   ))}
//                 </ul>
//               </motion.div>
//             </div>

//             {/* NEW BOTTOM SECTION: Contact Button STACKED ABOVE Newsletter */}
//             <motion.div 
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: 0.4 }}
//               className="flex flex-col gap-8 pt-6 max-w-xl"
//             >
//               {/* Contact Us Block Button */}
//               <button className="w-full sm:w-auto px-10 py-5 text-lg font-bold text-black bg-white rounded-2xl hover:bg-zinc-200 hover:scale-[1.02] transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.15)] flex items-center justify-center">
//                 Contact Us
//               </button>

//               {/* Premium Vertical Newsletter Card */}
//               <div className="w-full bg-zinc-500/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 lg:p-8 flex flex-col gap-5 shadow-2xl">
//                 <div>
//                   <h4 className="text-xl font-bold text-white tracking-tight">Newsletter</h4>
//                   <p className="text-sm text-zinc-400 mt-2">Subscribe to our newsletter for the latest updates, engineering insights, and platform news.</p>
//                 </div>
                
//                 {/* Input field with nested button (Unchanged nested logic) */}
//                 <div className="relative w-full">
//                   <input 
//                     type="email" 
//                     placeholder="Enter email address" 
//                     className="w-full bg-black/40 border border-white/10 rounded-2xl pl-5 pr-[130px] py-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-white/30 transition-all shadow-inner"
//                   />
//                   <button className="absolute right-2 top-2 bottom-2 px-6 bg-white text-black font-bold text-sm rounded-xl hover:bg-zinc-200 transition-colors shadow-md">
//                     Subscribe
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
            
//           </div>

//           {/* RIGHT WRAPPER: Glassmorphic Calendar Widget */}
//           <motion.div 
//             initial={{ opacity: 0, scale: 0.95 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.5 }}
//             className="lg:col-span-4 flex justify-start lg:justify-end"
//           >
//             <div className="w-full max-w-[420px] bg-zinc-500/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl h-fit">
//               <div className="flex items-center justify-between mb-8">
//                 <h4 className="text-xl font-bold text-white">May <span className="text-zinc-400 font-medium">2026</span></h4>
//                 <div className="flex gap-2">
//                   <button className="p-2 hover:bg-white/10 rounded-xl transition-colors"><ChevronLeft className="w-6 h-6 text-zinc-400" /></button>
//                   <button className="p-2 hover:bg-white/10 rounded-xl transition-colors"><ChevronRight className="w-6 h-6 text-zinc-400" /></button>
//                 </div>
//               </div>

//               <div className="grid grid-cols-7 gap-1 mb-4">
//                 {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
//                   <div key={day} className="text-[11px] font-bold text-center text-zinc-500 tracking-wider">{day}</div>
//                 ))}
//               </div>

//               <div className="grid grid-cols-7 gap-2 mb-8">
//                 {emptyStartDays.map(i => <div key={`empty-${i}`} className="aspect-square" />)}
//                 {calendarDays.map(day => (
//                   <button 
//                     key={day}
//                     className={`aspect-square flex items-center justify-center rounded-xl text-base font-medium transition-all ${day === 14 ? 'bg-white text-black shadow-xl shadow-white/20 scale-105' : 'bg-white/5 text-zinc-300 hover:bg-white/15 hover:scale-105'}`}
//                   >
//                     {day}
//                   </button>
//                 ))}
//               </div>

//               <div className="w-full h-px bg-white/10 mb-8" />

//               <div className="flex items-center justify-between mb-6">
//                 <span className="font-bold text-white text-lg">Thu <span className="text-zinc-400 text-base font-medium">14</span></span>
//                 <div className="flex bg-white/5 rounded-xl p-1.5">
//                   <button className="px-5 py-2 text-sm font-semibold text-zinc-400 hover:text-white transition-colors">12h</button>
//                   <button className="px-5 py-2 text-sm font-semibold bg-white/10 rounded-lg text-white shadow-sm">24h</button>
//                 </div>
//               </div>

//               <button className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-base font-bold text-white transition-all">
//                 11:30
//               </button>
//             </div>
//           </motion.div>
//         </div>

//         {/* Bottom Bar: Socials & Copyright */}
//         <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/10">
//           <p className="text-base text-zinc-500">
//             © {new Date().getFullYear()} Brand Inc. All rights reserved.
//           </p>
//           <div className="flex gap-5">
//             {socials.map((social) => (
//               <a 
//                 key={social.name} 
//                 href="#" 
//                 aria-label={social.name}
//                 className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-white hover:text-black hover:scale-110 transition-all duration-300"
//               >
//                 <social.icon className="w-5 h-5" />
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

// export default Footer;
import { Mail, Phone } from 'lucide-react';
import { FaFacebook, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from 'react-icons/fa';


const Footer = () => {
  const socialNav = [
    { icon: FaFacebook, href: "https://facebook.com", name: 'Facebook' },
    { icon: FaInstagram, href: "https://instagram.com", name: 'Instagram' },
    { icon: FaLinkedinIn, href: "https://linkedin.com", name: 'Linkedin' },
    { icon: FaTwitter, href: "https://x.com", name: 'X' },
    { icon: FaYoutube, href: "https://youtube.com", name: 'Youtube' }
  ];

  return (
    <footer className="w-full py-20 px-8 border-t border-white/10 bg-[#001c3b] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand and Description */}
          <div className="lg:col-span-5 pr-8">
            <h2 className="font-playfair text-3xl font-bold text-white mb-8">
              Enrich Investment
            </h2>
            <p className="font-lato text-white/80 leading-relaxed mb-10 max-w-sm text-lg">
              Bespoke financial stewardship designed for generations. We treat your portfolio as a legacy structure, built with precision and care.
            </p>
            <div className="flex gap-6">
              {socialNav.map((item, i) => (
                <a 
                  key={i} 
                  href={item.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="transition-transform hover:scale-110"
                >
                  <img src={item.icon} alt={item.name} className="w-6 h-6 object-contain" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <h5 className="font-playfair text-xl font-bold text-white mb-8">Services</h5>
            <ul className="space-y-4 font-lato text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Wealth Management</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Investment Advisory</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tax Strategy</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h5 className="font-playfair text-xl font-bold text-white mb-8">Company</h5>
            <ul className="space-y-4 font-lato text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our History</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Inquiries Column */}
          <div className="lg:col-span-3">
            <h5 className="font-playfair text-xl font-bold text-white mb-8">Inquiries</h5>
            <ul className="space-y-4 font-lato text-white/70">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary-container" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary-container mt-1 shrink-0" />
                <span className="break-all text-sm md:text-base">info@sovereignmeridian.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 font-lato text-sm text-white/40">
          <div>
            © 2026 Sovereign Meridian. All rights reserved.
          </div>
          <div className="flex gap-8">
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-white/70 transition-colors">Privacy policy</a>
            <a href="/terms" target="_blank" rel="noopener noreferrer" className="hover:text-white/70 transition-colors">Terms of service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;