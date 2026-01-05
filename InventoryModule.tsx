
import React, { useState } from 'react';
import { Pallet } from '../types';
import { Search, Filter } from 'lucide-react';

interface InventoryModuleProps {
  pallets: Pallet[];
  t: any;
}

const InventoryModule: React.FC<InventoryModuleProps> = ({ pallets, t }) => {
  const [filter, setFilter] = useState('');
  
  const inStock = pallets
    .filter(p => p.status === 'In Stock')
    .sort((a, b) => b.palletCode.localeCompare(a.palletCode));

  const filtered = inStock.filter(p => 
    p.palletCode.includes(filter.toUpperCase()) || 
    p.product.toLowerCase().includes(filter.toLowerCase()) ||
    p.size.toString().includes(filter)
  );

  return (
    <div className="space-y-4 md:space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-800">{t.inventory}</h2>
          <p className="text-xs md:text-sm text-slate-500 font-medium">({inStock.length}) {t.inStock}</p>
        </div>
        
        <div className="flex items-center space-x-2 rtl:space-x-reverse w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text"
              placeholder={t.searchInventory}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full pl-11 pr-4 rtl:pr-11 rtl:pl-4 py-2.5 md:py-3 bg-white border border-slate-200 rounded-xl md:rounded-2xl focus:ring-4 ring-orange-100 outline-none font-medium shadow-sm text-sm"
            />
          </div>
          <button className="bg-white p-2.5 md:p-3 border border-slate-200 rounded-xl md:rounded-2xl text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl md:rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right border-collapse text-xs md:text-sm">
            <thead>
              <tr className="bg-slate-900 text-white text-[9px] md:text-[10px] uppercase font-black tracking-widest">
                <th className="p-4 md:p-6">{t.palletId}</th>
                <th className="p-4 md:p-6 hidden sm:table-cell">{t.category}</th>
                <th className="p-4 md:p-6">{t.product}</th>
                <th className="p-4 md:p-6 text-center">{t.size}</th>
                <th className="p-4 md:p-6 text-right">{t.quantity}</th>
                <th className="p-4 md:p-6 text-right">{t.weight}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(p => (
                <tr key={p.palletCode} className="hover:bg-slate-50 transition-colors group">
                  <td className="p-4 md:p-6">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                       <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                       <span className="font-mono font-black text-slate-800 text-[10px] md:text-xs">{p.palletCode}</span>
                    </div>
                  </td>
                  <td className="p-4 md:p-6 hidden sm:table-cell">
                    <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[9px] font-black uppercase">
                      {p.category}
                    </span>
                  </td>
                  <td className="p-4 md:p-6">
                    <p className="font-bold text-slate-800 line-clamp-1">{p.product}</p>
                  </td>
                  <td className="p-4 md:p-6 text-center">
                    <span className="text-base md:text-xl font-black text-slate-800">{p.size}</span>
                  </td>
                  <td className="p-4 md:p-6 text-right font-black text-slate-800">
                    {p.quantity} <span className="text-[9px] text-slate-400 font-bold ml-0.5 uppercase">{t.units.slice(0,3)}</span>
                  </td>
                  <td className="p-4 md:p-6 text-right">
                    <span className="font-mono font-bold text-orange-600">{p.netWeight} <span className="text-[9px]">KG</span></span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filtered.length === 0 && (
          <div className="p-10 md:p-20 text-center flex flex-col items-center">
            <Search className="text-slate-200 mb-2" size={32} />
            <p className="text-slate-400 font-bold text-sm">{t.noPallets}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryModule;
