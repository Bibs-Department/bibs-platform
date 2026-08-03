function createJsonApiClient({ getBaseUrl, defaultHeaders = {} }) {
  async function request(path, options = {}) {
    const response = await fetch(`${getBaseUrl()}${path}`, {
      ...options,
      credentials: options.credentials || "include",
      headers: {
        ...defaultHeaders,
        ...(options.headers || {})
      }
    });

    if (!response.ok) {
      const error = new Error(`API request failed for ${path}`);
      error.status = response.status;
      error.path = path;
      throw error;
    }

    return response.json();
  }

  return {
    request
  };
}

module.exports = {
  createJsonApiClient
};
