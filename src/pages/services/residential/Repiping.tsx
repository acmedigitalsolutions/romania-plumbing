import React from "react";
import { motion } from "motion/react";
import { Waves, ArrowRight, CheckCircle, Droplets, ShieldCheck, Hammer } from "lucide-react";
import { Link } from "react-router-dom";

export default function Repiping() {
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
            Whole-Home Restoration
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 italic uppercase"
          >
            WHOLE-HOME <br /> <span className="text-brand-orange">REPIPING EXPERTS.</span>
          </motion.h1>
          <Link to="/book" className="btn-primary inline-flex items-center gap-2 px-10 py-5 text-lg uppercase tracking-tight italic">
            Get Quote <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-black italic uppercase tracking-tighter text-brand-dark leading-tight">Replace Corroded Pipes <br /> <span className="text-brand-orange text-shadow-sm">With Modern, Durable PEX.</span></h2>
            <p className="text-gray-500 text-lg font-semibold leading-relaxed">
              Experience better water pressure, clearer water, and absolute protection against leaks with our master-led whole-home repiping service. We handle everything from the initial plan to the final drywall patch.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
               {[
                 { title: "Modern PEX/L Copper", icon: CheckCircle },
                 { title: "Minimal Intrusion", icon: Hammer },
                 { title: "Lifetime Warranty", icon: ShieldCheck },
                 { title: "Pressure Restore", icon: Droplets }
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
              alt="Repiping Service"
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
