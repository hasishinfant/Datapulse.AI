import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import Capabilities from './components/Capabilities';
import NetworkGraph from './components/NetworkGraph';
import LiveFeed from './components/LiveFeed';
import Footer from './components/Footer';

// Providers
import { SimulationProvider } from './context/SimulationContext';

function App() {
  return (
    <SimulationProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col">
          <Hero />
          <LiveFeed />
          <Capabilities />
          <NetworkGraph />
          <Pricing />
        </main>
        <Footer />
      </div>
    </SimulationProvider>
  );
}

export default App;
