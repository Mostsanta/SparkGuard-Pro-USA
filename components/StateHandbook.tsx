
import React from 'react';
import { StateData } from '../types';
import { MapPin, ShieldCheck, Zap, Info, ExternalLink } from 'lucide-react';

interface Props {
  selectedState: StateData;
  onStateSelect: (state: StateData) => void;
  states: StateData[];
}

const StateHandbook: React.FC<Props> = ({ selectedState, onStateSelect, states }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* State Sidebar */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-zinc-900 border-2 border-zinc-800 p-4 rounded-xl shadow-xl">
          <h2 className="text-yellow-400 text-xs font-black uppercase mb-4 tracking-wider flex items-center gap-2">
            <MapPin size={16} /> Select Jurisdiction
          </h2>
          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
            {states.map((state) => (
              <button
                key={state.id}
                onClick={() => onStateSelect(state)}
                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all text-left ${
                  selectedState.id === state.id 
                    ? 'bg-yellow-400 border-black text-black font-black' 
                    : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-yellow-400'
                }`}
              >
                <span>{state.name}</span>
                {selectedState.id === state.id && <ShieldCheck size={18} />}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-yellow-400/10 border-2 border-yellow-400/30 p-4 rounded-xl">
          <h3 className="text-yellow-400 text-[10px] font-black uppercase mb-2">Notice</h3>
          <p className="text-zinc-400 text-sm italic">
            "Low-tier" classification often refers to residential maintenance or limited electrical licenses depending on local laws.
          </p>
        </div>
      </div>

      {/* Main Stats */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-zinc-900 border-2 border-zinc-800 rounded-2xl p-6 md:p-8 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Zap size={120} className="text-yellow-400" />
          </div>

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-end gap-2 mb-8">
              <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white">
                {selectedState.name}
              </h1>
              <span className="text-yellow-400 font-mono text-xl md:mb-1">[{selectedState.id}]</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-black/50 p-5 rounded-xl border border-zinc-800 flex flex-col">
                <span className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1">Max Power Allowance</span>
                <span className="text-3xl font-black text-yellow-400">{selectedState.license.kwLimit}KW</span>
                <span className="text-xs text-zinc-400 mt-2 italic font-medium">Residential Service Limit for Tier-1</span>
              </div>
              <div className="bg-black/50 p-5 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1">Handyman Exemption</span>
                <span className="text-lg font-bold text-white leading-tight block mt-1">{selectedState.license.handymanLimit}</span>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <section>
                <h3 className="text-yellow-400 text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                  <div className="w-1 h-3 bg-yellow-400"></div> License Tiers
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedState.license.electricianTiers.map(tier => (
                    <span key={tier} className="bg-zinc-800 text-zinc-100 px-3 py-1 rounded-full text-xs font-bold border border-zinc-700">
                      {tier}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-yellow-400 text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                  <div className="w-1 h-3 bg-yellow-400"></div> Compliance Notes
                </h3>
                <p className="text-zinc-300 text-sm leading-relaxed bg-black/30 p-4 rounded-lg border border-zinc-800/50">
                  {selectedState.license.notes}
                </p>
              </section>

              <div className="flex flex-wrap gap-4 pt-4 border-t border-zinc-800">
                {selectedState.specificCodes.map(code => (
                  <div key={code} className="flex items-center gap-2 text-[10px] font-mono font-bold text-zinc-500 uppercase">
                    <Info size={14} className="text-yellow-400" />
                    {code}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button className="w-full bg-white text-black py-4 rounded-xl font-black uppercase tracking-wider flex items-center justify-center gap-3 hover:bg-yellow-400 transition-all group shadow-2xl">
          Download Detailed Compliance PDF
          <ExternalLink size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default StateHandbook;
