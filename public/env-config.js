// This file will be loaded in the browser to expose environment variables
(function (window) {
  // Default configuration that will be used if window._env_ is not set
  window._env_ = window._env_ || {
    NEXT_PUBLIC_ZYNLEPAY_BASE_URL: 'https://sandbox.zynlepay.com/zynlepay/jsonapi',
    NEXT_PUBLIC_ZYNLEPAY_MERCHANT_ID: 'MEC01255',
    NEXT_PUBLIC_ZYNLEPAY_API_ID: '75da5d09-116c-4fb8-9fac-c392d63062fe',
    ZYNLEPAY_API_KEY: '930d531b-b488-41ed-9675-c5bb5c3b553e',
    NODE_ENV: 'development'
  };
})(this);
