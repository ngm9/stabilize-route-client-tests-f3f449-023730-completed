function createHttpClient({ baseUrl, timeoutMs, headers = {} }) {
  if (!baseUrl) {
    throw new TypeError('A base URL is required');
  }

  const normalizedBaseUrl = baseUrl.replace(/\/$/, '');

  return {
    baseUrl: normalizedBaseUrl,
    timeoutMs,
    headers: { ...headers },
    async get(path, options = {}) {
      const fetchImplementation = options.fetchImplementation || globalThis.fetch;

      if (typeof fetchImplementation !== 'function') {
        throw new Error('No HTTP transport is available');
      }

      const response = await fetchImplementation(`${normalizedBaseUrl}${path}`, {
        method: 'GET',
        headers: { ...headers },
        signal: options.signal
      });

      if (!response.ok) {
        throw new Error(`Routing service returned ${response.status}`);
      }

      return response.json();
    }
  };
}

module.exports = { createHttpClient };
