import { windProxy } from '../server/providers/wind.js';
import { apiNotFoundPlugin } from '../server/standalone/api-not-found.js';
import { createMiddlewareDispatcher } from '../server/standalone/vercel-adapter.js';

const handler = createMiddlewareDispatcher([windProxy(), apiNotFoundPlugin()]);

export default handler;
