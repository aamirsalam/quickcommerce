import type { NextConfig } from 'next';

// Cache Components is off for phase 1: the demo data lives in memory, and prerendering would freeze it.
// Revisit in phase 2 when data comes from Medusa over fetch.
const nextConfig: NextConfig = {};

export default nextConfig;
