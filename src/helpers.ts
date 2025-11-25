export function cleanGlobals(
  globalSet: Record<string, Record<string, unknown>>,
) {
  const cleaned: Record<string, Record<string, unknown>> = {};
  for (const key in globalSet) {
    const trimmed = key.trim();
    if (trimmed) {
      cleaned[trimmed] = globalSet[key];
    }
  }
  return cleaned;
}
