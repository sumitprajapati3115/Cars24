const api = {
  get: async (url) => {
    console.log('GET', url);
    return Promise.resolve({ data: [] });
  },
  post: async (url, data) => {
    console.log('POST', url, data);
    return Promise.resolve({ data });
  },
};

export default api;
