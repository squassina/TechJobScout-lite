// Public board identifiers used by the default company list.
// Keep this data and endpoint construction shared by the browser app and live validator.
export const DEFAULT_BOARDS = [
  ['Anthropic', 'greenhouse', 'anthropic'],
  ['Databricks', 'greenhouse', 'databricks'],
  ['MongoDB', 'greenhouse', 'mongodb'],
  ['Snowflake', 'manual', 'https://careers.snowflake.com/us/en'],
  ['Elastic', 'greenhouse', 'elastic'],
  ['Confluent', 'ashby', 'confluent'],
  ['Nubank', 'ashby', 'nubank'],
  ['CI&T', 'lever', 'ciandt'],
  ['GitLab', 'greenhouse', 'gitlab'],
  ['Datadog', 'greenhouse', 'datadog']
].map(([company, ats, board]) => ({
  company, ats, board, enabled: true, default: true
}));

export function boardUrl(board, offset = 0) {
  const id = encodeURIComponent(String(board.board || '').trim());
  switch (board.ats) {
    case 'greenhouse': return `https://boards-api.greenhouse.io/v1/boards/${id}/jobs?content=true`;
    case 'ashby': return `https://api.ashbyhq.com/posting-api/job-board/${id}`;
    case 'lever': return `https://api.lever.co/v0/postings/${id}?mode=json`;
    case 'workable': return `https://apply.workable.com/api/v1/widget/accounts/${id}?details=true`;
    case 'smartrecruiters': return `https://api.smartrecruiters.com/v1/companies/${id}/postings?limit=100&offset=${offset}`;
    case 'recruitee': return `https://${id}.recruitee.com/api/offers/`;
    case 'gupy': return `https://portal.api.gupy.io/api/v1/jobs?companyId=${id}&limit=100&offset=${offset}`;
    default: return '';
  }
}

/* Shared by the add and edit dialogs. Returns the first problem, or '' when the board is valid.
 * skipIndex is the board being edited, so it does not count as its own duplicate. */
export function boardError(boards, { company, ats, board, careersUrl }, skipIndex = -1) {
  if (!company || !board) return 'Company and board identifier are required.';
  if (boards.some((item, i) => i !== skipIndex && item.ats === ats && item.board.toLowerCase() === board.toLowerCase())) return 'This board is already configured.';
  if (ats === 'gupy' && !/^\d+$/.test(board)) return 'Gupy requires a numeric company ID.';
  if (ats === 'manual' && !/^https:\/\//i.test(board)) return 'For manual sources, enter a full HTTPS careers or search URL.';
  if (careersUrl && !/^https:\/\//i.test(careersUrl)) return 'Careers page must be a full HTTPS URL.';
  return '';
}

export function inspectBoardPayload(ats, data) {
  const envelopes = {
    greenhouse: ['jobs'],
    ashby: ['jobs'],
    lever: [],
    workable: ['jobs'],
    smartrecruiters: ['content'],
    recruitee: ['offers'],
    gupy: ['data']
  };
  if (!Object.hasOwn(envelopes, ats)) return { valid: false, count: 0, reason: 'Unsupported ATS' };
  const path = envelopes[ats];
  const rows = path.length ? data?.[path[0]] : data;
  if (!Array.isArray(rows)) return { valid: false, count: 0, reason: path.length ? `Expected an array at $.${path[0]}` : 'Expected a JSON array' };
  const usable = rows.filter(job => {
    switch (ats) {
      case 'greenhouse': return Boolean(job?.title && job?.absolute_url);
      case 'ashby': return Boolean(job?.title && job?.jobUrl);
      case 'lever': return Boolean(job?.text && job?.hostedUrl);
      case 'workable': return Boolean(job?.title && (job?.url || job?.shortlink));
      case 'smartrecruiters': return Boolean(job?.name && job?.id);
      case 'recruitee': return Boolean(job?.title && (job?.careers_url || job?.slug));
      case 'gupy': return Boolean(job?.name && (job?.jobUrl || job?.url));
      default: return false;
    }
  });
  return { valid: true, count: rows.length, usable: usable.length, reason: rows.length && !usable.length ? 'Rows returned, but no recognizable title + job URL pairs' : null };
}
