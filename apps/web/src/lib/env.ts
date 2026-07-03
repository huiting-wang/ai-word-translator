const fallbackApiUrl = 'http://localhost:3001';

export function getApiBaseUrl() {
  return process.env.NEXT_PUBLIC_API_URL ?? fallbackApiUrl;
}
