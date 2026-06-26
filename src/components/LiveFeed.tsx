import React, { useState, useEffect } from "react";
import { useSimulationState } from '../context/SimulationContext';
import linkIcon from '../assets/icons/link.svg';
import eventsData from '../data/events.json';

export default function LiveFeed() {
  const { isSimulating } = useSimulationState();
  const [ticker, setTicker] = useState(0);

  useEffect(() => {
    const int = setInterval(() => {
      setTicker(t => t + 1);
    }, 2000);
    return () => clearInterval(int);
  }, []);

  // Display top 3 events normally, or prepend simulation events
  const displayEvents = isSimulating 
    ? [
        { type: "CRITICAL", title: "Cyclone trajectory confirmed over Mundra", time: "Just now" },
        { type: "WARNING", title: "Copper logistics delayed by +48h", time: "2m ago" },
        { type: "SAFE", title: "Alternative JNPT Route activated", time: "5m ago" }
      ]
    : eventsData.slice(0, 3).map((e: any) => ({
        type: e.severity === 'HIGH' ? 'CRITICAL' : 'WARNING',
        title: e.description,
        time: `${ticker}m ago`
      }));

  return (
    <section className="border-y border-main bg-elevated/30 py-3">
      <div className="max-w-7xl mx-auto px-6 flex items-center gap-4 text-sm">
        <span className="font-mono text-muted flex items-center gap-2 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-safe animate-pulse-glow"></span>
          LIVE FEED
        </span>
        <div className="w-px h-4 bg-border"></div>
        <div className="flex-1 overflow-hidden">
          <div className="flex items-center gap-8 whitespace-nowrap overflow-x-auto no-scrollbar">
            {displayEvents.map((ev, i) => (
              <div key={i} className="flex items-center gap-2">
                <img src={linkIcon} className="w-4 h-4 opacity-50 invert" alt="" />
                <span className={`text-xs font-mono px-1.5 py-0.5 rounded ${
                  ev.type === 'CRITICAL' ? 'bg-danger/20 text-danger' : 
                  ev.type === 'SAFE' ? 'bg-safe/20 text-safe' : 'bg-warning/20 text-warning'
                }`}>
                  {ev.type}
                </span>
                <span className="text-muted">{ev.title}</span>
                <span className="text-xs text-muted/50 font-mono">[{ev.time}]</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
