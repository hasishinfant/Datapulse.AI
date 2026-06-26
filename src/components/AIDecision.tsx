import React from 'react';
import { useSimulationState } from '../context/SimulationContext';
import cogIcon from '../assets/icons/cog-8-tooth.svg';
import xMark from '../assets/icons/x-mark.svg';

export default function AIDecision() {
  const { isSimulating } = useSimulationState();

  return (
    <div className={`glass-panel rounded-xl p-6 border transition-colors duration-500 ${isSimulating ? 'border-danger/50' : 'border-border'}`}>
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center font-mono text-sm border border-white/10">
            <img src={isSimulating ? xMark : cogIcon} className="w-6 h-6 invert opacity-80" alt="icon" />
          </div>
          <div>
            <h3 className={`font-semibold ${isSimulating ? 'text-danger' : 'text-main'}`}>
              {isSimulating ? 'Disruption Alert' : 'Status: Optimal'}
            </h3>
            <p className="text-xs text-muted font-mono tracking-wider">SYSTEM 01_</p>
          </div>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-mono font-medium flex items-center gap-2 ${isSimulating ? 'bg-danger/20 text-danger' : 'bg-safe/20 text-safe'}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${isSimulating ? 'bg-danger animate-pulse-glow' : 'bg-safe'}`}></span>
          {isSimulating ? 'CYCLONE DETECTED' : 'MONITORING'}
        </div>
      </div>

      <p className="text-lg mb-6 text-main">
        {isSimulating 
          ? "Cyclone detected near Mundra Port. Procurement rerouting recommended immediately to avoid downtime."
          : "All supply chain parameters operating within normal tolerances. No disruptions forecasted for the next 72 hours."}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-elevated/50 p-4 rounded-lg border border-white/5">
          <div className="text-xs text-muted mb-1">Confidence</div>
          <div className={`font-mono text-xl ${isSimulating ? 'text-warning' : 'text-main'}`}>
            {isSimulating ? '96%' : '--'}
          </div>
        </div>
        <div className="bg-elevated/50 p-4 rounded-lg border border-white/5">
          <div className="text-xs text-muted mb-1">ETA Delay</div>
          <div className={`font-mono text-xl ${isSimulating ? 'text-danger' : 'text-main'}`}>
            {isSimulating ? '+48 Hrs' : '--'}
          </div>
        </div>
        <div className="bg-elevated/50 p-4 rounded-lg border border-white/5">
          <div className="text-xs text-muted mb-1">Suppliers at Risk</div>
          <div className={`font-mono text-xl ${isSimulating ? 'text-danger' : 'text-main'}`}>
            {isSimulating ? '18' : '--'}
          </div>
        </div>
        <div className="bg-elevated/50 p-4 rounded-lg border border-white/5">
          <div className="text-xs text-muted mb-1">Value at Risk</div>
          <div className={`font-mono text-xl ${isSimulating ? 'text-danger' : 'text-main'}`}>
            {isSimulating ? '₹2.8 Cr' : '--'}
          </div>
        </div>
      </div>

      {isSimulating && (
        <div className="bg-danger/10 border border-danger/20 p-4 rounded-lg">
          <div className="text-xs font-semibold text-danger mb-2 uppercase tracking-wide">Recommended Action</div>
          <div className="text-sm">
            Reroute primary copper shipments <span className="text-accent mx-2">→</span > <span className="text-safe font-semibold">JNPT Mumbai</span>
          </div>
          <div className="mt-3 text-xs text-muted flex justify-between border-t border-danger/10 pt-2">
            <span>Estimated Savings</span>
            <span className="font-mono text-safe">₹34 Lakhs</span>
          </div>
        </div>
      )}
    </div>
  );
}
