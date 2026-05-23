import React from "react";
import { motion } from "motion/react";
import { Droplets, ArrowRight, CheckCircle, ShieldCheck, Clock, Wrench, Waves, Trash2, Siren, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function Emergency() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-dark pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/95 to-transparent"></div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-brand-orange text-white px-6 py-2 rounded-full w-fit flex items-center gap-3 mb-6 shadow-xl border border-white/20"
           >
              <Siren size={20} className="animate-pulse" />
              <span className="font-black uppercase tracking-widest text-xs">Emergency 24/7 Response</span>
           </motion.div>
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 italic uppercase"
           >
             URGENT PLUMBING <br /> SUPPORT <span className="text-brand-orange">RIGHT NOW.</span>
           </motion.h1>
           <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:4045550123" className="btn-primary !bg-white !text-brand-dark flex items-center justify-center gap-3 h-full px-12 py-6 text-xl shadow-[0_20px_50px_rgba(255,255,255,0.1)] group">
                 <Clock size={24} className="text-brand-orange group-hover:rotate-12 transition-transform" />
                 Emergency Call: (404) 555-0123
              </a>
              <a href="https://wa.me/14045550123" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white flex items-center justify-center gap-3 px-10 py-5 text-lg rounded-full font-bold shadow-xl hover:bg-[#20bd5a] transition-all">
                 WhatsApp Dispatch <ArrowRight size={20} />
              </a>
           </div>
        </div>
      </section>

      <section className="py-24">
         <div className="container mx-auto px-6 lg:px-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Drain Cleaning", 
                icon: Waves, 
                desc: "High-pressure hydro-jetting to blast through the toughest clogs. Our technology clears years of grease, debris, and roots to restore pipe flow." 
              },
              { 
                title: "Leak Detection", 
                icon: Droplets, 
                desc: "Non-invasive electronic leak detection locating hidden water issues behind walls or under slabs with pinpoint accuracy before damage spreads." 
              },
              { 
                title: "Water Heaters", 
                icon: Wrench, 
                desc: "Rapid repair and replacement of leaking or malfunctioning tanks. We offer 24/7 service for gas, electric, and tankless units." 
              },
              { 
                title: "Sewer Backup", 
                icon: Trash2, 
                desc: "Immediate intervention for sewer overflows and main line blockages. We use HD video cameras to find and solve the crisis fast." 
              },
              { 
                title: "Burst Pipes", 
                icon: Zap, 
                desc: "Emergency isolation and repair of burst water lines. We help mitigate flood damage with lightning-fast response times Atlanta-wide." 
              },
              { 
                title: "Flood Mitigation", 
                icon: Waves, 
                desc: "Pump-out and stabilization services for plumbing-related flooding. We secure your home's integrity and stop the water at its source." 
              }
            ].map((s, i) => (
              <div key={i} className="bg-brand-light p-10 rounded-[3rem] border border-gray-100 flex flex-col hover:shadow-2xl transition-all">
                 <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-orange shadow-md mb-6">
                    <s.icon size={28} />
                 </div>
                 <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4">{s.title}</h3>
                 <p className="text-gray-500 font-semibold leading-relaxed mb-6 flex-grow">{s.desc}</p>
                 <a href="https://wa.me/14045550123" target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-black flex items-center gap-2 hover:gap-4 transition-all uppercase text-xs tracking-widest">
                    Request Emergency Help <ArrowRight size={16} />
                 </a>
              </div>
            ))}
         </div>
      </section>

      {/* Trust & Speed Banner */}
      <section className="pb-24">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="bg-brand-blue rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden flex flex-col md:flex-row items-center gap-12 shadow-2xl">
               <div className="absolute top-0 right-0 w-1/2 h-full bg-white opacity-[0.03] skew-x-12 transform translate-x-1/2"></div>
               <div className="relative z-10 w-full md:w-2/3">
                  <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mb-6 leading-none">NO HIDDEN <span className="text-brand-orange">FEES.</span> <br /> JUST RESULTS.</h2>
                  <p className="text-xl text-white/70 font-medium mb-10 max-w-xl">We provide upfront pricing on all emergency calls. You approve the cost before we even pick up a wrench. No midnight surprises, just professional fixes.</p>
                  <div className="flex flex-wrap gap-6">
                     <div className="flex items-center gap-3">
                        <CheckCircle className="text-brand-orange" />
                        <span className="font-bold uppercase tracking-widest text-sm">Background Checked</span>
                     </div>
                     <div className="flex items-center gap-3">
                        <CheckCircle className="text-brand-orange" />
                        <span className="font-bold uppercase tracking-widest text-sm">Drug Tested</span>
                     </div>
                     <div className="flex items-center gap-3">
                        <CheckCircle className="text-brand-orange" />
                        <span className="font-bold uppercase tracking-widest text-sm">Fully Licensed</span>
                     </div>
                  </div>
               </div>
               <div className="relative z-10 w-full md:w-1/3 flex justify-center">
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="w-64 h-64 bg-brand-orange rounded-full flex flex-col items-center justify-center p-8 text-center shadow-2xl rotate-12"
                  >
                     <span className="text-6xl font-black mb-2">90</span>
                     <span className="text-sm font-black uppercase tracking-widest leading-none">MINUTES OR LESS <br /> AVG RESPONSE</span>
                  </motion.div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

