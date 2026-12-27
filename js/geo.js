/* ==========================================================================
   Automatic Visitor Location Detection (GeoIP + Indian City -> Timezone)
   ========================================================================== */

(function () {
  const INDIA_CITY_ALIASES = [
    { match: ['bengaluru', 'bangalore', 'electronic city', 'whitefield', 'yelahanka'], themeId: 'in_blr' },
    { match: ['new delhi', 'delhi', 'dwarka', 'rohini', 'saket'], themeId: 'in_del' },
    { match: ['gurugram', 'gurgaon', 'manesar', 'sohna'], themeId: 'in_ggn' },
    { match: ['noida', 'greater noida', 'ghaziabad', 'indirapuram'], themeId: 'in_noi' },
    { match: ['hyderabad', 'secunderabad', 'hitec city', 'gachibowli', 'madhapur'], themeId: 'in_hyd' },
    { match: ['mumbai', 'bombay', 'navi mumbai', 'thane', 'bandra', 'andheri'], themeId: 'in_bom' },
    { match: ['kolkata', 'calcutta', 'howrah', 'salt lake', 'new town'], themeId: 'in_ccu' }
  ];

  const INDIA_REGION_FALLBACK = {
    karnataka: 'in_blr',
    delhi: 'in_del',
    'national capital territory of delhi': 'in_del',
    haryana: 'in_ggn',
    telangana: 'in_hyd',
    maharashtra: 'in_bom',
    'west bengal': 'in_ccu'
  };

  const INDIA_CITY_COORDS = [
    { themeId: 'in_blr', lat: 12.9716, lon: 77.5946 },
    { themeId: 'in_del', lat: 28.6139, lon: 77.2090 },
    { themeId: 'in_ggn', lat: 28.4595, lon: 77.0266 },
    { themeId: 'in_noi', lat: 28.5355, lon: 77.3910 },
    { themeId: 'in_hyd', lat: 17.3850, lon: 78.4867 },
    { themeId: 'in_bom', lat: 19.0760, lon: 72.8777 },
    { themeId: 'in_ccu', lat: 22.5726, lon: 88.3639 }
  ];

  async function fetchWithTimeout(url, timeoutMs = 2500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function resolveIndianCity(city, region, lat, lon) {
    const normCity = String(city || '').trim().toLowerCase();
    if (normCity) {
      for (const entry of INDIA_CITY_ALIASES) {
        if (entry.match.some((alias) => normCity.includes(alias))) {
          return entry.themeId;
        }
      }
    }

    // Nearest-city coordinate check (handles NCR / suburbs within ~110 km)
    if (typeof lat === 'number' && typeof lon === 'number' && !Number.isNaN(lat) && !Number.isNaN(lon)) {
      let bestId = null;
      let bestDistSq = Infinity;
      for (const c of INDIA_CITY_COORDS) {
        const dLat = lat - c.lat;
        const dLon = lon - c.lon;
        const distSq = dLat * dLat + dLon * dLon;
        if (distSq < bestDistSq) {
          bestDistSq = distSq;
          bestId = c.themeId;
        }
      }
      if (bestId && bestDistSq < 1.0) {
        return bestId;
      }
    }

    const normRegion = String(region || '').trim().toLowerCase();
    if (normRegion && INDIA_REGION_FALLBACK[normRegion]) {
      return INDIA_REGION_FALLBACK[normRegion];
    }

    return 'in';
  }

  function resolveLocation(countryCode, city, region, lat, lon) {
    if (!countryCode) return 'global';
    const upper = String(countryCode).trim().toUpperCase();
    if (upper === 'IN') {
      return resolveIndianCity(city, region, lat, lon);
    }
    return window.COUNTRY_TO_THEME[upper] || 'global';
  }

  function detectFromTimezone() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && window.TIMEZONE_TO_THEME[tz]) {
        return {
          themeId: window.TIMEZONE_TO_THEME[tz],
          source: `Timezone (${tz})`,
          city: null
        };
      }
    } catch (_) {
      // Ignore Intl errors
    }
    return { themeId: 'global', source: 'Default Global', city: null };
  }

  async function detectVisitorLocation() {
    // 1. Primary Geo-IP provider (ipapi.co)
    try {
      const data = await fetchWithTimeout('https://ipapi.co/json/', 2400);
      if (data && data.country_code) {
        return {
          themeId: resolveLocation(
            data.country_code,
            data.city,
            data.region,
            Number(data.latitude),
            Number(data.longitude)
          ),
          source: `${data.city ? `${data.city}, ` : ''}${data.country_name || data.country_code}`,
          city: data.city || null
        };
      }
    } catch (_) {
      // Fall through to secondary provider
    }

    // 2. Secondary Geo-IP provider (ipwho.is)
    try {
      const data = await fetchWithTimeout('https://ipwho.is/', 2400);
      if (data && data.success && data.country_code) {
        return {
          themeId: resolveLocation(
            data.country_code,
            data.city,
            data.region,
            Number(data.latitude),
            Number(data.longitude)
          ),
          source: `${data.city ? `${data.city}, ` : ''}${data.country || data.country_code}`,
          city: data.city || null
        };
      }
    } catch (_) {
      // Fall through to timezone fallback
    }

    // 3. Offline/adblock-proof Timezone fallback
    return detectFromTimezone();
  }

  window.detectFromTimezone = detectFromTimezone;
  window.detectVisitorLocation = detectVisitorLocation;
})();
