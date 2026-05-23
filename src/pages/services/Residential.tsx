import React from "react";
import { motion } from "motion/react";
import { Droplets, Waves, Flame, ArrowRight, CheckCircle, ShieldCheck, Wrench, ShowerHead } from "lucide-react";
import { Link } from "react-router-dom";

export default function Residential() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-dark pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-transparent"></div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
           <motion.span 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-brand-orange font-black uppercase tracking-[0.4em] text-sm block mb-4"
           >
             Residential Plumbing Experts
           </motion.span>
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 italic uppercase"
           >
             MASTER PLUMBING <br /> FOR YOUR <span className="text-brand-orange">ATLANTA HOME.</span>
           </motion.h1>
           <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/14045550123" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white flex items-center justify-center gap-2 px-10 py-5 text-lg rounded-full font-bold shadow-xl">
                 WhatsApp Dispatch <ArrowRight size={20} />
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
                title: "Sewer Repair", 
                icon: Waves, 
                desc: "Same-day sewer line diagnostics and repairs using trenchless or traditional methods. We fix roots, collapses, and persistent clogs." 
              },
              { 
                title: "Gas Line Service", 
                icon: Flame, 
                desc: "Safe installation and repair of natural gas lines for fireplaces, outdoor kitchens, and appliances. Certified for leak detection and safety audits." 
              },
              { 
                title: "Whole-Home Repiping", 
                icon: Droplets, 
                desc: "Replace aging, leaky pipes with modern, durable materials. We minimize disruption to your home while ensuring long-term reliability." 
              },
              { 
                title: "Fixture Upgrades", 
                icon: ShowerHead, 
                desc: "Expert installation of high-efficiency toilets, designer faucets, and custom showers. Upgrade your style and save on water bills." 
              },
              { 
                title: "Water Softening", 
                icon: Droplets, 
                desc: "Protect your appliances and skin from hard water. We install advanced filtration and softening systems tailored to your local water profile." 
              },
              { 
                title: "Annual Protection", 
                icon: ShieldCheck, 
                desc: "Preventive plumbing inspections to catch small leaks before they become floods. Our comprehensive check ensures your home stays dry." 
              }
            ].map((s, i) => (
              <div key={i} className="bg-brand-light p-10 rounded-[3rem] border border-gray-100 flex flex-col hover:shadow-2xl transition-all">
                 <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-orange shadow-md mb-6">
                    <s.icon size={28} />
                 </div>
                 <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4">{s.title}</h3>
                 <p className="text-gray-500 font-semibold leading-relaxed mb-6 flex-grow">{s.desc}</p>
                 <a href="https://wa.me/14045550123" target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-black flex items-center gap-2 hover:gap-4 transition-all uppercase text-xs tracking-widest">
                    WhatsApp Message <ArrowRight size={16} />
                 </a>
              </div>
            ))}
         </div>
      </section>

      <section className="py-24 bg-brand-light">
         <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
            <div className="rounded-[4rem] overflow-hidden shadow-2xl">
               <img 
                 src="https://plus.unsplash.com/premium_photo-1663045495725-89f23b57cfc5?w=500&auto=format&fit=crop&q=60" 
                 alt="Professional Plumber" 
                 className="w-full aspect-square object-cover"
                 referrerPolicy="no-referrer"
               />
            </div>
            <div className="space-y-10">
               <h2 className="text-5xl font-black italic tracking-tighter uppercase mb-6">SIGNS YOUR PLUMBING <br /> <span className="text-brand-orange">NEEDS ATTENTION.</span></h2>
               <div className="space-y-6">
                  {[
                    "Unexplained spikes in your water bill",
                    "Persistent gurgling sounds from drains",
                    "Reduced water pressure throughout the house",
                    "Damp spots on walls or flooring",
                    "Discolored water coming from taps"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 text-xl font-bold italic">
                       <CheckCircle size={24} className="text-brand-orange flex-shrink-0" />
                       <span>{item}</span>
                    </div>
                  ))}
               </div>
               <div className="pt-8">
                  <a href="tel:4045550123" className="btn-primary !px-12 !py-6 text-xl">
                     Get a Quote Over the Phone
                  </a>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

