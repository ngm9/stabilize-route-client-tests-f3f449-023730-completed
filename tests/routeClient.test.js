const { DEFAULT_ROUTE_API_URL } = require('../src/routeConfig');
const { createHttpClient } = require('../src/httpClient');

jest.mock('../src/httpClient', () => ({
  createHttpClient: jest.fn(({ baseUrl, timeoutMs }) => ({
    baseUrl,
    timeoutMs,
    get: jest.fn()
  }))
}));

const REGIONAL_ROUTE_API_URL = 'https://routes.eu.example';
const PREEXISTING_ROUTE_API_URL = 'https://routes.previous.example';
const originalRouteApiUrl = process.env.ROUTE_API_URL;

const urlCases = [
  ['the default routing service', undefined, DEFAULT_ROUTE_API_URL],
  ['the regional routing service', REGIONAL_ROUTE_API_URL, REGIONAL_ROUTE_API_URL]
];

beforeAll(() => {
  process.env.ROUTE_API_URL = PREEXISTING_ROUTE_API_URL;
});

beforeEach(() => {
  jest.clearAllMocks();
});

afterAll(() => {
  if (originalRouteApiUrl === undefined) {
    delete process.env.ROUTE_API_URL;
  } else {
    process.env.ROUTE_API_URL = originalRouteApiUrl;
  }

  jest.restoreAllMocks();
});

describe('routing client configuration', () => {
  test.each(urlCases)('creates a client for %s', (_label, configuredUrl, expectedUrl) => {
    if (configuredUrl === undefined) {
      delete process.env.ROUTE_API_URL;
    } else {
      process.env.ROUTE_API_URL = configuredUrl;
    }

    require('../src/routeClient');

    expect(createHttpClient).toHaveBeenCalledWith(
      expect.objectContaining({ baseUrl: expectedUrl })
    );
  });

  test('leaves the earlier routing setting in place', () => {
    expect(process.env.ROUTE_API_URL).toBe(PREEXISTING_ROUTE_API_URL);
  });
});
