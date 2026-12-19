/* Thin-story check: one batched TypeSafe request flags stories that do not
 * tell a complete, specific story. Only the candidate's story text is sent,
 * and only after explicit consent. */
const TYPESAFE_URL = 'https://api.typesafe.ai/v1/systemone';
const MODEL = 'jev-latest';
const FLAG_BELOW = 0.5;
const TIMEOUT_MS = 15000;

export async function screenThinStories(stories, apiKey, signal) {
  const passThrough = { flagged: [], error: null };
  if (!apiKey || !stories.length) return passThrough;
  if (!confirm('Privacy consent: send these ' + stories.length + ' STAR stories to TypeSafe to check whether each tells a complete, specific story? Your candidate text is sent. Nothing is sent unless you approve.')) return passThrough;
  const questions = {};
  for (let i = 0; i < stories.length; i++) {
    const s = stories[i];
    questions['story_' + i] = {
      type: 'noul',
      instructions: 'Does this STAR story tell a complete, specific story — are the situation, task, action and result all present with enough detail to understand and retell? Title: ' + (s.title ? '"' + String(s.title).slice(0, 80) + '". ' : '') + 'Situation: ' + String(s.situation || '').slice(0, 300) + ' Task: ' + String(s.task || '').slice(0, 300) + ' Action: ' + String(s.action || '').slice(0, 300) + ' Result: ' + String(s.result || '').slice(0, 300)
    };
  }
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
    const answers = (await response.json()).answers || {};
    const flagged = stories.filter((s, i) => {
      const answer = answers['story_' + i];
      return answer && typeof answer.noul === 'number' && answer.noul < FLAG_BELOW;
    });
    return { flagged, error: null };
  } catch (error) {
    if (timedOut) return { flagged: [], error: 'Detail check timed out.' };
    if (signal && signal.aborted) return passThrough;
    return { flagged: [], error: (error && error.message) || 'Detail check failed.' };
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', onAbort);
  }
}