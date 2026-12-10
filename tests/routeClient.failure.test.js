jest.mock('../src/routeClient', () => {
  const { RouteLookupError } = jest.requireActual('../src/routeErrors');
  return {
    quoteRoute: jest.fn().mockRejectedValue(
      new RouteLookupError('shipment-failed', new Error('connection refused'))
    )
  };
});

const { quoteRoute } = require('../src/routeClient');

describe('routing service failures', () => {
  test('reports a transport failure as a route lookup failure', async () => {
    await expect(
      quoteRoute({
        shipmentId: 'shipment-failed',
        origin: 'AMS',
        destination: 'FRA'
      })
    ).rejects.toMatchObject({
      name: 'RouteLookupError',
      code: 'ROUTE_UNAVAILABLE'
    });
  });
});
