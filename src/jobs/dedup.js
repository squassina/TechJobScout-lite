/* Near-duplicate reposts collapse via one batched TypeSafe request.
 * Only job posting details are sent; no profile or CV data leaves the browser.
 * Without an API key this is a no-op. At most 32 pairs per request. */
import { askTypeSafe } from '../core/typesafe.js';

const MAX_PAIRS = 32;
const DROP_AT = 0.8;

export function normalizeTitle(title) {
  return String(title || '').toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\b(?:remote|hybrid|on-?site|office)\b/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ').trim();
}

/* Groups jobs by company and normalized title (reposts never cross companies); within each group the highest-scoring job
 * is the anchor and every other job becomes a candidate pair. */
export function duplicatePairs(jobs, maxPairs = MAX_PAIRS) {
  const groups = new Map();
  for (const j of jobs) {
    const k = String(j.company || '').toLowerCase() + '|' + normalizeTitle(j.title);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(j);
  }
  const pairs = [];
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    group.sort((a, b) => Number(b.score || 0) - Number(a.score || 0));
    for (let i = 1; i < group.length && pairs.length < maxPairs; i++) pairs.push({ anchor: group[0], candidate: group[i] });
  }
  return pairs;
}

export async function screenNearDuplicates(jobs, apiKey, signal) {
  const passThrough = { kept: jobs, dropped: 0, error: null };
  if (!apiKey) return passThrough;
  const pairs = duplicatePairs(jobs);
  if (!pairs.length) return passThrough;
  const questions = {};
  for (let i = 0; i < pairs.length; i++) {
    const p = pairs[i];
    questions['pair_' + i] = {
      type: 'noul',
      instructions: `Are these two job postings the same position: same company, same role, same core responsibilities and work arrangement, even if posted separately? Posting A: "${p.anchor.title}" at ${p.anchor.company} in ${p.anchor.location || 'unknown location'}. ${p.anchor.description ? 'Description: ' + String(p.anchor.description).slice(0, 200) : ''} Posting B: "${p.candidate.title}" at ${p.candidate.company} in ${p.candidate.location || 'unknown location'}. ${p.candidate.description ? 'Description: ' + String(p.candidate.description).slice(0, 200) : ''}`
    };
  }
  try {
    const answers = await askTypeSafe(questions, apiKey, signal);
    const drop = new Set();
    for (let i = 0; i < pairs.length; i++) {
      const answer = answers['pair_' + i];
      if (answer && typeof answer.noul === 'number' && answer.noul >= DROP_AT) drop.add(pairs[i].candidate);
    }
    return { kept: jobs.filter(j => !drop.has(j)), dropped: drop.size, error: null };
  } catch (error) {
    if (error.timedOut) return { kept: jobs, dropped: 0, error: 'Duplicate screen timed out.' };
    if (signal && signal.aborted) return passThrough;
    return { kept: jobs, dropped: 0, error: (error && error.message) || 'Duplicate screen failed.' };
  }
}