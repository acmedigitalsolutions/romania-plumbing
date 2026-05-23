import React from "react";
import { motion } from "motion/react";
import { Waves, ArrowRight, CheckCircle, Clock, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function DrainCleaning() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-dark pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1621905252507-b354bcadcabc?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-orange font-black uppercase tracking-[0.4em] text-sm block mb-4"
          >
            24/7 Rapid Response
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 italic uppercase"
          >
            EMERGENCY <br /> <span className="text-brand-orange">DRAIN CLEARING.</span>
          </motion.h1>
          <Link to="/book" className="btn-primary inline-flex items-center gap-2 px-10 py-5 text-lg uppercase tracking-tight italic">
            Dispatch Pro Now <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-black italic uppercase tracking-tighter text-brand-dark leading-tight">Destroy the Clog <br /> <span className="text-brand-orange text-shadow-sm">Restore the Flow Instantly.</span></h2>
            <p className="text-gray-500 text-lg font-semibold leading-relaxed">
              Don't let a backed-up drain ruin your home. We use industrial-grade snake cables and high-pressure hydro-jetting to clear any obstruction, from hair clogs to kitchen grease and tree roots.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
               {[
                 { title: "Hydro-Jetting", icon: Waves },
                 { title: "Rooter Service", icon: ShieldCheck },
                 { title: "Fast Arrival", icon: Clock },
                 { title: "Total Clearing", icon: CheckCircle }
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
              src="https://images.unsplash.com/photo-1621905252507-b354bcadcabc?auto=format&fit=crop&q=80&w=1000" 
              alt="Drain Cleaning Service"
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
