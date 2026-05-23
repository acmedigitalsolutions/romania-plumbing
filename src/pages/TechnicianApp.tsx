import React from "react";
import { motion } from "motion/react";
import { 
  ClipboardList, 
  MapPin, 
  Camera, 
  FileText, 
  CheckCircle, 
  Phone, 
  User, 
  Clock, 
  ChevronRight,
  Navigation,
  DollarSign
} from "lucide-react";

export default function TechnicianApp() {
  const [activeJob, setActiveJob] = React.useState(true);

  return (
    <div className="min-h-screen bg-brand-light pb-20">
       {/* Mobile App Header */}
       <header className="bg-brand-dark text-white p-6 sticky top-0 z-50 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center font-black italic">B</div>
             <div>
                <h1 className="font-black tracking-tight text-lg leading-tight uppercase">TechConnect</h1>
                <p className="text-[10px] font-black uppercase tracking-widest text-green-500 flex items-center gap-1">
                   <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> Disponibil
                </p>
             </div>
          </div>
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
             <User size={20} />
          </div>
       </header>

       <main className="p-4 space-y-6">
          {activeJob ? (
            <div className="space-y-6">
               <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border-t-4 border-brand-orange">
                  <div className="flex justify-between items-start mb-4">
                     <span className="bg-brand-orange/10 text-brand-orange px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Lucrare Activă #8821</span>
                     <span className="text-gray-400 font-bold text-xs">Începută acum 12m</span>
                  </div>
                  <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-2">Revizie A/C de Vară</h2>
                  <div className="space-y-2 mb-6">
                     <p className="flex items-center gap-2 text-gray-500 font-bold text-sm">
                        <User size={16} className="text-brand-orange" /> Robert Fox
                     </p>
                     <p className="flex items-center gap-2 text-gray-500 font-bold text-sm">
                        <MapPin size={16} className="text-brand-orange" /> 123 Comfort Lane, Atlanta
                     </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <button className="flex items-center justify-center gap-2 py-4 bg-brand-dark text-white rounded-2xl font-black text-sm">
                        <Navigation size={18} /> Navighează
                     </button>
                     <button className="flex items-center justify-center gap-2 py-4 bg-brand-light text-brand-dark rounded-2xl font-black text-sm border border-gray-200">
                        <Phone size={18} /> Sună Clientul
                     </button>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-2 rounded-[2rem] shadow-lg flex flex-col items-center gap-3 border border-gray-100 overflow-hidden">
                     <img 
                       src="https://images.unsplash.com/photo-1581094288338-2314dddb7ec4?auto=format&fit=crop&q=80&w=400" 
                       alt="Job site"
                       className="w-full aspect-square object-cover rounded-[1.5rem]"
                       referrerPolicy="no-referrer"
                     />
                     <span className="font-black text-[10px] uppercase tracking-widest mb-2">Înainte de Reparație</span>
                  </div>
                  <button className="bg-white p-6 rounded-[2rem] shadow-lg flex flex-col items-center justify-center gap-3 border border-gray-100">
                     <Camera size={32} className="text-brand-orange" />
                     <span className="font-black text-xs uppercase tracking-widest text-center">Fă Poza de După</span>
                  </button>
                  <button className="bg-white p-6 rounded-[2rem] shadow-lg flex flex-col items-center gap-3 border border-gray-100">
                     <ClipboardList size={32} className="text-brand-orange" />
                     <span className="font-black text-xs uppercase tracking-widest">Listă de Verificare</span>
                  </button>
                  <button className="bg-white p-6 rounded-[2rem] shadow-lg flex flex-col items-center gap-3 border border-gray-100">
                     <FileText size={32} className="text-brand-orange" />
                     <span className="font-black text-xs uppercase tracking-widest">Factură</span>
                  </button>
               </div>

               <div className="bg-brand-dark p-8 rounded-[2.5rem] text-white">
                  <h3 className="font-black uppercase tracking-tighter italic mb-4">Note Client</h3>
                  <p className="text-gray-400 text-sm font-semibold italic">
                     "Unitatea este în mansardă. Atenție la scările înguste. Vă rugăm să sunați când sunteți la 10 minute distanță, deoarece câinele trebuie pus în altă cameră."
                  </p>
               </div>

               <button 
                 onClick={() => setActiveJob(false)}
                 className="w-full btn-primary !py-5 text-xl font-black shadow-2xl"
               >
                  Finalizează Lucrarea și Trimite Factura
               </button>
            </div>
          ) : (
            <div className="space-y-6">
                <div className="bg-green-500 p-8 rounded-[2.5rem] text-white text-center shadow-xl shadow-green-500/20">
                   <CheckCircle size={48} className="mx-auto mb-4" />
                   <h2 className="text-2xl font-black italic uppercase tracking-tighter">Ziua S-a Încheiat!</h2>
                   <p className="text-green-100 font-bold opacity-80 mt-2">Ai finalizat 6 lucrări astăzi. Bună treabă!</p>
                </div>
                
                <h3 className="text-xl font-black italic uppercase tracking-tighter px-2">Urmează Mâine</h3>
                <div className="space-y-4">
                   {[1, 2, 3].map(i => (
                     <div key={i} className="bg-white p-6 rounded-[2rem] shadow-lg border border-gray-100 flex justify-between items-center group">
                        <div className="flex gap-4 items-center">
                           <div className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center text-brand-orange font-black">
                              {i + 8}:00
                           </div>
                           <div>
                              <h4 className="font-black text-brand-dark italic uppercase">Inspecție Instalații Sanitare</h4>
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sandy Springs, GA</p>
                           </div>
                        </div>
                        <ChevronRight className="text-gray-300 group-hover:text-brand-orange transition-colors" />
                     </div>
                   ))}
                </div>
            </div>
          )}
       </main>
    </div>
  );
}
