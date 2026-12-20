export function words(value) { return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
const termPatterns = new Map();
/* Matches a term against text already passed through words(), so long text (a CV) is normalized once, not per term. */
export function hasWord(term, normalized) { let re=termPatterns.get(term); if(re===undefined){ const token=words(term).trim(); re=token?new RegExp('(^|[^a-z0-9])'+token.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+')+'([^a-z0-9]|$)','i'):null; termPatterns.set(term,re); } return re!==null&&re.test(normalized); }
export function hasTerm(term, value) { return hasWord(term, words(value)); }
export function esc(value='') { return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
export function safeHref(raw) { try { const url=new URL(String(raw||'')); return url.protocol==='https:'?url.href:'#'; } catch { return '#'; } }