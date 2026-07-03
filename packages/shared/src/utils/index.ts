export function normalizeWord(value: string) {
  return value.trim().toLowerCase();
}

export function createTimestamp() {
  return new Date().toISOString();
}
