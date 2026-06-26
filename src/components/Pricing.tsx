import React, { useState, useEffect } from 'react';
import chevronUpSolid from '../assets/icons/chevron-up-solid.svg';

type Currency = 'INR' | 'USD' | 'EUR';
type Billing = 'Monthly' | 'Annual';

const TIERS = [
  { name: 'Growth', basePriceUSD: 999, desc: 'For mid-sized manufacturers.' },
  { name: 'Scale', basePriceUSD: 2499, desc: 'For enterprise supply chains.' },
  { name: 'Enterprise', basePriceUSD: 5999, desc: 'Global multi-tier network mapping.' },
];

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [billing, setBilling] = useState<Billing>('Annual');
  const [rates, setRates] = useState<Record<string, number>>({ USD: 1, INR: 83.5, EUR: 0.92 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch live rates. Using open.er-api.com as it doesn't require an API key and is highly reliable
    fetch('https://open.er-api.com/v6/latest/USD')
      .then(res => res.json())
      .then(data => {
        if (data && data.rates) {
          setRates({
            USD: 1,
            INR: data.rates.INR,
            EUR: data.rates.EUR
          });
        }
        setLoading(false);
      })
      .catch(() => setLoading(false)); // Fallback to initial rates
  }, []);

  const calculatePrice = (baseUSD: number) => {
    const rate = rates[currency];
    const regionalMultiplier = currency === 'INR' ? 0.8 : 1; // 20% discount for India region
    const billingDiscount = billing === 'Annual' ? 0.8 : 1; // 20% annual discount
    
    const final = baseUSD * rate * regionalMultiplier * billingDiscount;
    
    return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0
    }).format(final);
  };

  return (
    <section id="pricing" className="py-24 border-b border-main bg-elevated/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-6">Transparent Enterprise Pricing</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            {/* Billing Toggle */}
            <div className="bg-elevated p-1 rounded-lg border border-main inline-flex">
              <button 
                onClick={() => setBilling('Monthly')}
                className={`px-6 py-2 rounded-md text-sm font-semibold transition-colors ${billing === 'Monthly' ? 'bg-accent text-white' : 'text-muted hover:text-main'}`}
              >
                Monthly
              </button>
              <button 
                onClick={() => setBilling('Annual')}
                className={`px-6 py-2 rounded-md text-sm font-semibold transition-colors flex items-center gap-2 ${billing === 'Annual' ? 'bg-accent text-white' : 'text-muted hover:text-main'}`}
              >
                Annual <span className="bg-white/20 px-2 py-0.5 rounded text-xs">Save 20%</span>
              </button>
            </div>

            {/* Currency Select */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">Currency:</span>
              <select 
                value={currency}
                onChange={(e) => setCurrency(e.target.value as Currency)}
                className="bg-elevated border border-main rounded-md px-3 py-2 text-sm focus:outline-none focus:border-accent"
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Pricing Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TIERS.map(tier => (
            <div key={tier.name} className="border border-main bg-elevated/50 rounded-2xl p-8 hover:border-accent/50 transition-colors">
              <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
              <p className="text-muted text-sm mb-6 h-10">{tier.desc}</p>
              <div className="mb-8">
                {loading ? (
                  <div className="h-10 bg-white/5 animate-pulse rounded w-32"></div>
                ) : (
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold font-mono tracking-tight">{calculatePrice(tier.basePriceUSD)}</span>
                    <span className="text-muted text-sm pb-1">/ mo</span>
                  </div>
                )}
              </div>
              <button className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                Contact Sales
                <img src={chevronUpSolid} className="w-4 h-4" alt="" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
