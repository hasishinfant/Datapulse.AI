import React from "react";
import { useSimulationAction } from '../context/SimulationContext';
import AIDecision from './AIDecision';
import simulateIcon from '../assets/icons/arrow-path.svg';

export default React.memo(function Hero() {
  const triggerSimulation = useSimulationAction();
  
  // Notice we do NOT consume useSimulationState() here, so Hero NEVER rerenders.

  return (
    <section className="relative overflow-hidden pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Copy & Actions */}
        <div className="flex flex-col gap-8">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
            Predict Supply Chain Disruptions <span className="text-muted block mt-2">Before They Cost You Crores.</span>
          </h1>
          <p className="text-lg text-muted max-w-xl leading-relaxed">
            DataPulse.AI continuously monitors weather, ports, supplier health, commodity markets and historical events to forecast procurement risks up to 72 hours in advance.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="bg-white text-black px-6 py-3 rounded-md font-semibold hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Start Risk Assessment
            </button>
            <button 
              onClick={triggerSimulation}
              className="bg-danger/10 text-danger border border-danger/30 px-6 py-3 rounded-md font-semibold hover:bg-danger/20 transition-colors flex items-center gap-2 group"
            >
              <img src={simulateIcon} className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" style={{ filter: 'var(--tw-invert) sepia(1) saturate(5) hue-rotate(-50deg)' }} alt="" />
              Simulate Cyclone
            </button>
          </div>
        </div>

        {/* Right Side: AI Console */}
        <div className="relative">
          {/* Decorative gradients */}
          <div className="absolute inset-0 bg-accent/5 blur-[100px] rounded-full pointer-events-none"></div>
          
          <AIDecision />
        </div>

      </div>
    </section>
  );
});
