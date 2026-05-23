import React from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle, ShieldCheck, Clock, Shield, Factory, Building2, Droplets, Filter, Waves } from "lucide-react";
import { Link } from "react-router-dom";

export default function Commercial() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-dark pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-transparent"></div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
           <motion.span 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-brand-orange font-black uppercase tracking-[0.4em] text-sm block mb-4"
           >
             Commercial Plumbing Specialists
           </motion.span>
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 italic uppercase"
           >
             HEAVY-DUTY <br /> SOLUTIONS WITH <span className="text-brand-orange">PRECISION.</span>
           </motion.h1>
           <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/14045550123" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white flex items-center justify-center gap-2 px-10 py-5 text-lg rounded-full font-bold shadow-xl">
                 Message a Commercial Specialist <ArrowRight size={20} />
              </a>
              <a href="tel:4045550123" className="btn-secondary !bg-white !text-brand-dark flex items-center justify-center h-full px-10 py-5 text-lg">
                 Call Now: (404) 555-0123
              </a>
           </div>
        </div>
      </section>

      <section className="py-24">
         <div className="container mx-auto px-6 lg:px-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Large Sump Pumps", 
                icon: Shield, 
                desc: "Industrial-grade ejector and sump pump systems for commercial basements and parking deck drainage. We handle high-volume management expertly." 
              },
              { 
                title: "Durable Fixtures", 
                icon: Factory, 
                desc: "High-traffic restroom and kitchen fixture installations. We specify and install vandal-resistant, water-saving hardware for large facilities." 
              },
              { 
                title: "Water Filtration", 
                icon: Filter, 
                desc: "Multi-stage commercial filtration for restaurants, medical facilities, and office buildings. Custom solutions for pure, consistent water quality." 
              },
              { 
                title: "Backflow Support", 
                icon: ShieldCheck, 
                desc: "Certified annual backflow preventer testing and repairs. We ensure your facility stays compliant with local municipality water safety codes." 
              },
              { 
                title: "Grease Management", 
                icon: Droplets, 
                desc: "Specialized grease trap installations and maintenance for the food service industry. We keep your drains flowing and your business compliant." 
              },
              { 
                title: "Tenant Improvements", 
                icon: Building2, 
                desc: "Complete plumbing build-outs for office expansions, retail spaces, and industrial upgrades. Reliable infrastructure for growing enterprises." 
              }
            ].map((s, i) => (
              <div key={i} className="bg-brand-light p-10 rounded-[3rem] border border-gray-100 flex flex-col hover:shadow-2xl transition-all">
                 <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-orange shadow-md mb-6">
                    <s.icon size={28} />
                 </div>
                 <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4">{s.title}</h3>
                 <p className="text-gray-500 font-semibold leading-relaxed mb-6 flex-grow">{s.desc}</p>
                 <a href="https://wa.me/14045550123" target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-black flex items-center gap-2 hover:gap-4 transition-all uppercase text-xs tracking-widest">
                    Request a Consultation <ArrowRight size={16} />
                 </a>
              </div>
            ))}
         </div>
      </section>
    </div>
  );
}
