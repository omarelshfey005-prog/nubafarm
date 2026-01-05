
import React, { useState, useEffect } from 'react';
import { Pallet } from '../types';
import { PRODUCTS, CATEGORIES, PACKAGE_TYPES, SIZES, CARTON_COLORS } from '../constants';
import StickerTemplate from './StickerTemplate';
import { ChevronRight, Printer, RotateCcw, Eye } from 'lucide-react';

interface ProductionModuleProps {
  pallets: Pallet[];
  setPallets: React.Dispatch<React.SetStateAction<Pallet[]>>;
  t: any;
  lang: string;
}

const ProductionModule: React.FC<ProductionModuleProps> = ({ pallets, setPallets, t, lang }) => {
  const [formData, setFormData] = useState({
    product: PRODUCTS[0],
    category: CATEGORIES[0],
    packageType: PACKAGE_TYPES[0].id,
    size: SIZES.default[0],
    palletType: 'Normal' as const,
    color: 'Normal',
    quantity: 80,
  });
  
  const [lastPallet, setLastPallet] = useState<Pallet | null>(null);
  const [showSticker, setShowSticker] = useState(false);

  // Automatic high-quality printing logic
  useEffect(() => {
    if (showSticker && lastPallet) {
      // Small timeout to ensure the sticker DOM is fully rendered before printing
      const timer = setTimeout(() => {
        window.print();
      }, 800); 
      return () => clearTimeout(timer);
    }
  }, [showSticker, lastPallet]);

  useEffect(() => {
    const pkg = PACKAGE_TYPES.find(p => p.id === formData.packageType);
    if (!pkg) return;

    let qty = 0;
    if (pkg.isBin) qty = 2;
    else {
      const isEuro = formData.palletType === 'Euro';
      if (formData.packageType.includes('tc15') || formData.packageType.includes('pl15')) qty = isEuro ? 64 : 80;
      else if (formData.packageType.includes('ot15')) qty = isEuro ? 54 : 70;
      else if (formData.packageType.includes('pl10')) qty = isEuro ? 96 : 120;
    }

    setFormData(prev => ({ 
      ...prev, 
      quantity: qty,
      color: pkg.hasColor ? (CARTON_COLORS.includes(prev.color) ? prev.color : CARTON_COLORS[0]) : "Normal"
    }));
  }, [formData.packageType, formData.palletType, formData.product]);

  const handleRegister = () => {
    const pkg = PACKAGE_TYPES.find(p => p.id === formData.packageType)!;
    const count = pallets.length + 1;
    const palletCode = `PL-${String(count).padStart(6, '0')}`;
    const dateStr = new Date().toISOString().split('T')[0];
    const dateForTracking = dateStr.replace(/-/g, '');
    
    const newPallet: Pallet = {
      ...formData,
      palletCode,
      trackingCode: `TRK-${dateForTracking}-${String(count).padStart(6, '0')}`,
      packageName: pkg.name,
      netWeight: formData.quantity * pkg.weight,
      status: 'In Stock',
      productionDate: dateStr
    };

    setPallets([newPallet, ...pallets]);
    setLastPallet(newPallet);
    setShowSticker(true);
  };

  if (showSticker && lastPallet) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] p-2 md:p-4 animate-fadeIn">
        <div className="no-print mb-6 flex flex-col items-center space-y-4">
           <div className="flex items-center space-x-2 rtl:space-x-reverse text-slate-400">
              <Eye size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest">Sticker Preview (Landscape)</span>
           </div>
           
           <div className="flex gap-3 md:gap-4">
            <button 
              onClick={() => setShowSticker(false)} 
              className="flex items-center space-x-2 rtl:space-x-reverse bg-slate-200 hover:bg-slate-300 px-5 md:px-6 py-3 rounded-xl md:rounded-2xl font-bold transition-all shadow-sm"
            >
              <RotateCcw size={18} />
              <span className="text-xs md:text-sm">{t.newEntry}</span>
            </button>
            <button 
              onClick={() => window.print()} 
              className="flex items-center space-x-2 rtl:space-x-reverse bg-slate-900 hover:bg-black text-white px-6 md:px-8 py-3 rounded-xl md:rounded-2xl font-bold shadow-xl transition-all"
            >
              <Printer size={18} />
              <span className="text-xs md:text-sm">{t.printSticker}</span>
            </button>
          </div>
        </div>
        
        {/* Responsive Sticker Preview Container */}
        <div className="sticker-preview-container no-print">
          <div className="sticker-scaler">
            <StickerTemplate data={lastPallet} />
          </div>
        </div>

        {/* This version is ONLY for printing - no scaling applied */}
        <div className="print-only">
           <StickerTemplate data={lastPallet} />
        </div>
        
        <p className="no-print mt-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest animate-pulse text-center">
          Printing Dialog Opening Automatically...<br/>
          (Developed by Omar Elshafey)
        </p>
      </div>
    );
  }

  const pkg = PACKAGE_TYPES.find(p => p.id === formData.packageType)!;
  const availableSizes = formData.product === 'Murcott' ? SIZES.murcott : SIZES.default;

  return (
    <div className="max-w-2xl mx-auto animate-slideUp px-2">
      <div className="bg-white p-5 md:p-8 rounded-2xl md:rounded-[2.5rem] shadow-xl md:shadow-2xl border border-slate-100">
        <div className="flex items-center justify-between mb-6 md:mb-8 border-b border-slate-50 pb-4 md:pb-6">
          <h2 className="text-xl md:text-2xl font-black text-slate-800">{t.productionEntry}</h2>
          <div className="text-right rtl:text-left">
            <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400">{t.nextCode}</p>
            <p className="text-xs md:text-sm font-mono font-bold text-orange-600">PL-{String(pallets.length + 1).padStart(6, '0')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <FormGroup label={t.product}>
            <select 
              value={formData.product} 
              onChange={e => setFormData({...formData, product: e.target.value})}
              className="w-full p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-4 ring-orange-100 outline-none font-bold text-sm md:text-base cursor-pointer"
            >
              {PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </FormGroup>

          <FormGroup label={t.category}>
            <select 
              value={formData.category} 
              onChange={e => setFormData({...formData, category: e.target.value})}
              className="w-full p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-4 ring-orange-100 outline-none font-bold text-sm md:text-base cursor-pointer"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </FormGroup>

          <FormGroup label={t.packageType}>
            <select 
              value={formData.packageType} 
              onChange={e => setFormData({...formData, packageType: e.target.value})}
              className="w-full p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-4 ring-orange-100 outline-none font-bold text-sm md:text-base cursor-pointer"
            >
              {PACKAGE_TYPES.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </FormGroup>

          <FormGroup label={t.size}>
            <select 
              value={formData.size} 
              onChange={e => setFormData({...formData, size: parseInt(e.target.value)})}
              className="w-full p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-4 ring-orange-100 outline-none font-bold text-sm md:text-base font-mono cursor-pointer"
            >
              {availableSizes.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </FormGroup>

          <FormGroup label={t.palletBasis}>
            <div className="flex space-x-2 rtl:space-x-reverse">
              {['Normal', 'Euro'].map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({...formData, palletType: type as any})}
                  className={`flex-1 p-3 md:p-4 rounded-xl md:rounded-2xl font-bold border transition-all text-xs md:text-sm ${
                    formData.palletType === type 
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md' 
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </FormGroup>

          {pkg.hasColor && (
            <FormGroup label={t.cartonColor}>
              <select 
                value={formData.color} 
                onChange={e => setFormData({...formData, color: e.target.value})}
                className="w-full p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-4 ring-orange-100 outline-none font-bold text-sm md:text-base cursor-pointer"
              >
                {CARTON_COLORS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </FormGroup>
          )}

          <div className="md:col-span-2 mt-4 p-5 md:p-6 bg-orange-50 rounded-2xl md:rounded-3xl flex flex-col md:flex-row justify-between items-center border border-orange-100">
            <div className="mb-4 md:mb-0 text-center md:text-left rtl:md:text-right w-full md:w-auto">
              <p className="text-[9px] md:text-[10px] font-black text-orange-400 uppercase tracking-widest">{t.configSummary}</p>
              <p className="text-lg md:text-2xl font-black text-slate-800">
                {formData.quantity} {t.boxes} <span className="text-orange-300 mx-2">|</span> {formData.quantity * pkg.weight} {t.weight.split(' ')[0]} KG
              </p>
            </div>
            <button 
              onClick={handleRegister} 
              className="w-full md:w-auto bg-orange-600 hover:bg-orange-700 text-white px-8 md:px-12 py-4 md:py-5 rounded-xl md:rounded-[2rem] font-black shadow-lg md:shadow-2xl shadow-orange-200 flex items-center justify-center space-x-2 rtl:space-x-reverse transition-all transform active:scale-95"
            >
              <span>{t.generatePallet}</span>
              <ChevronRight size={18} className="rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const FormGroup: React.FC<{label: string, children: React.ReactNode}> = ({label, children}) => (
  <div className="flex flex-col space-y-1.5 md:space-y-2">
    <label className="text-[9px] md:text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">{label}</label>
    {children}
  </div>
);

export default ProductionModule;
