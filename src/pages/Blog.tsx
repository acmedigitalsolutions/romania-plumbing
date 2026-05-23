import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Search, ChevronRight, Calendar, User, ArrowRight, Tag } from "lucide-react";
import { useBusiness } from "../hooks/useBusiness";

export default function Blog() {
  const { business, loading } = useBusiness();

  useEffect(() => {
    if (business) {
      document.title = `Blog - ${business.name}`;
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
      <section className="py-20">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-20">
               <span className="text-brand-orange font-black uppercase tracking-[0.4em] text-sm block mb-4">Experts Knowledge</span>
               <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter italic uppercase">
                  HOME COMFORT <br /> <span className="text-brand-orange">INSIGHTS.</span>
               </h1>
            </div>

            {/* Featured Post */}
            <div className="group relative rounded-[4rem] overflow-hidden aspect-[21/9] mb-20 bg-brand-dark shadow-2xl">
               <img 
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2000" 
                  alt="Featured Post" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent"></div>
               <div className="absolute bottom-12 left-12 right-12 text-white">
                  <div className="flex gap-4 mb-6">
                     <span className="bg-brand-orange text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">SFATURI INSTALAȚII</span>
                     <span className="flex items-center gap-1 text-xs font-bold text-gray-300"><Calendar size={14} /> 10 Mai, 2026</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black leading-[0.9] tracking-tighter mb-6 max-w-4xl italic group-hover:text-brand-orange transition-colors">
                     5 SEMNE CĂ BOILERUL TĂU ARE NEVOIE DE ÎNLOCUIRE ÎNAINTE SĂ ÎȚI INUNDE CASA.
                  </h2>
                  <p className="text-xl text-gray-300 max-w-2xl font-semibold mb-8">
                     Nu aștepta o dimineață înghețată de weekend pentru a afla că încălzitorul tău de apă cedează. Află semnele de avertizare pe care fiecare proprietar din {business.city} trebuie să le cunoască.
                  </p>
                  <button className="btn-primary flex items-center justify-center gap-2 w-fit">
                     Citește Articolul Complet <ArrowRight size={20} />
                  </button>
               </div>
            </div>

             {/* Post Grid */}
            <div className="grid md:grid-cols-3 gap-12">
               {[
                 { title: "Mituri despre Instalații Sanitare: Este Drano Sigur?", category: "Instalații Sanitare", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000", date: "8 Mai, 2026" },
                 { title: "Senzorii de Inundație Inteligenți: Cum Îți Salvează Casa?", category: "Senzori Apă", image: "https://images.unsplash.com/photo-1558002038-103792e07b94?auto=format&fit=crop&q=80&w=1000", date: "5 Mai, 2026" },
                 { title: "Cum Previi Înghețarea Conductelor în Timpul Iernii", category: "Pregătire Iarnă", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000", date: "2 Mai, 2026" },
                 { title: "Ghid Complet: Cum Identifici Scurgerile de Apă în Pereți", category: "Detectare Scurgeri", image: "https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=1000", date: "28 Apr, 2026" },
                 { title: "De Ce Scade Presiunea Apei la Duș și Cum o Corectezi", category: "Presiune Apă", image: "https://images.unsplash.com/photo-1593941707874-ef25b8b4a92b?auto=format&fit=crop&q=80&w=1000", date: "25 Apr, 2026" },
                 { title: "Comparație Între Boilerele Instant și Cele cu Rezervor", category: "Instalații Sanitare", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1000", date: "22 Apr, 2026" }
               ].map((post, idx) => (
                 <div key={idx} className="group cursor-pointer">
                    <div className="rounded-[3rem] overflow-hidden mb-6 aspect-video shadow-xl relative">
                       <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        referrerPolicy="no-referrer"
                       />
                       <div className="absolute top-6 left-6">
                          <span className="bg-white text-brand-dark px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                             {post.category}
                          </span>
                       </div>
                    </div>
                    <div className="space-y-4">
                       <p className="text-gray-400 font-bold text-xs uppercase tracking-[0.2em]">{post.date}</p>
                       <h3 className="text-2xl font-black tracking-tight italic uppercase group-hover:text-brand-orange transition-colors">
                          {post.title}
                       </h3>
                       <button className="flex items-center gap-2 font-black text-brand-dark group-hover:gap-4 transition-all">
                          Citește Mai Mult <ChevronRight size={18} className="text-brand-orange" />
                       </button>
                    </div>
                 </div>
               ))}
            </div>

            {/* Newsletter */}
            <div className="mt-32 p-12 md:p-20 bg-brand-light rounded-[4rem] relative overflow-hidden flex flex-col items-center text-center">
               <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-orange/10 blur-[100px]"></div>
               <Tag className="text-brand-orange mb-8" size={64} />
               <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 uppercase italic">ABONEAZĂ-TE LA <span className="text-brand-orange">SFATURILE {business.shortName.toUpperCase()}.</span></h2>
               <p className="text-xl text-gray-500 font-semibold mb-10 max-w-2xl">
                 Alătură-te celor peste 20.000 de proprietari din {business.city} care primesc memento-uri lunare pentru întreținere și reduceri exclusive.
               </p>
               <div className="w-full max-w-xl relative">
                  <input type="email" className="w-full bg-white border-0 rounded-2xl py-6 pl-8 pr-44 focus:ring-2 focus:ring-brand-orange shadow-xl font-bold" placeholder="Adresa ta de email" />
                  <button className="absolute right-3 top-3 bottom-3 px-8 bg-brand-orange text-white rounded-xl font-black uppercase tracking-[0.2em] text-xs hover:bg-orange-600 transition-colors">
                     Alătură-te Acum
                  </button>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
