
import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Package, ClipboardList, Truck, Settings, Leaf, Languages } from 'lucide-react';
import { Pallet, Shipment, TabType } from './types';
import { translations, Language } from './translations';
import Dashboard from './components/Dashboard';
import ProductionModule from './components/ProductionModule';
import InventoryModule from './components/InventoryModule';
import LoadingModule from './components/LoadingModule';
import SettingsModule from './components/SettingsModule';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [lang, setLang] = useState<Language>('en');
  const [pallets, setPallets] = useState<Pallet[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [customers, setCustomers] = useState<string[]>(["Global Fruits Ltd", "Fresh Market Europe", "Gulf Traders"]);

  const t = translations[lang];

  useEffect(() => {
    const savedPallets = localStorage.getItem('nubafarm_pallets');
    const savedShipments = localStorage.getItem('nubafarm_shipments');
    const savedCustomers = localStorage.getItem('nubafarm_customers');
    const savedLang = localStorage.getItem('nubafarm_lang') as Language;
    
    if (savedPallets) setPallets(JSON.parse(savedPallets));
    if (savedShipments) setShipments(JSON.parse(savedShipments));
    if (savedCustomers) setCustomers(JSON.parse(savedCustomers));
    if (savedLang) setLang(savedLang);
  }, []);

  useEffect(() => {
    localStorage.setItem('nubafarm_pallets', JSON.stringify(pallets));
    localStorage.setItem('nubafarm_shipments', JSON.stringify(shipments));
    localStorage.setItem('nubafarm_customers', JSON.stringify(customers));
    localStorage.setItem('nubafarm_lang', lang);
  }, [pallets, shipments, customers, lang]);

  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'production', label: t.production, icon: Package },
    { id: 'inventory', label: t.inventory, icon: ClipboardList },
    { id: 'loading', label: t.loading, icon: Truck },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard pallets={pallets} t={t} />;
      case 'production': return <ProductionModule pallets={pallets} setPallets={setPallets} t={t} lang={lang} />;
      case 'inventory': return <InventoryModule pallets={pallets} t={t} />;
      case 'loading': return <LoadingModule 
                                pallets={pallets} 
                                setPallets={setPallets} 
                                shipments={shipments} 
                                setShipments={setShipments} 
                                customers={customers} 
                                t={t}
                              />;
      case 'settings': return <SettingsModule customers={customers} setCustomers={setCustomers} t={t} />;
      default: return <Dashboard pallets={pallets} t={t} />;
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans`} dir={t.dir}>
      {/* Navigation */}
      <nav className="no-print fixed bottom-0 w-full bg-slate-900 text-white flex justify-around p-1 md:relative md:w-64 md:flex-col md:justify-start md:p-6 md:h-screen z-50">
        <div className="hidden md:flex items-center space-x-3 mb-10 rtl:space-x-reverse">
          <div className="bg-orange-500 p-2 rounded-lg">
            <Leaf className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight leading-none uppercase">{t.appName}</h1>
            <p className="text-[10px] text-orange-500 font-bold uppercase tracking-widest">{t.tagline}</p>
          </div>
        </div>

        <div className="flex md:flex-col w-full md:space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as TabType)}
                className={`flex flex-col md:flex-row items-center md:space-x-3 p-2 md:p-3 rounded-xl transition-all flex-1 md:flex-none rtl:space-x-reverse ${
                  active 
                    ? 'bg-orange-600 text-white shadow-lg' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon size={18} className="md:w-5 md:h-5" />
                <span className="text-[9px] md:text-sm mt-1 md:mt-0 font-semibold">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop Developer Credit */}
        <div className="hidden md:block mt-auto pt-6 border-t border-slate-800 opacity-40 hover:opacity-100 transition-opacity">
          <p className="text-[10px] font-bold text-center text-slate-500 uppercase tracking-widest">
            Developed by<br/>Omar Elshafey
          </p>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 pb-24 md:pb-0 md:h-screen md:overflow-y-auto flex flex-col">
        <header className="no-print flex h-14 md:h-16 bg-white border-b border-slate-200 items-center justify-between px-4 md:px-8 sticky top-0 z-40">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
             <button 
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="flex items-center space-x-1 bg-slate-100 px-3 py-1.5 rounded-full text-xs font-bold text-slate-600 hover:bg-orange-100 hover:text-orange-600 transition-colors rtl:space-x-reverse"
             >
                <Languages size={14} />
                <span>{lang === 'en' ? 'العربية' : 'English'}</span>
             </button>
             <h2 className="hidden sm:block text-[10px] font-bold uppercase text-slate-400 tracking-widest">
              {navItems.find(n => n.id === activeTab)?.label}
            </h2>
          </div>

          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="text-right rtl:text-left">
              <p className="text-[10px] font-bold text-slate-900 leading-none">System Active</p>
              <p className="text-[9px] text-slate-400">v2.5 (Bilingual)</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
              <Leaf size={14} className="text-orange-500" />
            </div>
          </div>
        </header>

        <div className="flex-1 p-3 md:p-8 max-w-7xl mx-auto w-full">
          {renderContent()}
        </div>

        {/* Global Footer Credit */}
        <footer className="no-print w-full py-6 mt-auto border-t border-slate-200 bg-white">
          <p className="text-center text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">
            Developed by <span className="text-orange-600">Omar Elshafey</span>
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
