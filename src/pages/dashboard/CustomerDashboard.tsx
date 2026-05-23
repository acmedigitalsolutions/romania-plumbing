import React from "react";
import { motion } from "motion/react";
import { 
  Calendar, 
  Settings, 
  CreditCard, 
  FileText, 
  User, 
  MapPin, 
  Clock, 
  ChevronRight, 
  CheckCircle,
  AlertCircle,
  LogOut,
  Bell
} from "lucide-react";
import { Link } from "react-router-dom";

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = React.useState("APPOINTMENTS");
  const appointments = [1, 2];

  return (
    <div className="min-h-screen bg-brand-light flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-72 bg-brand-dark flex-col justify-between p-8 text-white sticky top-0 h-screen">
        <div>
           <Link to="/" className="flex items-center gap-2 mb-12">
            <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-xl italic">B</span>
            </div>
            <span className="font-display font-black tracking-tighter text-lg uppercase">
              Bardi <span className="text-brand-orange">Portal</span>
            </span>
          </Link>
          
          <nav className="space-y-4">
             {navItems.map(item => (
               <button
                 key={item.id}
                 onClick={() => setActiveTab(item.id)}
                 className={`w-full flex items-center gap-3 px-6 py-4 rounded-xl font-bold transition-all ${
                   activeTab === item.id ? "bg-brand-orange text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                 }`}
               >
                 <item.icon size={20} />
                 {item.name}
               </button>
             ))}
          </nav>
        </div>

        <button className="flex items-center gap-3 px-6 py-4 rounded-xl font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all">
          <LogOut size={20} />
          Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 lg:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
           <div>
              <h1 className="text-4xl font-black tracking-tight mb-2">Welcome Back, John!</h1>
              <p className="text-gray-500 font-semibold uppercase tracking-widest text-xs">ID Client: #CUST-98210</p>
           </div>
           <div className="flex gap-4">
              <button className="w-12 h-12 bg-white rounded-xl shadow-lg border border-gray-100 flex items-center justify-center text-gray-500 hover:text-brand-orange transition-colors relative">
                 <Bell size={24} />
                 <span className="absolute top-2 right-2 w-3 h-3 bg-brand-orange border-2 border-white rounded-full"></span>
              </button>
              <div className="w-12 h-12 bg-brand-orange rounded-xl shadow-lg flex items-center justify-center text-white font-black text-xl">
                 JD
              </div>
           </div>
        </header>

        {/* Top Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <div className="bg-brand-orange p-8 rounded-[2rem] text-white shadow-xl shadow-orange-500/20 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-10 transform group-hover:scale-110 transition-transform">
                 <CheckCircle size={120} />
              </div>
              <p className="text-white/60 font-black uppercase tracking-widest text-xs mb-2">STATUS VIP</p>
              <h3 className="text-3xl font-black mb-4 tracking-tight uppercase italic">Membru Premium</h3>
              <p className="text-sm text-white/80 font-bold">Data Reînnoirii: Oct 12, 2026</p>
           </div>
           
           <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100">
              <p className="text-gray-400 font-black uppercase tracking-widest text-xs mb-2">Financing Balance</p>
              <div className="flex items-baseline gap-2 mb-4">
                 <h3 className="text-4xl font-black tracking-tight">$1,450.00</h3>
                 <span className="text-green-500 font-bold text-xs">0% APR</span>
              </div>
              <button className="text-brand-orange font-black text-sm flex items-center gap-1 hover:underline">
                 Efectuează Plata <ChevronRight size={16} />
              </button>
           </div>

           <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100 flex flex-col justify-between">
              <div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-xs mb-2">Tehnicianul este pe drum</p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-brand-light flex items-center justify-center">
                    <User className="text-brand-orange" />
                  </div>
                  <div>
                    <h4 className="font-black">Steve Miller</h4>
                    <p className="text-xs text-gray-400 font-bold">ETA: 45 Minute</p>
                  </div>
                </div>
              </div>
              <button className="btn-secondary !py-2 !px-4 text-xs">Urmărește Live</button>
           </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="grid lg:grid-cols-3 gap-12">
           <div className="lg:col-span-2 space-y-8">
              <div className="flex justify-between items-center">
                 <h2 className="text-2xl font-black tracking-tight">Programări Active</h2>
                 <Link to="/book" className="text-brand-orange font-black text-sm uppercase tracking-widest hover:underline">
                   Programare Nouă +
                 </Link>
              </div>
              
              <div className="space-y-4">
                 {appointments.map((i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ x: 10 }}
                      className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg flex flex-col md:flex-row justify-between items-center gap-6"
                    >
                       <div className="flex items-center gap-6">
                          <div className="w-16 h-16 bg-brand-light rounded-2xl flex flex-col items-center justify-center text-brand-dark">
                             <span className="text-xs font-black uppercase">MAI</span>
                             <span className="text-2xl font-black">12</span>
                          </div>
                          <div>
                             <h4 className="text-xl font-black mb-1 italic">A/C Summer Maintenance</h4>
                             <div className="flex flex-wrap gap-4 text-sm text-gray-400 font-semibold">
                                <span className="flex items-center gap-1"><Clock size={16} className="text-brand-orange" /> 8:00 AM - 12:00 PM</span>
                                <span className="flex items-center gap-1"><MapPin size={16} className="text-brand-orange" /> Home: 123 Comfort Ln</span>
                             </div>
                          </div>
                       </div>
                       <div className="flex gap-2">
                          <button className="px-4 py-2 bg-brand-light text-brand-dark font-bold rounded-xl text-sm hover:bg-gray-200 transition-colors">Reprogramează</button>
                          <button className="px-4 py-2 bg-brand-orange/10 text-brand-orange font-bold rounded-xl text-sm hover:bg-brand-orange hover:text-white transition-colors">Vezi Detalii</button>
                       </div>
                    </motion.div>
                 ))}
                 {appointments.length === 0 && (
                   <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
                      <Calendar className="mx-auto text-gray-200 mb-4" size={48} />
                      <p className="text-gray-400 font-bold uppercase tracking-widest">Nicio programare viitoare</p>
                   </div>
                 )}
              </div>

               <div className="flex justify-between items-center">
                 <h2 className="text-2xl font-black tracking-tight">Activitate Recentă</h2>
                 <button className="text-gray-400 font-bold text-sm uppercase tracking-widest hover:text-brand-orange transition-colors">
                   Vezi Toate Facturile
                 </button>
              </div>
              <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-xl">
                 <table className="w-full text-left">
                    <thead className="bg-brand-light border-b border-gray-100">
                       <tr>
                          <th className="p-6 text-xs font-black uppercase tracking-widest text-gray-400">Data</th>
                          <th className="p-6 text-xs font-black uppercase tracking-widest text-gray-400">Serviciu</th>
                          <th className="p-6 text-xs font-black uppercase tracking-widest text-gray-400">Sumă</th>
                          <th className="p-6 text-xs font-black uppercase tracking-widest text-gray-400">Status</th>
                          <th className="p-6"></th>
                       </tr>
                    </thead>
                    <tbody className="font-bold text-gray-600">
                       {[
                         { date: "Apr 20, 2026", service: "Leak Repair", amount: "$185.00", status: "Paid" },
                         { date: "Mar 15, 2026", service: "Panel Inspection", amount: "$99.00", status: "Paid" }
                       ].map((item, idx) => (
                         <tr key={idx} className="border-b border-gray-50 last:border-0 hover:bg-brand-light/50 transition-colors">
                            <td className="p-6 text-sm">{item.date}</td>
                            <td className="p-6 text-brand-dark">{item.service}</td>
                            <td className="p-6 text-brand-dark">{item.amount}</td>
                            <td className="p-6">
                               <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs uppercase font-black tracking-widest">
                                  {item.status}
                               </span>
                            </td>
                            <td className="p-6">
                               <button className="text-brand-orange hover:scale-110 transition-transform">
                                  <FileText size={18} />
                               </button>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>

           <div className="space-y-8">
              <h2 className="text-2xl font-black tracking-tight">Recomandat Pentru Tine</h2>
              <div className="bg-brand-dark p-8 rounded-[3rem] text-white relative overflow-hidden group border border-white/5">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/20 blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
                 <AlertCircle className="text-brand-orange mb-6" size={40} />
                 <h4 className="text-2xl font-black mb-2 tracking-tight italic">Curățare Sedimente Boiler</h4>
                 <p className="text-gray-400 text-sm mb-8 leading-relaxed">Scurgerea preventivă a sedimentelor din boilerul tău de apă trebuie efectuată în 14 zile pentru a preveni coroziunea.</p>
                 <button className="w-full btn-primary group-hover:scale-105 transition-transform font-black">Programează Curățarea Acum</button>
              </div>

               <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100">
                 <h4 className="text-xl font-black mb-6 tracking-tight">Recomandă unui Vecin</h4>
                 <p className="text-gray-500 text-sm mb-8 leading-relaxed">Oferă 50$, Primește 50$. Recomandă un prieten și vom credita ambele conturi după primul lor serviciu.</p>
                 <div className="bg-brand-light p-4 rounded-xl border border-gray-200 border-dashed flex items-center justify-between font-black text-brand-orange">
                    <span>BARDI-REF-912</span>
                    <button className="text-xs uppercase tracking-widest bg-white px-3 py-1 rounded-lg shadow-sm">Copiază</button>
                 </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}

const navItems = [
  { name: "Activitatea Mea", id: "APPOINTMENTS", icon: Calendar },
  { name: "Facturi", id: "INVOICES", icon: CreditCard },
  { name: "Proprietățile Mele", id: "PROPERTIES", icon: MapPin },
  { name: "Suport", id: "SUPPORT", icon: User },
  { name: "Setări", id: "SETTINGS", icon: Settings },
];
