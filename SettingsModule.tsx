
import React, { useState } from 'react';
import { PIN_CODE } from '../constants';
import { Lock, Unlock, Plus, Trash2, UserPlus } from 'lucide-react';

interface SettingsModuleProps {
  customers: string[];
  setCustomers: React.Dispatch<React.SetStateAction<string[]>>;
  t: any;
}

const SettingsModule: React.FC<SettingsModuleProps> = ({ customers, setCustomers, t }) => {
  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState('');
  const [newCust, setNewCust] = useState('');

  const handleUnlock = () => {
    if (pin === PIN_CODE) {
      setAuthed(true);
    } else {
      alert('Invalid PIN');
      setPin('');
    }
  };

  if (!authed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] animate-fadeIn px-4">
        <div className="bg-white p-8 md:p-12 rounded-3xl md:rounded-[3rem] shadow-xl text-center max-w-sm w-full border border-slate-100">
          <div className="bg-orange-50 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="text-orange-500" size={28} />
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-800 mb-2">{t.supervisorAccess}</h2>
          <p className="text-slate-400 text-xs md:text-sm mb-6 md:mb-8">{t.enterPin}</p>
          
          <div className="mb-6">
            <input 
              type="password" 
              maxLength={4} 
              value={pin}
              inputMode="numeric"
              onChange={(e) => setPin(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
              className="border-4 border-slate-50 bg-slate-50 p-4 rounded-2xl md:rounded-3xl w-full text-center text-3xl md:text-4xl font-black tracking-[0.5em] outline-none focus:ring-4 ring-orange-100 transition-all"
              placeholder="••••"
            />
          </div>
          
          <button 
            onClick={handleUnlock}
            className="bg-slate-900 text-white px-8 py-4 md:py-5 rounded-xl md:rounded-[2rem] font-black w-full shadow-lg transition-all active:scale-95"
          >
            {t.unlock}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-slideUp">
      <div className="bg-white p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] shadow-xl border border-slate-100">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <h3 className="text-lg md:text-xl font-black text-slate-800 flex items-center space-x-2 rtl:space-x-reverse">
            <UserPlus size={22} className="text-orange-500" />
            <span>{t.customer}</span>
          </h3>
        </div>

        <div className="flex space-x-2 rtl:space-x-reverse mb-6 md:mb-8">
          <input 
            type="text" 
            value={newCust}
            onChange={(e) => setNewCust(e.target.value)}
            placeholder="..."
            className="flex-1 p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl outline-none focus:ring-4 ring-orange-100 font-bold text-sm"
          />
          <button 
            onClick={() => {
              if (newCust.trim()) {
                setCustomers([...customers, newCust.trim()]);
                setNewCust('');
              }
            }}
            className="bg-orange-600 text-white px-4 md:px-5 rounded-xl md:rounded-2xl font-black shadow-lg"
          >
            <Plus size={20} />
          </button>
        </div>

        <div className="space-y-2">
          {customers.map((c, i) => (
            <div key={i} className="flex justify-between items-center p-3 md:p-4 bg-slate-50 rounded-xl md:rounded-2xl group">
              <span className="font-bold text-slate-700 text-sm md:text-base">{c}</span>
              <button 
                onClick={() => setCustomers(customers.filter((_, idx) => idx !== i))}
                className="text-slate-300 hover:text-red-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        
        <button 
          onClick={() => setAuthed(false)}
          className="mt-10 w-full bg-slate-50 p-4 rounded-xl md:rounded-2xl font-black text-slate-400 hover:text-slate-800 transition-all uppercase tracking-widest text-[10px]"
        >
          {t.lock}
        </button>
      </div>
    </div>
  );
};

export default SettingsModule;
