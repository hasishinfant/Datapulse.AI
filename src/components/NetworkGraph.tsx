import React from 'react';
import { useSimulationState } from '../context/SimulationContext';
import chevronLeft from '../assets/icons/chevron-left.svg';
import chevronRight from '../assets/icons/chevron-right.svg';

export default function NetworkGraph() {
  const { isSimulating } = useSimulationState();

  return (
    <section id="network" className="py-24 border-b border-main relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Interactive Network Risk</h2>
          <p className="text-muted max-w-2xl">
            Live mapping of 800+ global supply nodes, predicting disruption cascades before they affect your P&L.
          </p>
        </div>

        <div className="relative h-[500px] w-full border border-main rounded-xl bg-[#030303] overflow-hidden group">
          {/* Timeline Slider embedded inside */}
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
             <div className="font-mono text-xs text-muted bg-black/50 px-3 py-1 rounded backdrop-blur border border-white/10">
               T+{isSimulating ? '48' : '0'} Hrs
             </div>
          </div>

          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="heat" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Base Routes */}
            <path d="M 200 200 Q 300 250 400 200 T 600 300" className="stroke-border fill-transparent" strokeWidth="2" />
            <path d="M 600 300 Q 700 350 850 200" 
                  className={`fill-transparent stroke-2 transition-colors duration-500 ${isSimulating ? 'stroke-danger stroke-dashed' : 'stroke-safe'}`} 
            />
            {/* Alt Route */}
            <path d="M 600 300 Q 700 250 850 200" 
                  className={`fill-transparent stroke-2 stroke-dashed transition-all duration-500 ${isSimulating ? 'stroke-warning opacity-100 animate-march' : 'opacity-0'}`} 
            />

            {/* Heat Zones */}
            <circle cx="650" cy="300" r="100" 
                    fill="url(#heat)" 
                    className={`transition-colors duration-500 ${isSimulating ? 'text-danger animate-pulse-glow' : 'text-safe'}`} 
            />

            {/* Nodes */}
            <circle cx="200" cy="200" r="6" className="fill-muted" />
            <circle cx="400" cy="200" r="6" className="fill-muted" />
            <circle cx="600" cy="300" r="8" className="fill-safe" />
            <circle cx="850" cy="200" r="8" className="fill-accent" />
            
            <text x="200" y="180" fill="currentColor" fontSize="12" className="text-muted font-mono" textAnchor="middle">Rotterdam</text>
            <text x="600" y="325" fill="currentColor" fontSize="12" className="font-mono" textAnchor="middle">Mundra Port</text>
            <text x="850" y="180" fill="currentColor" fontSize="12" className="text-muted font-mono" textAnchor="middle">Shenzhen</text>
            <text x="700" y="240" fill="currentColor" fontSize="12" className={`font-mono transition-opacity duration-500 ${isSimulating ? 'opacity-100 text-warning' : 'opacity-0'}`}>JNPT Alternative</text>
          </svg>

          {/* Controls */}
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
            <button className="bg-black/50 p-2 rounded backdrop-blur border border-white/10 hover:bg-white/10 transition-colors">
              <img src={chevronLeft} className="w-4 h-4 invert opacity-80" alt="Prev" />
            </button>
            <button className="bg-black/50 p-2 rounded backdrop-blur border border-white/10 hover:bg-white/10 transition-colors">
              <img src={chevronRight} className="w-4 h-4 invert opacity-80" alt="Next" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
