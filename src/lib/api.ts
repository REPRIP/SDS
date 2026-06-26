import { mockApi } from './mockData';
import type { Case, GraphData, UserProfile, DailyActivity, CaseAttempt, Answer } from './types';

const USE_MOCK = true;

async function fetchAPI(path: string, options: RequestInit = {}): Promise<any> {
  if (USE_MOCK) {
    return mockFetch(path, options);
  }
  const token = localStorage.getItem('clerk_token');
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: {
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      'Content-Type': 'application/json'
    }
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

async function mockFetch(path: string, options: RequestInit = {}): Promise<any> {
  const method = options.method || 'GET';
  const body = options.body ? JSON.parse(options.body as string) : null;

  if (path === '/cases' && method === 'GET') return mockApi.getCases();
  if (path.startsWith('/case/') && method === 'GET') return mockApi.getCase(path.split('/case/')[1]);
  if (path === '/graph') return mockApi.getGraphData();
  if (path === '/progress') return mockApi.getUserProfile();
  if (path === '/activity') return mockApi.getActivity();
  if (path === '/attempts') return mockApi.getAttempts();
  if (path === '/attempt/start') return mockApi.startAttempt(body?.case_id);
  if (path === '/attempt/complete') return mockApi.completeAttempt(body?.attempt_id, body?.answers, body?.time_spent_ms, body?.hints_used);

  return { error: 'Not found' };
}

export const api = {
  getCases: (difficulty?: string) => fetchAPI(difficulty ? `/cases?difficulty=${difficulty}` : '/cases') as Promise<Case[]>,
  getCase: (slug: string) => fetchAPI(`/case/${slug}`) as Promise<Case>,
  getGraphData: () => fetchAPI('/graph') as Promise<GraphData>,
  getProfile: () => fetchAPI('/progress') as Promise<UserProfile>,
  getActivity: () => fetchAPI('/activity') as Promise<DailyActivity[]>,
  getAttempts: () => fetchAPI('/attempts') as Promise<CaseAttempt[]>,
  startAttempt: (caseId: string) => fetchAPI('/attempt/start', { method: 'POST', body: JSON.stringify({ case_id: caseId }) }) as Promise<CaseAttempt>,
  completeAttempt: (attemptId: string, answers: Answer[], timeMs: number, hintsUsed: number) =>
    fetchAPI('/attempt/complete', { method: 'POST', body: JSON.stringify({ attempt_id: attemptId, answers, time_spent_ms: timeMs, hints_used: hintsUsed }) })
};
