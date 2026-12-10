class RouteLookupError extends Error {
  constructor(shipmentId, cause) {
    super(`No route quote is available for shipment ${shipmentId}`, { cause });
    this.name = 'RouteLookupError';
    this.code = 'ROUTE_UNAVAILABLE';
    this.shipmentId = shipmentId;
  }
}

module.exports = { RouteLookupError };
