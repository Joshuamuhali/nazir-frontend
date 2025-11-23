// src/setupProxy.js
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'https://sandbox.zynlepay.com',
      changeOrigin: true,
      pathRewrite: {
        '^/api': '/zynlepay/jsonapi',
      },
    })
  );
};