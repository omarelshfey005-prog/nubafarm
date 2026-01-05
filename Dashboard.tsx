
import React from 'react';
import { Pallet } from '../types';
import { TrendingUp, Package, Truck, Calendar } from 'lucide-react';

interface DashboardProps {
  pallets: Pallet[];
  t: any;
}

const Dashboard: React.FC<DashboardProps> = ({ pallets, t }) => {
  const today = new Date().toISOString().split('T')[0];
  
  const stats = {
    total: pallets.length,
    inStock: pallets.filter(p => p.status === 'In Stock').length,
    shipped: pallets.filter(p => p.status === 'Shipped').length,
    productionToday: pallets.filter(p => p.productionDate === today).length
  };

  const cards = [
    { title: t.totalRegistered, value: stats.total, color: 'bg-indigo-600', icon: Package },
    { title: t.inInventory, value: stats.inStock, color: 'bg-emerald-600', icon: TrendingUp },
    { title: t.shippedTotal, value: stats.shipped, color: 'bg-blue-600', icon: Truck },
    { title: t.todayProduction, value: stats.productionToday, color: 'bg-orange-600', icon: Calendar },
  ];

  return (
    <div className="space-y-6 md:space-y-8 animate-fadeIn">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {cards.map((card, idx) => (
          <div key={idx} className={`${card.color} text-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-lg shadow-slate-200 flex flex-col md:flex-row md:items-center justify-between`}>
            <div>
              <p className="text-[8px] md:text-xs uppercase font-black opacity-70 mb-1">{card.title}</p>
              <p className="text-2xl md:text-4xl font-black">{card.value}</p>
            </div>
            <div className="bg-white/20 p-2 md:p-3 rounded-xl md:rounded-2xl mt-2 md:mt-0 self-start md:self-auto">
              <card.icon size={20} className="md:w-7 md:h-7" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <div className="bg-white p-5 md:p-8 rounded-2xl md:rounded-[2rem] border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold mb-4 md:mb-6">{t.recentActivity}</h3>
          <div className="space-y-3">
            {pallets.slice(0, 5).map((p, i) => (
              <div key={i} className="flex items-center justify-between p-3 md:p-4 bg-slate-50 rounded-xl md:rounded-2xl">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-white shadow-sm flex items-center justify-center font-bold text-[10px]">
                    {p.palletCode.split('-')[1].slice(-2)}
                  </div>
                  <div>
                    <p className="font-bold text-xs md:text-sm">{p.palletCode}</p>
                    <p className="text-[9px] uppercase text-slate-400 font-bold">{p.product} • {p.size}</p>
                  </div>
                </div>
                <div className="text-right rtl:text-left">
                  <span className={`text-[8px] md:text-[10px] px-2 py-1 rounded-full font-bold ${p.status === 'In Stock' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                    {p.status === 'In Stock' ? t.inStock : t.shipped}
                  </span>
                  <p className="text-[8px] md:text-[10px] text-slate-400 mt-1">{p.productionDate}</p>
                </div>
              </div>
            ))}
            {pallets.length === 0 && <p className="text-center text-slate-400 py-10 italic text-sm">No production records yet.</p>}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl md:rounded-[2rem] border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
            <div className="bg-orange-50 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-4">
                <Package className="text-orange-500" size={28} />
            </div>
            <h3 className="text-xl font-black text-slate-800 uppercase">{t.appName}</h3>
            <p className="text-slate-400 text-sm mt-2 max-w-xs">{t.tagline}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
