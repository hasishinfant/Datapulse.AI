import React, { createContext, useContext, useState, ReactNode, useMemo, useCallback } from "react";

type SimulationState = {
  isSimulating: boolean;
};

const SimulationStateContext = createContext<SimulationState | undefined>(undefined);
const SimulationActionContext = createContext<(() => void) | undefined>(undefined);

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [isSimulating, setIsSimulating] = useState(false);

  const triggerSimulation = useCallback(() => {
    setIsSimulating(true);
  }, []);

  const stateValue = useMemo(() => ({ isSimulating }), [isSimulating]);

  return (
    <SimulationActionContext.Provider value={triggerSimulation}>
      <SimulationStateContext.Provider value={stateValue}>
        {children}
      </SimulationStateContext.Provider>
    </SimulationActionContext.Provider>
  );
}

export function useSimulationState() {
  const context = useContext(SimulationStateContext);
  if (!context) throw new Error('useSimulationState must be used within a SimulationProvider');
  return context;
}

export function useSimulationAction() {
  const context = useContext(SimulationActionContext);
  if (!context) throw new Error('useSimulationAction must be used within a SimulationProvider');
  return context;
}
