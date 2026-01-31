
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, LandPlot, IndianRupee, Activity, ShieldCheck, MapPin } from 'lucide-react';
import { LandListing } from '../types';

const AdminPanel: React.FC<{ listings: LandListing[] }> = ({ listings }) => {
  const stats = [
    { label: 'Total Users', value: '1,248', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Listings', value: listings.length.toString(), icon: LandPlot, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Verified Lands', value: listings.filter(l => l.isVerified).length.toString(), icon: ShieldCheck, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Total Value', value: '₹12.4 Cr', icon: IndianRupee, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const chartData = [
    { name: 'Jan', listings: 12 },
    { name: 'Feb', listings: 18 },
    { name: 'Mar', listings: 25 },
    { name: 'Apr', listings: 32 },
    { name: 'May', listings: listings.length },
  ];

  const typeData = [
    { name: 'Agricultural', value: listings.filter(l => l.landType === 'Agricultural').length },
    { name: 'Commercial', value: listings.filter(l => l.landType === 'Commercial').length },
  ];

  const COLORS = ['#16a34a', '#2563eb'];

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Admin Dashboard</h2>
          <p className="text-gray-500 font-medium">Real-time platform oversight and analytics</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex items-center text-sm font-bold text-gray-600">
           <Activity size={16} className="mr-2 text-green-500 animate-pulse" /> Live System Status
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className={`${s.bg} p-4 rounded-2xl`}>
              <s.icon size={28} className={s.color} />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{s.label}</p>
              <p className="text-2xl font-black text-gray-900">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6 flex items-center">
            <Activity className="mr-2 text-green-600" size={20} /> Listing Growth (2024)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="listings" fill="#16a34a" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6 flex items-center">
            <MapPin className="mr-2 text-blue-600" size={20} /> Land Distribution
          </h3>
          <div className="h-64 flex flex-col items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie data={typeData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                   {typeData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip />
               </PieChart>
             </ResponsiveContainer>
             <div className="flex space-x-6 text-sm">
                {typeData.map((d, i) => (
                   <div key={i} className="flex items-center">
                      <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[i] }}></div>
                      <span className="font-bold text-gray-600">{d.name}: {d.value}</span>
                   </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
