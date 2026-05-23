import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Check, ShieldCheck, Zap, Droplets, Waves, Sparkles, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useBusiness } from "../hooks/useBusiness";

export default function Membership() {
  const { business, loading } = useBusiness();

  useEffect(() => {
    if (business) {
      document.title = `Membership - ${business.name}`;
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
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-brand-dark pt-40 pb-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2400" 
            alt="Comfortable Home" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-dark/40"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-brand-light">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-orange font-black uppercase tracking-[0.3em] text-sm block mb-4"
          >
            The Bardi Blue Club
          </motion.span>
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-5xl md:text-8xl font-black text-white leading-none tracking-tighter mb-8 uppercase italic"
          >
            TOTAL PEACE <br /> <span className="text-brand-orange">FOR YOUR HOME.</span>
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-medium"
          >
            Join the elite club of {business.city} homeowners who never worry about their plumbing, water quality, or gas lines again.
          </motion.p>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-24 -mt-20 relative z-20">
        <div className="container mx-auto px-6 lg:px-12 items-start justify-center flex flex-col xl:flex-row gap-8">
           {plans.map((plan, idx) => (
             <motion.div
               key={idx}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1 }}
               className={`w-full max-w-md p-8 rounded-[3rem] shadow-2xl flex flex-col justify-between h-full ${
                 plan.featured ? "bg-brand-orange text-white ring-8 ring-brand-orange/20" : "bg-white border border-gray-100"
               }`}
             >
                <div>
                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-inner ${
                     plan.featured ? "bg-white text-brand-orange" : "bg-brand-light text-brand-orange"
                   }`}>
                     <plan.icon size={28} />
                   </div>
                   <h3 className="text-3xl font-black mb-2 tracking-tight uppercase italic">{plan.name}</h3>
                   <div className="flex items-baseline gap-1 mb-8">
                     <span className="text-4xl font-black">${plan.price}</span>
                     <span className={`text-sm font-bold opacity-70 ${plan.featured ? "text-white" : "text-gray-500"}`}>/ month</span>
                   </div>
                   
                   <div className={`h-px w-full mb-8 ${plan.featured ? "bg-white/20" : "bg-gray-100"}`} />
                   
                   <ul className="space-y-4 mb-10">
                     {plan.features.map((feat, i) => (
                       <li key={i} className="flex items-start gap-3">
                         <Check size={20} className={plan.featured ? "text-white" : "text-brand-orange"} />
                         <span className={`font-semibold ${plan.featured ? "text-white/90" : "text-gray-600"}`}>{feat}</span>
                       </li>
                     ))}
                   </ul>
                </div>

                <Link 
                  to="/book" 
                  className={`w-full py-5 rounded-2xl font-black text-center transition-all shadow-lg ${
                    plan.featured ? "bg-white text-brand-orange hover:bg-brand-light" : "bg-brand-dark text-white hover:bg-brand-gray"
                  }`}
                >
                  Join {plan.name}
                </Link>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 bg-brand-light">
        <div className="container mx-auto px-6 lg:px-12">
           <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase italic text-brand-dark">COMPARE THE BENEFITS</h2>
              <p className="text-gray-500 text-lg">Every tier provides elite value, but Platinum is where the magic happens for active homes.</p>
           </div>
           
           <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-[2rem] shadow-xl overflow-hidden border-separate border-spacing-0">
                 <thead>
                    <tr className="bg-brand-dark text-white text-left">
                       <th className="p-8 text-xl font-bold uppercase italic tracking-tighter">Member Perk</th>
                       <th className="p-8 text-center text-xl font-bold uppercase italic tracking-tighter">Standard</th>
                       <th className="p-8 text-center text-xl font-bold text-brand-orange uppercase italic tracking-tighter">Premium</th>
                       <th className="p-8 text-center text-xl font-bold uppercase italic tracking-tighter">Platinum</th>
                    </tr>
                 </thead>
                 <tbody className="font-semibold text-gray-600">
                    {benefits.map((benefit, idx) => (
                      <tr key={idx} className="border-b border-gray-100 last:border-0 hover:bg-brand-light transition-colors group">
                        <td className="p-8 group-hover:text-brand-dark transition-colors">{benefit.name}</td>
                        <td className="p-8 text-center">{benefit.s ? <Check className="mx-auto text-green-500" /> : <span className="opacity-20">-</span>}</td>
                        <td className="p-8 text-center bg-brand-orange/5">{benefit.pr ? <Check className="mx-auto text-brand-orange" /> : <span className="opacity-20">-</span>}</td>
                        <td className="p-8 text-center">{benefit.pl ? <Check className="mx-auto text-green-500" /> : <span className="opacity-20">-</span>}</td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      </section>

      {/* Why Membership Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
           <div className="relative">
              <div className="rounded-[4rem] overflow-hidden shadow-2xl">
                 <img 
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
                  alt="Technician Service" 
                  className="w-full h-full object-cover aspect-[4/5]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -right-10 bg-brand-orange p-10 rounded-[3rem] shadow-2xl text-white">
                 <Star size={48} className="mb-4" fill="currentColor" />
                 <p className="text-2xl font-black leading-tight italic uppercase">98% Loyalty Rate</p>
              </div>
           </div>
           
           <div className="space-y-12">
              <div>
                <h2 className="text-5xl md:text-7xl font-black leading-none tracking-tighter mb-8 italic text-brand-dark uppercase">THE ROI OF <br /> PLATINUM STATUS.</h2>
                <div className="space-y-6">
                  <div className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-brand-light flex-shrink-0 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all shadow-md">
                       <Zap size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-black mb-2 uppercase italic text-brand-dark">Priority Dispatch</h4>
                      <p className="text-gray-500 leading-relaxed font-semibold">During Atlanta's peak seasons, members jump to the top of our service list. No waiting weeks for a master plumber when you need one most.</p>
                    </div>
                  </div>
                  <div className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-brand-light flex-shrink-0 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all shadow-md">
                       <ShieldCheck size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-black mb-2 uppercase italic text-brand-dark">Lifetime Warranty</h4>
                      <p className="text-gray-500 leading-relaxed font-semibold">Parts installed for members carry a lifetime warranty as long as your membership is active. We stand by our work, forever.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <Link to="/contact" className="p-8 bg-brand-dark rounded-[2rem] text-white flex items-center justify-between group cursor-pointer hover:bg-brand-gray transition-colors border border-white/10 shadow-2xl">
                 <div>
                    <p className="text-brand-orange font-bold text-sm uppercase tracking-widest mb-1">Have Questions?</p>
                    <p className="text-2xl font-black italic tracking-tighter uppercase">Talk to a Membership Specialist</p>
                 </div>
                 <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-dark group-hover:bg-brand-orange group-hover:text-white transition-all shadow-xl">
                    <ArrowRight size={24} />
                 </div>
              </Link>
           </div>
        </div>
      </section>
    </div>
  );
}

const plans = [
  {
    name: "Classic Choice",
    price: "19.95",
    icon: Droplets,
    featured: false,
    features: [
      "Annual Plumbing Safety Audit",
      "Annual Main Drain Inspection",
      "Gas Line Leak Detection Scan",
      "10% Discount on All Repairs",
      "Standard Priority Service"
    ]
  },
  {
    name: "Premium Shield",
    price: "29.95",
    icon: Sparkles,
    featured: true,
    features: [
      "Biannual System Checkups",
      "Annual Water Heater Flush",
      "Annual HD Video Sewer Scan",
      "15% Discount on All Repairs",
      "VIP Priority Dispatch",
      "Zero Emergency Response Fees"
    ]
  },
  {
    name: "Platinum Elite",
    price: "49.95",
    icon: Star,
    featured: false,
    features: [
      "Everything in Premium Tier",
      "Unlimited Faucet Aerator Cleaning",
      "Whole-Home Acoustic Leak Test",
      "25% Discount on All Repairs",
      "Guaranteed 4-Hour Response",
      "Dedicated Account Concierge"
    ]
  }
];

const benefits = [
  { name: "Annual Plumbing Safety Audit", s: true, pr: true, pl: true },
  { name: "24/7 Priority Emergency Access", s: false, pr: true, pl: true },
  { name: "Repair Discount Level", s: true, pr: true, pl: true },
  { name: "Annual Water Heater Maintenance", s: false, pr: true, pl: true },
  { name: "Gas Line Safety Inspection", s: true, pr: true, pl: true },
  { name: "Waived Emergency Fees", s: false, pr: true, pl: true },
  { name: "Main Line Video Inspection", s: false, pr: false, pl: true },
  { name: "Guaranteed 4-Hour Response", s: false, pr: false, pl: true },
  { name: "Lifetime Workmanship Warranty", s: true, pr: true, pl: true }
];
