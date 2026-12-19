/* Second chance for jobs hidden by the minimum-score gate.
 * One batched TypeSafe request; sends profile skills/target roles and job
 * posting details only, and only after explicit consent. At most 32 jobs. */
const TYPESAFE_URL = 'https://api.typesafe.ai/v1/systemone';
const MODEL = 'jev-latest';
const MAX_JOBS = 32;
const INCLUDE_AT = 0.6;
const TIMEOUT_MS = 15000;

/* Jobs relevant on keywords but below the user's score gate: top 32 by score. */
export function nearMissCandidates(jobs, minScore) {
  return jobs.filter(j => j.score >= 25 && j.score < minScore).sort((a, b) => Number(b.score || 0) - Number(a.score || 0)).slice(0, MAX_JOBS);
}

export async function screenNearMisses(jobs, profile, apiKey, signal) {
  const passThrough = { shown: [], error: null };
  if (!apiKey || !jobs.length) return passThrough;
  if (!confirm('Privacy consent: send your skills and target roles, plus these ' + jobs.length + ' near-miss job postings, to TypeSafe to recheck their relevance? Nothing is sent unless you approve.')) return passThrough;
  const skills = (profile && profile.skills) || [];
  const roles = (profile && profile.target_roles) || '';
  const questions = {};
  for (let i = 0; i < jobs.length; i++) {
    const j = jobs[i];
    questions['job_' + i] = {
      type: 'noul',
      instructions: `The candidate has skills ${skills.join(', ') || 'not specified'} and targets ${roles || 'unspecified roles'}. Is this job relevant enough for this candidate to be worth showing, above a 60 out of 100 relevance bar? Job: "${j.title}" at ${j.company} in ${j.location || 'unknown location'}. ${j.description ? 'Description: ' + String(j.description).slice(0, 200) : ''}`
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
    const shown = jobs.filter((j, i) => {
      const answer = answers['job_' + i];
      return answer && typeof answer.noul === 'number' && answer.noul >= INCLUDE_AT;
    });
    return { shown, error: null };
  } catch (error) {
    if (timedOut) return { shown: [], error: 'Relevance recheck timed out.' };
    if (signal && signal.aborted) return passThrough;
    return { shown: [], error: (error && error.message) || 'Relevance recheck failed.' };
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', onAbort);
  }
}