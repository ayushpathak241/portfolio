// Vercel sets this at build time, so nothing needs editing at launch.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "http://localhost:3217";
