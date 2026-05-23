import React from "react";
import { motion } from "motion/react";
import { Thermometer, ArrowRight, CheckCircle, Clock, ShieldCheck, Flame } from "lucide-react";
import { Link } from "react-router-dom";

export default function WaterHeaters() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-dark pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-orange font-black uppercase tracking-[0.4em] text-sm block mb-4"
          >
            Hot Water Experts
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 italic uppercase"
          >
            WATER HEATER <br /> <span className="text-brand-orange">REPAIR & INSTALL.</span>
          </motion.h1>
          <Link to="/book" className="btn-primary inline-flex items-center gap-2 px-10 py-5 text-lg uppercase tracking-tight italic">
            Restore My Hot Water <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-black italic uppercase tracking-tighter text-brand-dark leading-tight">Same-Day Recovery <br /> <span className="text-brand-orange text-shadow-sm">For Any Tank Or Tankless System.</span></h2>
            <p className="text-gray-500 text-lg font-semibold leading-relaxed">
              Don't shower in the cold. We provide same-day repair and replacement for traditional tanks and high-efficiency tankless models. Our master plumbers ensure your system is up to code and running at peak performance.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
               {[
                 { title: "Tankless Experts", icon: Flame },
                 { title: "Traditional Tanks", icon: ShieldCheck },
                 { title: "Same-Day Fix", icon: Clock },
                 { title: "Code Correction", icon: CheckCircle }
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-brand-light rounded-xl flex items-center justify-center text-brand-orange shadow-sm">
                     <item.icon size={20} />
                   </div>
                   <span className="font-black italic uppercase text-xs tracking-wider text-brand-dark">{item.title}</span>
                 </div>
               ))}
            </div>
          </div>
          <div className="rounded-[3rem] overflow-hidden shadow-2xl relative">
            <img 
              src="https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=1000" 
              alt="Water Heater Service"
              className="w-full aspect-video object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-dark/10 pointer-events-none"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
