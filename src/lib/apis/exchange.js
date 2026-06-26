/**
 * DataPulse AI — Exchange Rate API Module
 * Centralized ExchangeRate integration for INR/USD/EUR conversion.
 * Powers the Enterprise Pricing Engine.
 *
 * @module src/lib/apis/exchange
 */

const EXCHANGE_API_URL = import.meta.env.VITE_EXCHANGE_API_URL || 'https://api.exchangerate-api.com/v4/latest/INR';

/**
 * Cache to avoid repeated calls within the same session.
 * Rates are cached for 30 minutes.
 */
let rateCache = {
  rates: null,
  fetchedAt: null,
  TTL_MS: 30 * 60 * 1000, // 30 minutes
};

/**
 * Fetches live exchange rates from ExchangeRate API.
 * Returns rates relative to INR (base currency).
 *
 * @returns {Promise<ExchangeRates>}
 */
export async function fetchExchangeRates() {
  const now = Date.now();

  // Return cached rates if still valid
  if (rateCache.rates && (now - rateCache.fetchedAt) < rateCache.TTL_MS) {
    return rateCache.rates;
  }

  const response = await fetch(EXCHANGE_API_URL);

  if (!response.ok) {
    // Graceful fallback with known reference rates
    console.warn('[DataPulse Exchange]: API unavailable, using reference rates.');
    return getFallbackRates();
  }

  const data = await response.json();

  const rates = {
    base: 'INR',
    USD: data.rates?.USD || 0.012,
    EUR: data.rates?.EUR || 0.011,
    INR: 1,
    fetchedAt: new Date().toISOString(),
    source: 'live',
  };

  rateCache.rates = rates;
  rateCache.fetchedAt = now;

  return rates;
}

/**
 * Converts an INR amount to the specified target currency using live rates.
 * @param {number} amountINR - Amount in Indian Rupees
 * @param {string} targetCurrency - 'INR', 'USD', or 'EUR'
 * @returns {Promise<number>} Converted amount
 */
export async function convertFromINR(amountINR, targetCurrency = 'INR') {
  if (targetCurrency === 'INR') return amountINR;

  const rates = await fetchExchangeRates();
  const rate = rates[targetCurrency];

  if (!rate) {
    throw new Error(`Unsupported currency: ${targetCurrency}`);
  }

  return amountINR * rate;
}

/**
 * Returns a statically-defined fallback rate set for offline/failed API states.
 * @returns {ExchangeRates}
 */
function getFallbackRates() {
  return {
    base: 'INR',
    USD: 0.012,
    EUR: 0.011,
    INR: 1,
    fetchedAt: new Date().toISOString(),
    source: 'fallback',
  };
}

/**
 * Formats a currency value using Intl.NumberFormat for locale-correct display.
 * @param {number} amount
 * @param {string} currency - 'INR', 'USD', or 'EUR'
 * @returns {string} Formatted string
 */
export function formatCurrency(amount, currency = 'INR') {
  const localeMap = { INR: 'en-IN', USD: 'en-US', EUR: 'de-DE' };
  const locale = localeMap[currency] || 'en-IN';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'INR' ? 0 : 2,
    minimumFractionDigits: 0,
  }).format(amount);
}
