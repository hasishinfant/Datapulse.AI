/**
 * DataPulse AI — Weather API Module
 * Centralized Open-Meteo integration for live weather data.
 * Used by the AI Risk Engine to compute disruption risk scores.
 *
 * @module src/lib/apis/weather
 */

const WEATHER_API_BASE = import.meta.env.VITE_OPEN_METEO_API || 'https://api.open-meteo.com/v1/forecast';

/**
 * Target supply corridor coordinates for DataPulse monitoring:
 *   - Mundra Port (Gujarat Coastal)
 *   - Nhava Sheva / JNPT (Mumbai)
 *   - Pune Industrial Hub (Maharashtra)
 */
const SUPPLY_CORRIDORS = {
  mundra: { lat: 22.8393, lon: 69.7207, label: 'Mundra Port, Gujarat' },
  nhavaSheva: { lat: 18.9490, lon: 72.9532, label: 'Nhava Sheva, Mumbai' },
  pune: { lat: 18.5204, lon: 73.8567, label: 'Pune Industrial Hub, Maharashtra' },
};

/**
 * Fetches current weather telemetry for a given supply corridor.
 * @param {string} corridor - Key from SUPPLY_CORRIDORS (e.g. 'mundra')
 * @returns {Promise<WeatherData>}
 */
export async function fetchCorridorWeather(corridor = 'mundra') {
  const { lat, lon, label } = SUPPLY_CORRIDORS[corridor] || SUPPLY_CORRIDORS.mundra;

  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m',
      'wind_speed_10m',
      'precipitation',
      'weather_code',
      'cloud_cover',
    ].join(','),
    hourly: 'precipitation',
    forecast_days: 3,
    timezone: 'Asia/Kolkata',
  });

  const url = `${WEATHER_API_BASE}?${params}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Weather API request failed for ${label}: ${response.status}`);
  }

  const data = await response.json();
  return parseWeatherData(data, label);
}

/**
 * Parses the raw Open-Meteo response into a normalized DataPulse weather object.
 * @param {object} raw - Raw API response
 * @param {string} label - Human-readable corridor name
 * @returns {WeatherData}
 */
function parseWeatherData(raw, label) {
  const current = raw.current || {};
  const precipitationSum = (raw.hourly?.precipitation || [])
    .slice(0, 72)
    .reduce((acc, val) => acc + val, 0);

  const windSpeed = current.wind_speed_10m || 0;
  const precipitation = current.precipitation || 0;
  const weatherCode = current.weather_code || 0;

  // Risk scoring based on WMO weather codes and thresholds
  let riskLevel = 'LOW';
  let riskScore = 0;

  // Thunderstorm: WMO 95-99
  if (weatherCode >= 95) { riskLevel = 'CRITICAL'; riskScore = 90; }
  // Heavy rain: WMO 63-67
  else if (weatherCode >= 63) { riskLevel = 'HIGH'; riskScore = 70; }
  // Moderate rain / showers: WMO 51-61
  else if (weatherCode >= 51) { riskLevel = 'ELEVATED'; riskScore = 45; }
  // Wind threshold
  else if (windSpeed > 60) { riskLevel = 'HIGH'; riskScore = 65; }
  else if (windSpeed > 35) { riskLevel = 'ELEVATED'; riskScore = 40; }
  else { riskLevel = 'LOW'; riskScore = 5; }

  return {
    corridor: label,
    temperature: current.temperature_2m,
    windSpeed,
    precipitation,
    weatherCode,
    cloudCover: current.cloud_cover,
    riskLevel,
    riskScore,
    precipitationForecast72h: precipitationSum.toFixed(1),
    fetchedAt: new Date().toISOString(),
  };
}

/**
 * Fetches live weather for all monitored supply corridors in parallel.
 * @returns {Promise<Record<string, WeatherData>>}
 */
export async function fetchAllCorridorWeather() {
  const corridorKeys = Object.keys(SUPPLY_CORRIDORS);
  const results = await Promise.allSettled(
    corridorKeys.map(key => fetchCorridorWeather(key))
  );

  return corridorKeys.reduce((acc, key, idx) => {
    const result = results[idx];
    acc[key] = result.status === 'fulfilled' ? result.value : { error: result.reason.message };
    return acc;
  }, {});
}
