const NodeCache = require('node-cache');

const CACHE_KEYS = {
  DOCTORS_ALL: 'doctors:all',
};

/**
 * Shared in-memory cache instance configured with a 60-second TTL.
 */
const cache = new NodeCache({ stdTTL: 60 });

module.exports = {
  cache,
  CACHE_KEYS,
};
