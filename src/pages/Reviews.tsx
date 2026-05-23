import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Star, ShieldCheck, User, Quote, ArrowRight, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { useBusiness } from "../hooks/useBusiness";

export default function Reviews() {
  const { business, loading } = useBusiness();

  useEffect(() => {
    if (business) {
      document.title = `Reviews - ${business.name}`;
    }
  }, [business]);

  if (loading || !business) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-orange mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }
    <div className="bg-white min-h-screen pt-32">
       <section className="py-24 bg-brand-light">
          <div className="container mx-auto px-6 text-center">
             <motion.span 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="text-brand-orange font-black uppercase tracking-[0.4em] text-sm block mb-4"
             >
               Customer Success
             </motion.span>
             <motion.h1 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-8 italic uppercase text-brand-dark"
             >
                THE {business.shortName.toUpperCase()} <br /> <span className="text-brand-orange text-shadow-xl">REPUTATION.</span>
             </motion.h1>
             <div className="flex flex-col md:flex-row items-center justify-center gap-12 mt-12">
                <div className="text-center">
                   <p className="text-6xl font-black text-brand-dark mb-2">4.9</p>
                   <div className="flex gap-1 text-brand-orange justify-center mb-2">
                      {[1, 2, 3, 4, 5].map(i => <Star key={i} size={24} fill="currentColor" />)}
                   </div>
                   <p className="text-xs font-black uppercase tracking-widest text-gray-400">12,500+ Google Reviews</p>
                </div>
                <div className="h-16 w-px bg-gray-200 hidden md:block"></div>
                <div className="text-center">
                   <p className="text-6xl font-black text-brand-dark mb-2">35k+</p>
                   <p className="text-xs font-black uppercase tracking-widest text-gray-400">Happy Homeowners</p>
                </div>
             </div>
          </div>
       </section>

       <section className="py-24">
          <div className="container mx-auto px-6 lg:px-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
             {testimonials.map((t, idx) => (
               <motion.div
                 key={idx}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 flex flex-col justify-between hover:shadow-orange-500/10 transition-all duration-500"
               >
                  <div>
                    <div className="flex gap-1 text-brand-orange mb-6">
                       {[1, 2, 3, 4, 5].map(i => <Star key={i} size={18} fill="currentColor" />)}
                    </div>
                    <Quote className="text-brand-orange/20 mb-4" size={48} />
                    <p className="text-xl font-bold italic text-brand-dark mb-8 leading-relaxed">"{t.content}"</p>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-brand-light rounded-full flex items-center justify-center text-brand-orange font-black">
                        {t.name[0]}
                     </div>
                     <div>
                        <h4 className="font-black text-brand-dark uppercase text-sm tracking-tight">{t.name}</h4>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">{t.service} &bull; {t.location}</p>
                     </div>
                  </div>
               </motion.div>
             ))}
          </div>
       </section>
    </div>
  );
}

const testimonials = [
  { name: "Jessica R.", content: "Bardi Plumbing saved us during a massive water backup. Our master plumber Steve was incredibly professional and had our home flowing again in under 2 hours.", service: "Emergency Drain Repair", location: "Buckhead" },
  { name: "Michael T.", content: "The upfront pricing is real. They told me the cost before they ever touched a wrench. Honest, fast, and local. Highly recommend for any fixture upgrades.", service: "Fixture Installation", location: "Marietta" },
  { name: "David L.", content: "The level of care is unmatched. We had a full whole-home repiping and the team left the workspace cleaner than they found it. Truly master-level care.", service: "Whole-Home Repiping", location: "Alpharetta" },
  { name: "Sarah K.", content: "As a Blue Club member, the priority dispatch is a lifesaver. Called at 8 AM for a leaking heater, the technician arrived by 10 AM. Hard to beat that speed.", service: "Water Heater Service", location: "Decatur" },
  { name: "Kevin M.", content: "Competitive financing and elite workmanship. We replaced our entire sewer line and the process was absolutely seamless from start to finish.", service: "Sewer Line Replacement", location: "Roswell" },
  { name: "Emily B.", content: "The best plumbing company in Atlanta. They fixed a slab leak that three other companies couldn't find. True masters of the trade.", service: "Leak Detection", location: "Smyrna" }
];
