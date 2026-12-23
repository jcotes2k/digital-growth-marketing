/** Reads the message an edge function returned with a non-2xx status (e.g. a plan block). */
export async function getFunctionErrorMessage(error: unknown, fallback: string): Promise<string> {
  const context = (error as { context?: unknown })?.context;
  if (context instanceof Response) {
    try {
      const body = await context.clone().json();
      if (body && typeof body.error === 'string') return body.error;
    } catch {
      // not JSON: use the fallback
    }
  }
  return fallback;
}
