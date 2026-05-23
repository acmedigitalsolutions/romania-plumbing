import React from "react";
import { motion } from "motion/react";
import { 
  Users, 
  Settings, 
  TrendingUp, 
  Calendar, 
  Map, 
  MessageSquare, 
  ShieldCheck, 
  LayoutDashboard,
  Search,
  Bell,
  MoreVertical,
  ArrowUpRight
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import { Link } from "react-router-dom";

const data = [
  { name: "Mon", revenue: 4200, bookings: 12 },
  { name: "Tue", revenue: 5800, bookings: 18 },
  { name: "Wed", revenue: 4900, bookings: 15 },
  { name: "Thu", revenue: 7200, bookings: 22 },
  { name: "Fri", revenue: 6100, bookings: 19 },
  { name: "Sat", revenue: 3500, bookings: 9 },
  { name: "Sun", revenue: 2100, bookings: 5 },
];

const serviceMix = [
  { name: "Emergency", value: 45, color: "#FF6B00" },
  { name: "Water Heaters", value: 30, color: "#333333" },
  { name: "Drain Cleaning", value: 25, color: "#999999" },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-brand-light flex">
      {/* Admin Sidebar */}
      <aside className="w-20 lg:w-72 bg-brand-dark flex flex-col items-center lg:items-start p-6 text-white sticky top-0 h-screen transition-all">
         <Link to="/" className="flex items-center gap-2 mb-12">
            <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-black text-2xl italic tracking-tighter">B</span>
            </div>
            <span className="hidden lg:block font-display font-black tracking-tighter text-xl uppercase">
              Bardi <span className="text-brand-orange">Admin</span>
            </span>
          </Link>

          <nav className="space-y-2 w-full">
             {adminNav.map(item => (
               <button
                 key={item.name}
                 className={`w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-4 rounded-2xl font-bold transition-all ${
                   item.active ? "bg-brand-orange text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                 }`}
               >
                 <item.icon size={24} className="flex-shrink-0" />
                 <span className="hidden lg:block">{item.name}</span>
               </button>
             ))}
          </nav>

          <div className="mt-auto w-full pt-8 border-t border-white/5 space-y-4">
             <div className="hidden lg:block bg-white/5 p-4 rounded-2xl border border-white/10">
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-orange mb-2">System Health</p>
                <div className="flex justify-between items-center text-xs mb-1">
                   <span>Server Load</span>
                   <span className="text-green-500 font-bold">Stable</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full bg-green-500 w-[15%]"></div>
                </div>
             </div>
             <button className="w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-4 rounded-2xl font-bold text-gray-400 hover:text-white transition-all">
               <Settings size={24} />
               <span className="hidden lg:block">Settings</span>
             </button>
          </div>
      </aside>

      {/* Main Admin Content */}
      <main className="flex-grow flex flex-col p-6 lg:p-10 overflow-x-hidden">
         <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div className="relative group w-full max-w-md">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={20} />
               <input 
                 type="text" 
                 placeholder="Search customers, tech IDs, or invoices..." 
                 className="w-full bg-white border-0 shadow-sm rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-brand-orange transition-all"
               />
            </div>
            <div className="flex items-center gap-6 w-full md:w-auto justify-end">
               <div className="hidden sm:flex flex-col text-right">
                  <span className="font-black text-brand-dark leading-none">Admin Station #04</span>
                  <span className="text-[10px] font-black text-brand-orange uppercase tracking-widest mt-1">Live Updates Active</span>
               </div>
               <button className="relative w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-400 hover:text-brand-orange transition-colors">
                  <Bell size={24} />
                  <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-brand-orange border-2 border-white rounded-full"></span>
               </button>
               <div className="h-12 w-px bg-gray-200"></div>
               <div className="flex items-center gap-3">
                  <div className="text-right">
                     <p className="font-black text-brand-dark leading-none">Sarah Chen</p>
                     <p className="text-[10px] font-bold text-gray-400">Operations Director</p>
                  </div>
                  <div className="w-12 h-12 bg-brand-dark rounded-2xl flex items-center justify-center text-white font-black text-xl border-2 border-brand-orange">
                     SC
                  </div>
               </div>
            </div>
         </header>

         {/* Stats Grid */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { label: "Today's Revenue", val: "$34,250", change: "+12.5%", icon: TrendingUp, color: "text-green-500" },
              { label: "Active Jobs", val: "48", change: "+14", icon: Map, color: "text-brand-orange" },
              { label: "Pending Leads", val: "124", change: "-5%", icon: Users, color: "text-brand-orange" },
              { label: "CSAT Score", val: "4.9/5", change: "+0.1", icon: ShieldCheck, color: "text-brand-orange" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white p-6 rounded-[2rem] shadow-xl border border-gray-50 flex flex-col justify-between"
              >
                 <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 bg-brand-light rounded-xl flex items-center justify-center text-brand-orange">
                       <stat.icon size={22} />
                    </div>
                    <span className={`text-xs font-black px-2 py-1 bg-brand-light rounded-lg ${stat.color}`}>{stat.change}</span>
                 </div>
                 <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
                    <h3 className="text-3xl font-black tracking-tighter">{stat.val}</h3>
                 </div>
              </motion.div>
            ))}
         </div>

         {/* Charts Row */}
         <div className="grid lg:grid-cols-3 gap-8 mb-10">
            <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] shadow-xl border border-gray-50">
               <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-black tracking-tight uppercase italic">Revenue Analytics</h2>
                  <div className="flex gap-2">
                     <button className="px-4 py-1 bg-brand-orange font-bold text-xs text-white rounded-lg">Weekly</button>
                     <button className="px-4 py-1 bg-brand-light font-bold text-xs text-gray-400 rounded-lg">Monthly</button>
                  </div>
               </div>
               <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={data}>
                        <defs>
                           <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#FF6B00" stopOpacity={0}/>
                           </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#9CA3AF' }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#9CA3AF' }} dx={-10} />
                        <Tooltip 
                           contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                           itemStyle={{ fontWeight: 'bold' }}
                        />
                        <Area type="monotone" dataKey="revenue" stroke="#FF6B00" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                     </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>

            <div className="bg-brand-dark text-white p-8 rounded-[3rem] shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange opacity-20 blur-[80px]"></div>
               <h2 className="text-2xl font-black tracking-tight mb-8">Service Category Mix</h2>
               <div className="space-y-8 relative z-10">
                  {serviceMix.map((s) => (
                    <div key={s.name} className="space-y-2">
                       <div className="flex justify-between items-end">
                          <span className="font-bold text-sm text-gray-300 uppercase tracking-widest">{s.name}</span>
                          <span className="font-black text-xl">{s.value}%</span>
                       </div>
                       <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.value}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-full bg-brand-orange"
                          ></motion.div>
                       </div>
                    </div>
                  ))}
               </div>
               <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-[2rem]">
                  <p className="text-brand-orange font-black text-xs uppercase tracking-[0.2em] mb-2">Trend Insight</p>
                  <p className="text-sm text-gray-400 leading-relaxed font-semibold">
                    Emergency pipe repair demands are up 12% this week due to municipal water line pressures.
                  </p>
               </div>
            </div>
         </div>

         {/* Dispatch & Jobs Table */}
         <div className="bg-white rounded-[3rem] shadow-xl border border-gray-50 overflow-hidden">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
               <h2 className="text-2xl font-black tracking-tight uppercase italic">Active Dispatch Queue</h2>
               <button className="btn-primary !py-2 !px-6 text-sm">Add New Job +</button>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-brand-light">
                     <tr>
                        <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-gray-400">Customer</th>
                        <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-gray-400">Service</th>
                        <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-gray-400">Technician</th>
                        <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-gray-400">Status</th>
                        <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-gray-400">Priority</th>
                        <th className="px-8 py-5"></th>
                     </tr>
                  </thead>
                  <tbody className="font-bold text-gray-600">
                     {[
                       { name: "Robert Fox", service: "Full AC Replacement", tech: "Mike Jones", status: "In-Progress", priority: "High" },
                       { name: "Jenny Wilson", service: "Drain Cleaning", tech: "Pending", status: "Queued", priority: "Medium" },
                       { name: "Cameron Williamson", service: "Panel Upgrade", tech: "Dave Smith", status: "En-Route", priority: "High" },
                       { name: "Kristin Watson", service: "Leak Detection", tech: "Sarah Miller", status: "Queued", priority: "Low" }
                     ].map((job, idx) => (
                       <tr key={idx} className="border-b border-gray-50 last:border-0 hover:bg-brand-light/40 transition-colors">
                          <td className="px-8 py-6">
                             <div className="font-black text-brand-dark">{job.name}</div>
                             <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">ID: #ORD-99021</div>
                          </td>
                          <td className="px-8 py-6 text-brand-dark text-sm">{job.service}</td>
                          <td className="px-8 py-6">
                             <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-brand-light flex items-center justify-center text-brand-orange">
                                   <Users size={16} />
                                </div>
                                <span className={job.tech === 'Pending' ? 'text-brand-orange italic' : 'text-brand-dark'}>{job.tech}</span>
                             </div>
                          </td>
                          <td className="px-8 py-6">
                             <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                               job.status === 'In-Progress' ? 'bg-blue-100 text-blue-600' : 
                               job.status === 'En-Route' ? 'bg-green-100 text-green-600' : 'bg-brand-light text-gray-400'
                             }`}>
                                {job.status}
                             </span>
                          </td>
                          <td className="px-8 py-6">
                             <div className={`flex items-center gap-1 text-xs font-black ${
                               job.priority === 'High' ? 'text-red-500' : 'text-gray-400'
                             }`}>
                                {job.priority === 'High' && <TrendingUp size={14} />}
                                {job.priority}
                             </div>
                          </td>
                          <td className="px-8 py-6">
                             <button className="p-2 hover:bg-brand-light rounded-xl transition-colors">
                                <MoreVertical size={20} className="text-gray-400" />
                             </button>
                          </td>
                       </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </main>
    </div>
  );
}

const adminNav = [
  { name: 'Overview', icon: LayoutDashboard, active: true },
  { name: 'Dispatch Board', icon: Map, active: false },
  { name: 'CRM & Leads', icon: Users, active: false },
  { name: 'Schedule', icon: Calendar, active: false },
  { name: 'Messages', icon: MessageSquare, active: false },
  { name: 'Performance', icon: TrendingUp, active: false },
  { name: 'Loyalty Hub', icon: ShieldCheck, active: false },
];
