import "server-only";

const origin = "https://jsonplaceholder.typicode.com";

export function getJsonPlaceholder(path: string) {
  return fetch(`${origin}${path}`, {
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(10_000),
  });
}

export function postJsonPlaceholder(path: string, body: unknown) {
  return fetch(`${origin}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
}

export async function readJson(response: Response): Promise<unknown> {
  if (!response.ok) {
    throw new Error(`JSONPlaceholder responded with HTTP ${response.status}`);
  }
  try {
    return await response.json();
  } catch {
    throw new Error("JSONPlaceholder returned invalid JSON");
  }
}

export function parseJsonList<T>(value: unknown, parseItem: (item: unknown) => T): T[] {
  if (!Array.isArray(value)) {
    throw new Error("JSONPlaceholder returned an invalid list");
  }
  return value.map(parseItem);
}
