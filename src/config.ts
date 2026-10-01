// Sample configuration

const S3_SAMPLE_URL = 'https://trevorprice-website-assets.s3.us-west-2.amazonaws.com';

// In dev, samples go through the Vite proxy (see vite.config.ts) because the
// bucket's CORS rules don't allow localhost origins.
export const SAMPLE_BASE_URL = import.meta.env.DEV
  ? `${import.meta.env.BASE_URL}s3-samples`
  : S3_SAMPLE_URL;
