const axios = require('axios');
const { AGMARKNET_API_KEY, AGMARKNET_RESOURCE_ID } = require('../../config/env');

// Agmarknet open data is typically accessed via data.gov.in API. This module
// assumes an API key and a resource id are provided. Adjust as per your data source.

async function fetchMarketPrices(params = {}) {
  if (!AGMARKNET_API_KEY || !AGMARKNET_RESOURCE_ID) {
    throw new Error('AGMARKNET_API_KEY or AGMARKNET_RESOURCE_ID not set');
    }
  const base = 'https://api.data.gov.in/resource';
  const qs = new URLSearchParams({
    'api-key': AGMARKNET_API_KEY,
    format: 'json',
    'resource_id': AGMARKNET_RESOURCE_ID,
    limit: String(params.limit || 50),
  });
  if (params.state) qs.set('filters[state]', params.state);
  if (params.district) qs.set('filters[district]', params.district);
  if (params.market) qs.set('filters[market]', params.market);
  if (params.commodity) qs.set('filters[commodity]', params.commodity);
  if (params.variety) qs.set('filters[variety]', params.variety);

  const url = `${base}/${encodeURIComponent(AGMARKNET_RESOURCE_ID)}?${qs.toString()}`;
  const { data } = await axios.get(url, { timeout: 10000 });
  return data?.records || [];
}

module.exports = { fetchMarketPrices };
