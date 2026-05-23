import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Briefcase, Heart, Award, ShieldCheck, ArrowRight, Star, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useBusiness } from "../hooks/useBusiness";

export default function Careers() {
  const { business, loading } = useBusiness();

  useEffect(() => {
    if (business) {
      document.title = `Careers - ${business.name}`;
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
       <section className="py-24 bg-brand-dark text-white relative overflow-hidden">
          <div className="absolute inset-0 z-0">
             <img 
               src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2400" 
               alt="Team Culture" 
               className="w-full h-full object-cover opacity-20"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-brand-dark/40"></div>
          </div>
          <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
             <motion.span 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-brand-orange font-black uppercase tracking-[0.4em] text-sm block mb-4 italic"
             >
               Alătură-te Echipei de Elită
             </motion.span>
             <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-8 italic uppercase"
             >
                O CARIERĂ BAZATĂ <br /> PE <span className="text-brand-orange">EXCELENȚĂ.</span>
             </motion.h1>
             <motion.p 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-bold leading-relaxed"
             >
                Suntem în căutare de maeștri instalatori care se mândresc cu meșteșugul lor. Salariu extrem de competitiv, beneficii complete și o adevărată cultură de familie de susținere.
             </motion.p>
             <button className="btn-primary !px-12 !py-6 text-xl uppercase tracking-tighter">Vezi Pozițiile Deschise</button>
          </div>
       </section>

       <section className="py-24">
          <div className="container mx-auto px-6 lg:px-12">
             <div className="grid md:grid-cols-3 gap-8 mb-24">
                {[
                  { title: "Salariu de Top", desc: "Pachete de remunerare lider în industrie, cu bonusuri de performanță care premiază cu adevărat măiestria.", icon: Award },
                  { title: "Beneficii Complete", desc: "Asigurare medicală, stomatologică și de optometrie completă pentru tine și întreaga familie.", icon: Heart },
                  { title: `Academia ${business.name}`, desc: "Instruire tehnică continuă și sponsorizare completă pentru obținerea de certificări și autorizații.", icon: ShieldCheck }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-brand-light p-10 rounded-[3rem] text-center space-y-6 hover:bg-white hover:shadow-2xl transition-all duration-500"
                  >
                     <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-brand-orange shadow-md mx-auto">
                        <item.icon size={32} />
                     </div>
                     <h3 className="text-2xl font-black uppercase italic tracking-tighter text-brand-dark">{item.title}</h3>
                     <p className="text-gray-500 font-semibold leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
             </div>

             <h2 className="text-4xl font-black tracking-tighter mb-12 uppercase italic text-brand-dark">ROLURI DESCHISE.</h2>
             <div className="space-y-4">
                {[
                  { title: "Instalator Senior Service", level: "Senior", location: "Lahore", type: "Normă Întreagă" },
                  { title: "Maestru Instalator / Autorizat", level: "Expert", location: "Punjab/Lahore", type: "Normă Întreagă" },
                  { title: "Specialist Instalații Comerciale", level: "Mid-Level", location: "Zona Metropolitană", type: "Normă Întreagă" },
                  { title: "Coordonator Succes Clienți", level: "Debutant", location: "Hybrid / Remote", type: "Normă Întreagă" }
                ].map((job, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-lg hover:shadow-2xl hover:border-brand-orange/30 transition-all flex flex-col md:flex-row justify-between items-center gap-6 group cursor-pointer">
                     <div>
                        <h4 className="text-2xl font-black italic uppercase tracking-tighter mb-2 group-hover:text-brand-orange transition-colors text-brand-dark">{job.title}</h4>
                        <div className="flex gap-4 text-xs font-black uppercase tracking-widest text-gray-400">
                           <span>{job.level}</span>
                           <span>&bull;</span>
                           <span>{job.location}</span>
                           <span>&bull;</span>
                           <span>{job.type}</span>
                        </div>
                     </div>
                     <button className="flex items-center gap-2 font-black text-brand-dark group-hover:gap-4 transition-all uppercase tracking-widest text-sm italic">
                        Aplică Acum <ArrowRight size={20} className="text-brand-orange" />
                     </button>
                  </div>
                ))}
             </div>
          </div>
       </section>

        {/* Culture Section */}
        <section className="py-24 bg-brand-light overflow-hidden border-y border-gray-100">
           <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1">
                 <h2 className="text-5xl font-black tracking-tighter mb-8 italic uppercase text-brand-dark">MAI MULT DECÂT <br /> UN SALARIU.</h2>
                 <p className="text-gray-500 text-lg font-semibold leading-relaxed mb-8">
                   La {business.name}, credem că dacă avem grijă de echipa noastră la cel mai înalt standard, ei vor oferi servicii excelente localnicilor din {business.state}. De aceea investim în echipamente avansate de lucru, cursuri de formare profesională și o cultură plăcută de lucru care se simte ca o familie.
                 </p>
                 <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-[2rem] shadow-lg">
                       <p className="text-brand-orange text-3xl font-black mb-1 italic">94%</p>
                       <p className="text-xs font-bold uppercase tracking-widest text-gray-400 leading-none">Rată Retenție Angajați</p>
                    </div>
                    <div className="bg-white p-6 rounded-[2rem] shadow-lg">
                       <p className="text-brand-orange text-3xl font-black mb-1 italic">35+</p>
                       <p className="text-xs font-bold uppercase tracking-widest text-gray-400 leading-none">Ani de Excelență</p>
                    </div>
                 </div>
              </div>
              <div className="order-1 lg:order-2 relative">
                 <div className="rounded-[4rem] overflow-hidden shadow-2xl relative z-10 aspect-square">
                    <img 
                      src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000" 
                      alt="Facility" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                 </div>
                 <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-brand-orange rounded-[4rem] -z-10 translate-x-12 translate-y-12 opacity-10"></div>
              </div>
           </div>
        </section>
    </div>
  );
}
