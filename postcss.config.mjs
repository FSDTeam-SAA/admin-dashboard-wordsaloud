import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

// eraghyjn//////////////////////////////////////

const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
