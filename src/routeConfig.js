const DEFAULT_ROUTE_API_URL = 'https://routes.internal.example';
const DEFAULT_TIMEOUT_MS = 2500;

function readRouteConfig() {
  const configuredUrl = process.env.ROUTE_API_URL;

  return {
    baseUrl: configuredUrl || DEFAULT_ROUTE_API_URL,
    timeoutMs: DEFAULT_TIMEOUT_MS,
    serviceName: 'shipment-routing'
  };
}

module.exports = {
  DEFAULT_ROUTE_API_URL,
  DEFAULT_TIMEOUT_MS,
  readRouteConfig
};
