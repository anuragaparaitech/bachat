import { loadEnv } from './config/env';

// Bootstrap entrypoint for BACHAT API server.
// Wire HTTP server, MongoDB connection, module routers under /api/v1, and Sentry here.
const env = loadEnv();
console.log(`[bachat-api] configured for ${env.nodeEnv} on port ${env.port}`);
