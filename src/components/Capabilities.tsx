import React, { useState } from 'react';
import iconWeather from '../assets/icons/cube-16-solid.svg';
import iconPort from '../assets/icons/chart-pie.svg';
import iconSupplier from '../assets/icons/link-solid.svg';
import iconCommodity from '../assets/icons/arrow-trending-up.svg';
import chevronDown from '../assets/icons/chevron-down.svg';
import chevronUp from '../assets/icons/chevron-up.svg';

const CAPABILITIES = [
  { id: 0, title: "Predictive Weather Modeling", desc: "Ingests GFS and ECMWF models to predict cyclone and monsoon impacts 72 hours out.", icon: iconWeather },
  { id: 1, title: "Port Congestion Analytics", desc: "Live AIS satellite feeds cross-referenced with port throughput data.", icon: iconPort },
  { id: 2, title: "Multi-Tier Supplier Mapping", desc: "Maps your N-tier supplier dependencies automatically using graph databases.", icon: iconSupplier },
  { id: 3, title: "Commodity Volatility Tracker", desc: "Monitors LME and local exchanges for sudden price spikes.", icon: iconCommodity }
];

export default function Capabilities() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="platform" className="py-24 border-b border-main">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12">Platform Capabilities</h2>
        
        {/* Mobile Accordion (visible < md) */}
        <div className="md:hidden flex flex-col gap-2">
          {CAPABILITIES.map((cap) => (
            <div key={cap.id} className="border border-main rounded-lg overflow-hidden bg-elevated/30">
              <button 
                className="w-full px-4 py-4 flex items-center justify-between text-left font-semibold"
                onClick={() => setActiveIndex(cap.id === activeIndex ? -1 : cap.id)}
              >
                <div className="flex items-center gap-3">
                  <img src={cap.icon} alt={cap.title} className="w-6 h-6 invert opacity-80" />
                  {cap.title}
                </div>
                <img src={activeIndex === cap.id ? chevronUp : chevronDown} className="w-5 h-5 invert opacity-50" alt="toggle" />
              </button>
              <div 
                className={`px-4 overflow-hidden transition-all duration-300 ease-in-out ${
                  activeIndex === cap.id ? 'max-h-40 pb-4 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-muted text-sm">{cap.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Bento Grid (visible >= md) */}
        <div className="hidden md:grid grid-cols-12 gap-6 h-[400px]">
          {/* Main Feature / Active Item display */}
          <div className="col-span-8 bg-elevated rounded-2xl p-10 border border-main flex flex-col justify-center relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-10 transition-transform group-hover:scale-110">
               <img src={CAPABILITIES[activeIndex]?.icon} className="w-64 h-64 invert" alt="" />
             </div>
             <h3 className="text-4xl font-bold mb-4">{CAPABILITIES[activeIndex]?.title}</h3>
             <p className="text-xl text-muted max-w-lg">{CAPABILITIES[activeIndex]?.desc}</p>
          </div>
          
          {/* Side Menu */}
          <div className="col-span-4 flex flex-col gap-4">
            {CAPABILITIES.map((cap) => (
              <button
                key={cap.id}
                onClick={() => setActiveIndex(cap.id)}
                className={`flex-1 rounded-xl border p-4 flex items-center gap-4 text-left transition-all duration-150 ease-out ${
                  activeIndex === cap.id 
                    ? 'border-accent bg-accent/10 shadow-[0_0_15px_rgba(255,200,1,0.15)]' 
                    : 'border-main bg-elevated/30 hover:border-muted/50'
                }`}
              >
                <img src={cap.icon} className="w-6 h-6 invert opacity-80" alt="" />
                <span className="font-semibold">{cap.title}</span>
              </button>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
