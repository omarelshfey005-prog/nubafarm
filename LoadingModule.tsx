
import React, { useState } from 'react';
import { Pallet, Shipment } from '../types';
import { PORTS, SHIPPING_LINES } from '../constants';
import { Truck, Plus, Check, ChevronRight, X, Container } from 'lucide-react';

interface LoadingModuleProps {
  pallets: Pallet[];
  setPallets: React.Dispatch<React.SetStateAction<Pallet[]>>;
  shipments: Shipment[];
  setShipments: React.Dispatch<React.SetStateAction<Shipment[]>>;
  customers: string[];
  t: any;
}

const LoadingModule: React.FC<LoadingModuleProps> = ({ pallets, setPallets, shipments, setShipments, customers, t }) => {
  const [view, setView] = useState<'list' | 'create' | 'details'>('list');
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);

  const inStockPallets = pallets.filter(p => p.status === 'In Stock');

  if (view === 'list') {
    return (
      <div className="space-y-4 md:space-y-6 animate-fadeIn">
        <div className="flex justify-between items-center">
          <h2 className="text-xl md:text-2xl font-black text-slate-800">{t.shipmentMgmt}</h2>
          <button 
            onClick={() => setView('create')}
            className="bg-orange-600 hover:bg-orange-700 text-white px-4 md:px-6 py-2.5 md:py-3 rounded-xl md:rounded-2xl font-bold flex items-center space-x-2 rtl:space-x-reverse shadow-lg shadow-orange-100 text-sm md:text-base"
          >
            <Plus size={18} />
            <span>{t.newShipment}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {shipments.map(s => (
            <div 
              key={s.id} 
              onClick={() => { setSelectedShipment(s); setView('details'); }}
              className="bg-white p-5 md:p-6 rounded-2xl md:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className="bg-slate-900 text-white p-2.5 md:p-3 rounded-xl group-hover:bg-orange-600 transition-colors">
                  <Container size={20} className="md:w-6 md:h-6" />
                </div>
                <span className="text-[9px] md:text-[10px] font-black bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full uppercase">
                  {s.id.split('-')[1].slice(-4)}
                </span>
              </div>
              <div>
                <h3 className="text-base md:text-xl font-black text-slate-800 line-clamp-1">{s.customer}</h3>
                <p className="text-[10px] md:text-sm text-slate-400 font-bold uppercase tracking-wider mt-1">{s.destination}</p>
              </div>
              <div className="mt-6 flex justify-between items-center border-t border-slate-50 pt-3 md:pt-4">
                <div className="text-center flex-1">
                   <p className="text-xs font-black text-slate-800">{s.pallets.length}</p>
                   <p className="text-[8px] font-black text-slate-400 uppercase">{t.inventory.slice(0,4)}</p>
                </div>
                <div className="w-px h-5 bg-slate-100 mx-2"></div>
                <div className="text-center flex-1">
                   <p className="text-xs font-black text-slate-800 truncate px-1">{s.containerNo}</p>
                   <p className="text-[8px] font-black text-slate-400 uppercase">{t.container.slice(0,4)}</p>
                </div>
              </div>
            </div>
          ))}
          {shipments.length === 0 && (
            <div className="col-span-full py-16 bg-white rounded-2xl md:rounded-[2rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
               <Truck size={40} className="mb-2 opacity-20" />
               <p className="font-bold text-sm">No shipments yet.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (view === 'create') {
    return <CreateShipmentView 
              customers={customers} 
              inStockPallets={inStockPallets} 
              onCancel={() => setView('list')}
              t={t}
              onSubmit={(shipment) => {
                setShipments([shipment, ...shipments]);
                setPallets(pallets.map(p => shipment.pallets.includes(p.palletCode) ? {...p, status: 'Shipped'} : p));
                setView('list');
              }}
            />;
  }

  if (view === 'details' && selectedShipment) {
    const shipmentPallets = pallets.filter(p => selectedShipment.pallets.includes(p.palletCode));
    return (
      <div className="space-y-4 md:space-y-6 animate-slideUp">
        <button onClick={() => setView('list')} className="text-slate-400 hover:text-slate-800 font-black text-[10px] uppercase tracking-widest flex items-center space-x-2 rtl:space-x-reverse">
          <X size={14} />
          <span>Close</span>
        </button>

        <div className="bg-slate-900 text-white p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl md:text-4xl font-black mb-6 md:mb-8">{selectedShipment.customer}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              <DetailBox label={t.destination} value={selectedShipment.destination} />
              <DetailBox label={t.container} value={selectedShipment.containerNo} />
              <DetailBox label={t.inventory} value={selectedShipment.pallets.length.toString()} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl md:rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
          <table className="w-full text-left rtl:text-right text-xs md:text-sm">
            <thead className="bg-slate-50 text-[9px] font-black uppercase text-slate-400">
              <tr>
                <th className="p-4 md:p-6">{t.palletId}</th>
                <th className="p-4 md:p-6">{t.product}</th>
                <th className="p-4 md:p-6 text-right">{t.weight}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {shipmentPallets.map(p => (
                <tr key={p.palletCode}>
                  <td className="p-4 md:p-6 font-mono font-black text-slate-800">{p.palletCode}</td>
                  <td className="p-4 md:p-6 font-bold">{p.product}</td>
                  <td className="p-4 md:p-6 text-right font-mono font-bold text-blue-600">{p.netWeight} KG</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return null;
};

const DetailBox: React.FC<{label: string, value: string}> = ({label, value}) => (
  <div>
    <p className="text-[8px] md:text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">{label}</p>
    <p className="text-sm md:text-lg font-black truncate">{value}</p>
  </div>
);

interface CreateShipmentProps {
  customers: string[];
  inStockPallets: Pallet[];
  onCancel: () => void;
  onSubmit: (shipment: Shipment) => void;
  t: any;
}

const CreateShipmentView: React.FC<CreateShipmentProps> = ({ customers, inStockPallets, onCancel, onSubmit, t }) => {
  const [formData, setFormData] = useState({
    customer: customers[0] || "",
    destination: PORTS[0],
    containerNo: '',
    shippingLine: SHIPPING_LINES[0],
    pallets: [] as string[]
  });

  const [search, setSearch] = useState('');
  const filteredPallets = inStockPallets.filter(p => p.palletCode.includes(search.toUpperCase()));

  const togglePallet = (code: string) => {
    setFormData(prev => ({
      ...prev,
      pallets: prev.pallets.includes(code) 
        ? prev.pallets.filter(c => c !== code) 
        : [...prev.pallets, code]
    }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 md:space-y-6 animate-slideUp">
      <div className="bg-white p-5 md:p-8 rounded-2xl md:rounded-[2.5rem] shadow-2xl border border-slate-100">
        <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-6 border-b border-slate-50 pb-4">{t.newShipment}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
           <FormGroup label={t.customer}>
             <select 
               value={formData.customer}
               onChange={e => setFormData({...formData, customer: e.target.value})}
               className="w-full p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-4 ring-orange-100 outline-none font-bold text-sm"
             >
               {customers.map(c => <option key={c} value={c}>{c}</option>)}
             </select>
           </FormGroup>
           
           <FormGroup label={t.destination}>
             <select 
               value={formData.destination}
               onChange={e => setFormData({...formData, destination: e.target.value})}
               className="w-full p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-4 ring-orange-100 outline-none font-bold text-sm"
             >
               {PORTS.map(p => <option key={p} value={p}>{p}</option>)}
             </select>
           </FormGroup>

           <FormGroup label={t.container}>
             <input 
               type="text"
               value={formData.containerNo}
               placeholder="ABCU1234567"
               onChange={e => setFormData({...formData, containerNo: e.target.value})}
               className="w-full p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-4 ring-orange-100 outline-none font-bold text-sm"
             />
           </FormGroup>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-widest">{t.inventory} ({formData.pallets.length})</h4>
            <input 
              type="text" 
              placeholder="..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-lg text-[10px] font-bold outline-none w-24 md:w-auto"
            />
          </div>
          
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-48 overflow-y-auto p-3 bg-slate-50 rounded-2xl border border-slate-100">
            {filteredPallets.map(p => {
              const selected = formData.pallets.includes(p.palletCode);
              return (
                <button
                  key={p.palletCode}
                  onClick={() => togglePallet(p.palletCode)}
                  className={`p-2.5 rounded-xl text-[9px] font-black transition-all border flex flex-col items-center justify-center ${
                    selected 
                      ? 'bg-orange-600 border-orange-600 text-white shadow-md' 
                      : 'bg-white border-slate-200 text-slate-500 hover:border-orange-300'
                  }`}
                >
                  <span className="font-mono">{p.palletCode.split('-')[1]}</span>
                  <span className="text-[7px] opacity-60">S {p.size}</span>
                  {selected && <Check size={10} className="mt-0.5" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex space-x-3 rtl:space-x-reverse">
          <button 
            onClick={onCancel}
            className="flex-1 p-3.5 md:p-5 rounded-xl md:rounded-[2rem] font-black text-slate-400 border-2 border-slate-50 hover:bg-slate-50 transition-all uppercase tracking-widest text-xs"
          >
            Cancel
          </button>
          <button 
            disabled={!formData.containerNo || formData.pallets.length === 0}
            onClick={() => onSubmit({
              id: `SHP-${Date.now()}`,
              ...formData,
              date: new Date().toISOString().split('T')[0]
            })}
            className={`flex-1 p-3.5 md:p-5 rounded-xl md:rounded-[2rem] font-black text-white shadow-lg transition-all uppercase tracking-widest text-xs ${
              !formData.containerNo || formData.pallets.length === 0
                ? 'bg-slate-300 shadow-none cursor-not-allowed'
                : 'bg-slate-900 hover:bg-slate-800'
            }`}
          >
            {t.finalize}
          </button>
        </div>
      </div>
    </div>
  );
};

const FormGroup: React.FC<{label: string, children: React.ReactNode}> = ({label, children}) => (
  <div className="flex flex-col space-y-1.5">
    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1 rtl:mr-1">{label}</label>
    {children}
  </div>
);

export default LoadingModule;
