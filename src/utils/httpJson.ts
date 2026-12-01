export interface SafeJsonResult<T> {
  ok: boolean;
  status: number;
  isJson: boolean;
  data: T | null;
}

/**
 * Safely parses a Fetch Response as JSON without throwing syntax errors
 * when an edge host or proxy returns plain-text / HTML 404 or 502 responses
 * (for example Vercel's `"The page could not be found"`).
 */
export function parseJsonTextSafely<T>(rawText: string): { isJson: boolean; data: T | null } {
  const trimmed = rawText.trim();
  if (!trimmed || (!trimmed.startsWith('{') && !trimmed.startsWith('['))) {
    return { isJson: false, data: null };
  }
  try {
    return { isJson: true, data: JSON.parse(trimmed) as T };
  } catch {
    return { isJson: false, data: null };
  }
}

export async function safeReadJsonResponse<T = Record<string, unknown>>(
  response: Response,
): Promise<SafeJsonResult<T>> {
  let rawText = '';
  try {
    rawText = await response.text();
  } catch {
    return {
      ok: false,
      status: response.status,
      isJson: false,
      data: null,
    };
  }

  const parsed = parseJsonTextSafely<T>(rawText);
  return {
    ok: response.ok && parsed.isJson,
    status: response.status,
    isJson: parsed.isJson,
    data: parsed.data,
  };
}
