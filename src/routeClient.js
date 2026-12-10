const { createHttpClient } = require('./httpClient');
const { readRouteConfig } = require('./routeConfig');
const { RouteLookupError } = require('./routeErrors');

const config = readRouteConfig();
const client = createHttpClient({
  baseUrl: config.baseUrl,
  timeoutMs: config.timeoutMs,
  headers: {
    'x-service-name': config.serviceName
  }
});

function validateRequest(request) {
  if (!request || !request.shipmentId) {
    throw new TypeError('A shipment ID is required');
  }

  if (!request.origin || !request.destination) {
    throw new TypeError('An origin and destination are required');
  }
}

async function quoteRoute(request) {
  validateRequest(request);

  const query = new URLSearchParams({
    origin: request.origin,
    destination: request.destination
  });

  try {
    const response = await client.get(`/v1/routes/quote?${query.toString()}`);

    return {
      shipmentId: request.shipmentId,
      routeId: response.routeId,
      distanceKm: response.distanceKm,
      estimatedMinutes: response.estimatedMinutes
    };
  } catch (error) {
    throw new RouteLookupError(request.shipmentId, error);
  }
}

function getClientDetails() {
  return {
    baseUrl: client.baseUrl,
    timeoutMs: client.timeoutMs
  };
}

module.exports = {
  getClientDetails,
  quoteRoute
};
