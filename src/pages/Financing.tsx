import React, { useEffect } from "react";
import { motion } from "motion/react";
import { 
  TrendingDown, 
  CheckCircle, 
  ArrowRight, 
  HelpCircle, 
  Clock, 
  ShieldCheck,
  CreditCard,
  DollarSign
} from "lucide-react";
import { Link } from "react-router-dom";
import { useBusiness } from "../hooks/useBusiness";

export default function Financing() {
  const { business, loading } = useBusiness();

  useEffect(() => {
    if (business) {
      document.title = `Financing - ${business.name}`;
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
      {/* Hero */}
      <section className="bg-brand-orange pt-40 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=2400" 
            alt="Finance" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-orange/60"></div>
        </div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
           <motion.span 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-white font-black uppercase tracking-[0.3em] text-sm block mb-4"
           >
             Comfort Now, Pay Later
           </motion.span>
           <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-black text-white leading-none tracking-tighter mb-8 italic uppercase"
           >
             SMART FINANCING <br /> FOR YOUR HOME.
           </motion.h1>
           <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/90 max-w-2xl mx-auto mb-10 font-bold"
           >
             Sudden plumbing failures shouldn't drain your bank account. Get instant approval for flexible payment plans tailored to your budget.
           </motion.p>
        </div>
      </section>

      {/* Trust & Process */}
      <section className="py-24 -mt-16 relative z-20">
         <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-3 gap-8">
            {[
              { title: "0% Interest Options", desc: "No interest if paid in full within 12-24 months on selected large plumbing projects.", icon: TrendingDown },
              { title: "Instant Approval", desc: "Apply in minutes and get an immediate decision without scanning stacks of paperwork.", icon: Clock },
              { title: "No Hidden Costs", desc: "Clear monthly payments with zero penalties for early payoff. Complete transparency.", icon: ShieldCheck }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-[3rem] shadow-2xl border border-gray-50 flex flex-col items-center text-center space-y-4"
              >
                 <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center text-brand-orange">
                    <item.icon size={32} />
                 </div>
                 <h3 className="text-2xl font-black italic tracking-tight uppercase text-brand-dark">{item.title}</h3>
                 <p className="text-gray-500 font-semibold leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
         </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
           <div>
              <h2 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter mb-10 italic uppercase text-brand-dark">HOW IT <br /> WORKS.</h2>
              <div className="space-y-10">
                 {[
                   { step: "01", title: "Apply Online", desc: "Click the secure link and enter basic information. It takes about 90 seconds to complete." },
                   { step: "02", title: "Pick Your Plan", desc: "View multiple terms and monthly payment options. Choose what fits your monthly comfort level." },
                   { step: "03", title: "Enjoy Restoration", desc: "Our team begins the repair or repiping. Your payments don't start until 30 days after job completion." }
                 ].map((s, i) => (
                   <div key={i} className="flex gap-8 group">
                      <span className="text-6xl font-black text-brand-orange group-hover:scale-110 transition-transform duration-300 leading-none">{s.step}</span>
                      <div>
                         <h4 className="text-2xl font-black mb-2 italic tracking-tight text-brand-dark uppercase">{s.title}</h4>
                         <p className="text-gray-500 text-lg leading-relaxed font-semibold">{s.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
           
           <div className="bg-brand-dark p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/20 blur-[120px]"></div>
              <DollarSign className="text-brand-orange mb-8 group-hover:scale-110 transition-transform" size={64} />
              <h3 className="text-4xl font-black text-white mb-6 uppercase italic tracking-tighter">Ready To Apply?</h3>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed font-semibold">
                Most clients are approved for up to $15,000 instantly. We work with top-tier lenders to provide the best rates in {business.city}.
              </p>
              <ul className="space-y-4 mb-10">
                {["Soft credit check with zero score impact", "98% Approval rating for homeowners", "Multiple term options (up to 120 months)"].map(f => (
                   <li key={f} className="flex items-center gap-3 text-white font-bold">
                      <CheckCircle className="text-brand-orange" size={20} /> {f}
                   </li>
                ))}
              </ul>
              <button className="w-full btn-primary !py-5 text-xl font-black shadow-[0_20px_50px_rgba(255,107,0,0.3)] uppercase">
                 Start Secure Application
              </button>
           </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-brand-light">
         <div className="container mx-auto px-6 lg:px-12">
            <h2 className="text-center text-4xl font-black tracking-tight mb-16 uppercase italic text-brand-dark text-shadow-sm">Financing <span className="text-brand-orange">FAQ</span></h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
               {[
                 { q: "Does applying hurt my credit score?", a: "No, our initial application uses a soft credit pull that has zero impact on your credit score." },
                 { q: "Can I use financing for emergency repairs?", a: "Absolutely. Financing can be applied to any service over $500, including emergency burst pipes or sewer repairs." },
                 { q: "Are there any early prepayment penalties?", a: "Never. All of our financing partners allow you to pay off your balance early with zero additional fees." },
                 { q: "How soon do I start making payments?", a: "Usually, your first payment isn't due until 30 days after the plumbing work is fully completed and signed off." }
               ].map((item, idx) => (
                 <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-200">
                    <h4 className="text-xl font-black mb-3 flex items-center gap-2 text-brand-dark">
                       <HelpCircle className="text-brand-orange" size={20} /> {item.q}
                    </h4>
                    <p className="text-gray-500 font-semibold leading-relaxed">{item.a}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
