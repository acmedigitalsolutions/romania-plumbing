import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Users, Award, ShieldCheck, Heart, History, Star, Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useBusiness } from "../hooks/useBusiness";

export default function About() {
  const { business, loading } = useBusiness();

  useEffect(() => {
    if (business) {
      document.title = `About ${business.name}`;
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
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-brand-light pt-40 pb-24 overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
           >
              <span className="text-brand-orange font-black uppercase tracking-[0.3em] text-sm block mb-4">Moștenirea Noastră</span>
              <h1 className="text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 italic text-brand-dark uppercase">
                CONSTRUIT DE FAMILIE, <br /> DE ÎNCREDERE ÎN <br /> <span className="text-brand-orange text-shadow-xl">COMUNITATE.</span>
              </h1>
              <p className="text-xl text-gray-500 max-w-xl leading-relaxed mb-10">
                Din {business.yearFounded}, {business.name} a fost principalul furnizor local din {business.city} pentru servicii oneste și asigurate de experți în sisteme de instalații sanitare rezidențiale și comerciale.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                 <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white shadow-xl rounded-2xl flex items-center justify-center text-brand-orange">
                       <History size={32} />
                    </div>
                    <div>
                       <p className="text-3xl font-black leading-none text-brand-dark">35+</p>
                       <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Ani în Serviciu</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white shadow-xl rounded-2xl flex items-center justify-center text-brand-orange">
                       <Users size={32} />
                    </div>
                    <div>
                       <p className="text-3xl font-black leading-none text-brand-dark">50k+</p>
                       <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Case Deservite</p>
                    </div>
                 </div>
              </div>
           </motion.div>
           
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1 }}
             className="relative"
           >
              <div className="rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
                 <img 
                   src="https://images.unsplash.com/photo-1540331547168-8b63109225b7?auto=format&fit=crop&q=80&w=1000" 
                   alt="Echipa Noastră" 
                   className="w-full aspect-[4/5] object-cover"
                   referrerPolicy="no-referrer"
                 />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-brand-dark p-10 rounded-[3rem] shadow-2xl text-white max-w-xs z-20">
                 <Star className="text-brand-orange mb-4" size={40} fill="currentColor" />
                 <p className="text-xl font-bold italic tracking-tight leading-tight uppercase">
                    "Nu doar că reparăm țevi; aducem liniște sufletească în cel mai important spațiu al familiei tale."
                 </p>
                 <p className="text-brand-orange font-black text-sm uppercase tracking-widest mt-4">— {business.founderName}, Fondator</p>
              </div>
           </motion.div>
        </div>
      </section>

      {/* Values */}
       <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
           <div className="text-center mb-20 text-brand-dark">
              <h2 className="text-5xl font-black tracking-tighter mb-4 italic uppercase">MISIUNEA ȘI VALORILE.</h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">Cultura noastră este clădită pe o fundație de onestitate deplină, manoperă de nivel de elită și un angajament neclintit față de clienții noștri din {business.state}.</p>
           </div>
           
           <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Onestitate Deplină", desc: "Fără presiuni de vânzare. Fără taxe ascunse de transport. Doar o diagnosticare complet transparentă și soluții optime pentru orice buget.", icon: ShieldCheck },
                { title: "Măiestrie de Elită", desc: "Instalatorii noștri nu fac doar lucrări simple; sunt maeștri autorizați care se mândresc cu perfecțiunea meșteșugului lor.", icon: Award },
                { title: "Suflet Comunitar", desc: `Trăim aici, lucrăm aici și susținem în fiecare an școlile locale și organizațiile de caritate din ${business.city}.`, icon: Heart }
              ].map((val, idx) => (
                <div key={idx} className="bg-brand-light p-10 rounded-[3rem] text-center space-y-6 hover:bg-white hover:shadow-2xl hover:ring-1 hover:ring-gray-100 transition-all duration-500">
                   <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-brand-orange shadow-lg mx-auto">
                      <val.icon size={32} />
                   </div>
                   <h3 className="text-3xl font-black tracking-tight italic uppercase text-brand-dark">{val.title}</h3>
                   <p className="text-gray-500 leading-relaxed font-semibold">{val.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-24 bg-brand-dark overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
           <div className="bg-brand-orange rounded-[4rem] p-12 md:p-20 flex flex-col lg:flex-row items-center gap-12 shadow-2xl shadow-orange-500/30">
              <div className="lg:w-2/3 space-y-6">
                 <h2 className="text-4xl md:text-7xl font-black text-white leading-tight tracking-tighter italic uppercase">
                    ALĂTURĂ-TE <br /> CELEI MAI BUNE ECHIPE.
                 </h2>
                 <p className="text-white/80 text-xl font-bold max-w-xl">
                    Suntem mereu în căutare de maeștri instalatori care prețuiesc excelența la fel de mult ca noi. Venituri premium, beneficii complete și o carieră pe viață.
                 </p>
                 <Link to="/careers" className="btn-secondary !bg-white !text-brand-dark w-fit flex items-center gap-2 text-lg px-10">
                    Vezi Cariere Descise <ArrowRight size={20} />
                 </Link>
              </div>
              <div className="lg:w-1/3 flex justify-center">
                 <div className="w-64 h-64 bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-full flex flex-col items-center justify-center text-white text-center p-8">
                    <span className="text-5xl font-black mb-2">5.0</span>
                    <div className="flex gap-1 text-brand-orange mb-4">
                       <Star key={1} size={20} fill="currentColor" />
                       <Star key={2} size={20} fill="currentColor" />
                       <Star key={3} size={20} fill="currentColor" />
                       <Star key={4} size={20} fill="currentColor" />
                       <Star key={5} size={20} fill="currentColor" />
                    </div>
                    <p className="text-xs font-black uppercase tracking-widest opacity-70 italic leading-none">Grad Fericire Angajați</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-24 text-brand-dark">
         <div className="container mx-auto px-6 lg:px-12 text-center text-brand-dark">
             <span className="text-brand-orange font-black uppercase tracking-[0.3em] text-sm block mb-12 italic font-mono">Recunoaștere în Industrie</span>
             <div className="flex flex-wrap justify-center gap-12 sm:gap-20 grayscale opacity-40">
                <div className="font-display font-black text-xl sm:text-2xl tracking-tighter uppercase italic text-brand-dark">Cea mai bună din {business.city}</div>
                <div className="font-display font-black text-xl sm:text-2xl tracking-tighter uppercase italic text-brand-dark">Top Angajator local</div>
                <div className="font-display font-black text-xl sm:text-2xl tracking-tighter uppercase italic text-brand-dark">Premiul Master Plumber</div>
                <div className="font-display font-black text-xl sm:text-2xl tracking-tighter uppercase italic text-brand-dark">Certificat de Calitate BBB</div>
             </div>
         </div>
      </section>
    </div>
  );
}
