/* One batched TypeSafe request shared by the duplicate, near-miss and thin-story screens.
 * Returns the answers object. Throws on HTTP errors, caller aborts, and timeouts
 * (a timeout error carries timedOut: true). */
const TYPESAFE_URL = 'https://api.typesafe.ai/v1/systemone';
const MODEL = 'jev-latest';
const TIMEOUT_MS = 15000;

export async function askTypeSafe(questions, apiKey, signal) {
  const controller = new AbortController();
  let timedOut = false;
  const onAbort = () => controller.abort();
  if (signal) signal.addEventListener('abort', onAbort, { once: true });
  const timer = setTimeout(() => { timedOut = true; controller.abort(); }, TIMEOUT_MS);
  try {
    const response = await fetch(TYPESAFE_URL, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: MODEL, state: {}, questions }),
      signal: controller.signal
    });
    if (!response.ok) throw Error('HTTP ' + response.status);
    return (await response.json()).answers || {};
  } catch (error) {
    if (timedOut) throw Object.assign(Error('TypeSafe request timed out.'), { timedOut: true });
    throw error;
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', onAbort);
  }
}
