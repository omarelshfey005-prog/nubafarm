
import React from 'react';
import { Pallet } from '../types';

interface StickerTemplateProps {
  data: Pallet;
}

const StickerTemplate: React.FC<StickerTemplateProps> = ({ data }) => {
  return (
    <div className="bg-white border-[6px] border-black p-6 w-[200mm] h-[100mm] font-sans leading-none flex flex-col justify-between mx-auto overflow-hidden print:shadow-none print:border-[4px] text-black">
      {/* Header */}
      <div className="flex justify-between items-start border-b-[5px] border-black pb-4">
        <div className="flex flex-col">
          <h1 className="text-4xl font-black tracking-tighter leading-none mb-1">NUBAFARM</h1>
          <p className="text-[11px] font-black tracking-[0.25em] uppercase">Agri Development Company</p>
        </div>
        <div className="text-right flex flex-col items-end">
          <span className="text-[12px] font-black border-2 border-black px-2 py-0.5 mb-1 uppercase">Origin: Egypt</span>
          <span className="text-[14px] font-bold font-mono">{data.productionDate}</span>
        </div>
      </div>

      {/* Main Row */}
      <div className="flex flex-1 py-5 gap-8">
        {/* Left Column: ID & Product */}
        <div className="flex-[1.5] flex flex-col justify-between border-r-[3px] border-black pr-8">
          <div className="space-y-2">
            <span className="text-[12px] font-black uppercase bg-black text-white px-2 py-0.5 inline-block">Pallet Identification</span>
            <div className="text-6xl font-black font-mono leading-none tracking-tighter mt-1">
              {data.palletCode}
            </div>
          </div>
          
          <div className="space-y-1">
            <span className="text-[12px] font-black uppercase opacity-60">Product Name</span>
            <div className="text-4xl font-black uppercase leading-tight">
              {data.product}
            </div>
          </div>
        </div>

        {/* Right Column: Size & Weight */}
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[12px] font-black uppercase opacity-60">Count / Size</span>
              <div className="text-8xl font-black leading-none py-1 -ml-1">
                {data.size}
              </div>
            </div>
            <div className="border-[4px] border-black p-2 text-center min-w-[70px] flex flex-col justify-center">
               <span className="text-[10px] font-black block border-b-2 border-black mb-1">CAT</span>
               <span className="text-3xl font-black leading-none">{data.category.split(' ')[1] || data.category}</span>
            </div>
          </div>

          <div className="flex justify-between border-t-[4px] border-black pt-4">
            <div className="space-y-1">
              <span className="text-[12px] font-black uppercase opacity-60">Net Weight</span>
              <div className="text-4xl font-black uppercase leading-none">{data.netWeight} <span className="text-xl">KG</span></div>
            </div>
            <div className="space-y-1 text-right">
              <span className="text-[12px] font-black uppercase opacity-60">Quantity</span>
              <div className="text-4xl font-black uppercase leading-none">{data.quantity} <span className="text-xl">PCS</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Tracking Row */}
      <div className="border-t-[5px] border-black pt-4 flex justify-between items-end">
        <div className="flex-1">
          <div className="grid grid-cols-2 gap-6">
             <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase opacity-50 mb-1">Color / Grade</span>
                <span className="text-lg font-black uppercase leading-none">{data.color}</span>
             </div>
             <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase opacity-50 mb-1">Pallet Type</span>
                <span className="text-lg font-black uppercase leading-none">{data.palletType}</span>
             </div>
          </div>
        </div>
        
        <div className="text-right flex flex-col items-end">
          <div className="bg-black text-white px-4 py-1.5 text-[14px] font-mono font-bold tracking-[0.4em] mb-1">
            {data.trackingCode}
          </div>
          <span className="text-[9px] font-black uppercase tracking-tight">System Generated Label • Verified Quality</span>
        </div>
      </div>
    </div>
  );
};

export default StickerTemplate;
