import React, { useEffect } from "react";
import { motion } from "motion/react";
import { 
  Waves, 
  Droplets, 
  Flame, 
  Building2, 
  Zap, 
  ChevronRight, 
  ArrowRight,
  Wrench,
  CheckCircle,
  Siren,
  Filter
} from "lucide-react";
import { Link } from "react-router-dom";
import { useBusiness } from "../hooks/useBusiness";

export default function Services() {
  const { business, loading } = useBusiness();

  useEffect(() => {
    if (business) {
      document.title = `Services - ${business.name}`;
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
      {/* Header */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6">
           <motion.span 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="text-brand-orange font-black uppercase tracking-[0.4em] text-sm block mb-4"
           >
             Professional Solutions
           </motion.span>
           <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-8 italic text-brand-dark uppercase">
              MASTER PLUMBING <br /> FOR EVERY <span className="text-brand-orange text-shadow-xl">USE CASE.</span>
           </h1>
           <p className="text-xl text-gray-400 max-w-2xl mx-auto font-bold uppercase tracking-widest leading-relaxed">
             RESIDENTIAL &bull; EMERGENCY &bull; COMMERCIAL &bull; WATER QUALITY &bull; GAS LINES
           </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-12 border-t border-gray-100">
        <div className="container mx-auto px-6 lg:px-12 space-y-32 my-20">
           {categories.map((cat, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-20`}
             >
                <div className="w-full lg:w-1/2 relative">
                   <div className="rounded-[4rem] overflow-hidden shadow-2xl relative z-10 group">
                      <img 
                        src={cat.image} 
                        alt={cat.title} 
                        className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/0 transition-colors pointer-events-none"></div>
                   </div>
                   <div className="absolute -bottom-8 -right-8 bg-brand-orange p-10 rounded-[2rem] z-20 shadow-2xl text-white transform rotate-3">
                      <cat.icon size={48} />
                   </div>
                </div>

                <div className="w-full lg:w-1/2 space-y-8">
                   <div className="space-y-4">
                      <h2 className="text-5xl md:text-6xl font-black italic tracking-tighter uppercase text-brand-dark">{cat.title}</h2>
                      <p className="text-xl text-gray-500 font-semibold leading-relaxed">{cat.desc}</p>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4">
                      {cat.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 font-black text-brand-dark group cursor-pointer hover:text-brand-orange transition-colors">
                           <CheckCircle size={20} className="text-brand-orange" />
                           <span className="text-sm uppercase tracking-wider">{item}</span>
                        </div>
                      ))}
                   </div>

                   <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <Link to={cat.href} className="btn-primary flex items-center justify-center gap-2 px-8">
                         View Details <ChevronRight size={18} />
                      </Link>
                      <Link to="/book" className="btn-secondary flex items-center justify-center gap-2 px-8 !bg-brand-light !text-brand-dark overflow-hidden">
                         Schedule Service <ArrowRight size={18} />
                      </Link>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Secondary Categories List */}
      <section className="py-24 bg-brand-light">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-3 gap-8">
               {secondaryCats.map((cat, idx) => (
                 <div key={idx} className="bg-white rounded-[3rem] shadow-xl border border-gray-50 flex flex-col overflow-hidden group hover:shadow-2xl transition-all duration-500">
                    <div className="relative h-48 overflow-hidden">
                       <img 
                         src={cat.image} 
                         alt={cat.title} 
                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                         referrerPolicy="no-referrer"
                       />
                       <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/0 transition-colors pointer-events-none"></div>
                    </div>
                    <div className="p-10 flex flex-col items-center text-center">
                       <div className="w-16 h-16 bg-brand-light group-hover:bg-brand-orange rounded-2xl flex items-center justify-center text-brand-orange group-hover:text-white mb-6 -mt-20 relative z-10 transition-all shadow-xl">
                          <cat.icon size={32} />
                       </div>
                       <h3 className="text-2xl font-black mb-4 uppercase italic tracking-tighter text-brand-dark">{cat.title}</h3>
                       <p className="text-gray-500 font-semibold mb-8">{cat.desc}</p>
                       <Link to={cat.href} className="text-brand-orange font-black flex items-center gap-2 group-hover:gap-4 transition-all uppercase text-xs tracking-widest leading-none">
                          Learn More <ChevronRight size={20} />
                       </Link>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Emergency CTA */}
      <section className="bg-brand-orange py-20 text-white overflow-hidden relative">
         <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-8 uppercase">PLUMBING EMERGENCY? <br /> WE'RE ON THE WAY.</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
               <a href={`tel:${business.phoneRaw}`} className="text-4xl md:text-6xl font-black hover:scale-105 transition-transform tracking-tighter underline underline-offset-8">
                  {business.phone}
               </a>
               <Link to="/book" className="btn-secondary !bg-brand-dark !text-white !px-12 !py-6 text-xl shadow-2xl uppercase">
                  Dispatch a Technician
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
}

const categories = [
  {
    title: "RESIDENTIAL EXPERT",
    icon: Droplets,
    href: "/services/residential",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000",
    desc: "Keeping Atlanta homes flowing smoothly with professional plumbing care. From rapid repairs to complete system replacements.",
    items: ["Whole-Home Repiping", "Fixture Upgrade & Repair", "Gas Line Installation", "Water Pressure Solutions", "Hard Water Treatment", "Leak Detection"]
  },
  {
    title: "24/7 EMERGENCY",
    icon: Siren,
    href: "/services/emergency",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1000",
    desc: "Immediate response for plumbing disasters. Burst pipes, sewer backups, and urgent water heater failures handled masterfully.",
    items: ["Emergency Drain Clearing", "Burst Pipe Repair", "Sewer Backup Support", "Urgent Water Heaters", "Sump Pump Emergencies", "Flood Mitigation"]
  },
  {
    title: "COMMERCIAL ELITE",
    icon: Building2,
    href: "/services/commercial",
    image: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=1000",
    desc: "Heavy-duty plumbing infrastructure for commercial properties, restaurants, and medical facilities. Focused on compliance and durability.",
    items: ["Industrial Sump Pumps", "Commercial Grease Traps", "Backflow Certification", "Tenant Improvements", "High-Traffic Fixtures", "Gas System Audits"]
  }
];

const secondaryCats = [
  { 
    title: "Water Filtration", 
    desc: "Pure, safe, and healthy water from every single tap in your home.", 
    icon: Filter, 
    href: "/services/residential/filtration",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "Drain & Sewer", 
    desc: "High-pressure jetting and video inspection for deep clogs.", 
    icon: Waves, 
    href: "/services/emergency/drain-cleaning",
    image: "https://images.unsplash.com/photo-1621905252507-b354bcadcabc?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "Safety Inspections", 
    desc: "Comprehensive audits to prevent leaks before they start.", 
    icon: Wrench, 
    href: "/services/residential/inspections",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800"
  }
];