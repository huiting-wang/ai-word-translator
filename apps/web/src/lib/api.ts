import { getApiBaseUrl } from '@/lib/env';

export function createTranslateUrl() {
  return `${getApiBaseUrl()}/api/translate`;
}
