import type { Case, Concept, GraphData, UserProfile, DailyActivity, CaseAttempt, Answer } from './types';

const CASES: Case[] = [
  {
    id: 'case-001',
    slug: 'payment-latency-043',
    title: 'Payment Latency Spike',
    difficulty: 'beginner',
    estimated_min: 12,
    concept_ids: ['database-indexes', 'query-optimization', 'connection-pooling'],
    scenario: {
      metadata: { total_steps: 4, max_xp: 150 },
      nodes: {
        start: {
          type: 'scenario',
          narrative: 'Payment endpoint p99 latency spiked from 42ms to 840ms. 12% of checkout requests are timing out across all regions. Customer complaints are flooding in.',
          next: 'step1'
        },
        step1: {
          type: 'decision',
          prompt: 'Choose the first thing to investigate:',
          hints: [
            { level: 1, text: 'Check if the issue is specific to one service or system-wide.' },
            { level: 2, text: 'Look at database metrics first — queries are the most common bottleneck.' }
          ],
          choices: [
            { id: 'db', label: 'Database locks', next: 'obs1', correct_for: ['database-indexes'] },
            { id: 'redis', label: 'Redis cache', next: 'obs1', correct_for: [] },
            { id: 'lb', label: 'Load Balancer', next: 'obs1', correct_for: [] },
            { id: 'gw', label: 'API Gateway', next: 'obs1', correct_for: [] }
          ]
        },
        obs1: {
          type: 'observation',
          narrative: 'PostgreSQL shows high lock contention on the payments table. Replication lag is 340ms — each replica has its own lock queue creating cascading delays.',
          dashboard: '┌─ PostgreSQL Metrics ─────────────┐\n│ Active Locks:    847 (crit: >200) │\n│ Replication Lag: 340ms            │\n│ QPS:            12,400            │\n│ Avg Query Time:  840ms            │\n└───────────────────────────────────┘',
          next: 'step2'
        },
        step2: {
          type: 'decision',
          prompt: 'How should we address the lock contention?',
          hints: [
            { level: 1, text: 'Think about transaction isolation levels and connection management.' },
            { level: 2, text: 'Consider both the lock scope AND the connection pool size.' }
          ],
          choices: [
            { id: 'isolation', label: 'Reduce isolation level + pool tuning', next: 'obs2', correct_for: ['database-indexes', 'query-optimization'] },
            { id: 'kill', label: 'Kill long-running queries', next: 'obs2', correct_for: [] },
            { id: 'scale', label: 'Add more replicas', next: 'obs2', correct_for: [] },
            { id: 'cache', label: 'Cache payment reads', next: 'obs2', correct_for: ['connection-pooling'] }
          ]
        },
        obs2: {
          type: 'observation',
          narrative: 'Reducing from SERIALIZABLE to READ COMMITTED eliminated the lock queue. Connection pool tuning from 10→50 connections absorbed the burst. Latency dropping rapidly.',
          dashboard: '┌─ Recovery Progress ───────────────┐\n│ Lock Contention: 847 → 23         │\n│ Replication Lag: 340ms → 12ms     │\n│ P99 Latency:    840ms → 89ms      │\n│ Timeout Rate:   12% → 0.3%        │\n└───────────────────────────────────┘',
          next: 'final'
        },
        final: {
          type: 'resolution',
          narrative: 'Incident resolved in 14 minutes. The root cause was SERIALIZABLE isolation on high-throughput payment writes creating excessive lock queues. The fix: READ COMMITTED + connection pool scaling.',
          concepts_taught: ['database-indexes', 'query-optimization', 'connection-pooling'],
          xp_earned: 150
        }
      }
    }
  },
  {
    id: 'case-002',
    slug: '502-gateway-timeout',
    title: '502 Gateway Timeout',
    difficulty: 'beginner',
    estimated_min: 10,
    concept_ids: ['load-balancing', 'reverse-proxy', 'health-checks'],
    scenario: {
      metadata: { total_steps: 3, max_xp: 120 },
      nodes: {
        start: {
          type: 'scenario',
          narrative: 'Users report intermittent 502 errors during peak traffic. The error rate fluctuates between 2-8% and seems to correlate with traffic spikes.',
          next: 'step1'
        },
        step1: {
          type: 'decision',
          prompt: 'What is the most likely cause?',
          hints: [
            { level: 1, text: '502 means the upstream server returned an invalid response.' },
            { level: 2, text: 'Check if all backend instances are healthy and responding within timeout.' }
          ],
          choices: [
            { id: 'backend', label: 'Backend instance crash', next: 'obs1', correct_for: ['health-checks'] },
            { id: 'timeout', label: 'Upstream timeout misconfiguration', next: 'obs1', correct_for: ['reverse-proxy', 'load-balancing'] },
            { id: 'dns', label: 'DNS resolution failure', next: 'obs1', correct_for: [] },
            { id: 'tls', label: 'TLS handshake failure', next: 'obs1', correct_for: [] }
          ]
        },
        obs1: {
          type: 'observation',
          narrative: 'NGINX upstream timeout was set to 5s, but 30% of requests take 6-8s due to a new feature. Backend instances are healthy but NGINX gives up before they respond.',
          dashboard: '┌─ NGINX Upstream Status ───────────┐\n│ Healthy:  8/8 backends             │\n│ Timeout:  5s (config)              │\n│ P95:      6.2s                     │\n│ 502 Rate: 4.7%                     │\n└───────────────────────────────────┘',
          next: 'step2'
        },
        step2: {
          type: 'decision',
          prompt: 'What is the correct fix?',
          hints: [
            { level: 1, text: 'Increasing timeout alone is a band-aid. Consider the architecture.' },
            { level: 2, text: 'Circuit breakers prevent cascade failures when backends are slow.' }
          ],
          choices: [
            { id: 'circuit', label: 'Circuit breaker + increased timeout', next: 'final', correct_for: ['load-balancing', 'reverse-proxy', 'health-checks'] },
            { id: 'increase', label: 'Just increase timeout to 30s', next: 'final', correct_for: [] },
            { id: 'retry', label: 'Enable aggressive retries', next: 'final', correct_for: [] },
            { id: 'scale-out', label: 'Auto-scale backends', next: 'final', correct_for: [] }
          ]
        },
        final: {
          type: 'resolution',
          narrative: 'Implemented circuit breaker with 10s timeout and fallback response. Also optimized the slow endpoint from 8s to 2s. 502 rate dropped to 0%.',
          concepts_taught: ['load-balancing', 'reverse-proxy', 'health-checks'],
          xp_earned: 120
        }
      }
    }
  },
  {
    id: 'case-003',
    slug: 'memory-leak-staging',
    title: 'Memory Leak in Staging',
    difficulty: 'beginner',
    estimated_min: 15,
    concept_ids: ['container-limits', 'garbage-collection', 'heap-analysis'],
    scenario: {
      metadata: { total_steps: 3, max_xp: 130 },
      nodes: {
        start: {
          type: 'scenario',
          narrative: 'Staging environment pods are OOM-killed every ~45 minutes. Memory usage grows linearly from 256MB to 512MB (the container limit) then crashes.',
          next: 'step1'
        },
        step1: {
          type: 'decision',
          prompt: 'Where should you look first?',
          hints: [
            { level: 1, text: 'Linear growth suggests a leak, not a spike.' },
            { level: 2, text: 'Heap dumps can show what objects are accumulating.' }
          ],
          choices: [
            { id: 'heap', label: 'Take heap dump and analyze', next: 'obs1', correct_for: ['heap-analysis', 'garbage-collection'] },
            { id: 'increase', label: 'Increase memory limit to 1GB', next: 'obs1', correct_for: ['container-limits'] },
            { id: 'restart', label: 'Add auto-restart on OOM', next: 'obs1', correct_for: [] },
            { id: 'logs', label: 'Check application logs', next: 'obs1', correct_for: [] }
          ]
        },
        obs1: {
          type: 'observation',
          narrative: 'Heap dump reveals growing WebSocket connection objects that are never closed. Each connection adds ~2MB of retained memory, and connections leak on client disconnect.',
          dashboard: '┌─ Heap Analysis ───────────────────┐\n│ Total Objects:  847,293           │\n│ WebSocketConn:  12,847 (leaked)   │\n│ Retained:       25.6GB (virtual)  │\n│ Growth Rate:    ~2MB/min          │\n└───────────────────────────────────┘',
          next: 'step2'
        },
        step2: {
          type: 'decision',
          prompt: 'How to fix the leak?',
          hints: [
            { level: 1, text: 'The connections need proper cleanup on disconnect events.' },
            { level: 2, text: 'Add both fix AND monitoring to prevent recurrence.' }
          ],
          choices: [
            { id: 'cleanup', label: 'Fix close handler + add metrics', next: 'final', correct_for: ['garbage-collection', 'heap-analysis'] },
            { id: 'gc', label: 'Force GC every 30 seconds', next: 'final', correct_for: [] },
            { id: 'limit', label: 'Limit concurrent connections', next: 'final', correct_for: ['container-limits'] },
            { id: 'ignore', label: 'Skip staging, test in prod', next: 'final', correct_for: [] }
          ]
        },
        final: {
          type: 'resolution',
          narrative: 'Fixed the WebSocket cleanup handler and added connection count metrics. Memory now stabilizes at 180MB. Pod restarts: zero in 72 hours.',
          concepts_taught: ['container-limits', 'garbage-collection', 'heap-analysis'],
          xp_earned: 130
        }
      }
    }
  },
  {
    id: 'case-004',
    slug: 'cache-stampede',
    title: 'Cache Stampede',
    difficulty: 'intermediate',
    estimated_min: 14,
    concept_ids: ['caching-strategy', 'ttl-management', 'thundering-herd'],
    scenario: {
      metadata: { total_steps: 3, max_xp: 140 },
      nodes: {
        start: {
          type: 'scenario',
          narrative: 'After a Redis restart, the database is overwhelmed with 50K QPS (normal: 2K). All cached data expired simultaneously and every request is rebuilding the cache.',
          next: 'step1'
        },
        step1: {
          type: 'decision',
          prompt: 'Immediate action to stop the stampede?',
          hints: [
            { level: 1, text: 'You need to shed load immediately before fixing the root cause.' },
            { level: 2, text: 'Rate limiting + stale cache serving can buy time.' }
          ],
          choices: [
            { id: 'rate', label: 'Rate limit + serve stale cache', next: 'obs1', correct_for: ['caching-strategy', 'thundering-herd'] },
            { id: 'flush', label: 'Flush all cache keys', next: 'obs1', correct_for: [] },
            { id: 'scale-db', label: 'Scale database vertically', next: 'obs1', correct_for: [] },
            { id: 'restart-redis', label: 'Restart Redis again', next: 'obs1', correct_for: [] }
          ]
        },
        obs1: {
          type: 'observation',
          narrative: 'Rate limiting brought DB load from 50K to 8K QPS. Stale cache serving provided degraded but functional responses. But the underlying issue remains.',
          dashboard: '┌─ Post-Mitigation ─────────────────┐\n│ DB QPS:      50K → 8K             │\n│ Error Rate:  34% → 2%             │\n│ P99:         4.2s → 890ms         │\n│ Stale Hit:   60% of requests      │\n└───────────────────────────────────┘',
          next: 'step2'
        },
        step2: {
          type: 'decision',
          prompt: 'Permanent fix to prevent recurrence?',
          hints: [
            { level: 1, text: 'Jitter in TTLs prevents simultaneous expiration.' },
            { level: 2, text: 'Locking ensures only one process rebuilds a cache key.' }
          ],
          choices: [
            { id: 'jitter', label: 'Jittered TTLs + cache lock', next: 'final', correct_for: ['caching-strategy', 'ttl-management', 'thundering-herd'] },
            { id: 'long-ttl', label: 'Set TTL to 24 hours', next: 'final', correct_for: [] },
            { id: 'prewarm', label: 'Pre-warm cache on deploy', next: 'final', correct_for: [] },
            { id: 'no-cache', label: 'Disable caching entirely', next: 'final', correct_for: [] }
          ]
        },
        final: {
          type: 'resolution',
          narrative: 'Implemented jittered TTLs (±20% randomness) and distributed cache locks. Future Redis restarts will cause gradual, staggered cache rebuilding instead of stampedes.',
          concepts_taught: ['caching-strategy', 'ttl-management', 'thundering-herd'],
          xp_earned: 140
        }
      }
    }
  },
  {
    id: 'case-005',
    slug: 'split-brain',
    title: 'Split Brain in HA Cluster',
    difficulty: 'intermediate',
    estimated_min: 18,
    concept_ids: ['cap-theorem', 'consensus', 'leader-election'],
    scenario: {
      metadata: { total_steps: 3, max_xp: 160 },
      nodes: {
        start: {
          type: 'scenario',
          narrative: 'Two database nodes both believe they are the primary. Writes are happening on both sides, causing data divergence. Users report seeing different data depending on which node they hit.',
          next: 'step1'
        },
        step1: {
          type: 'decision',
          prompt: 'What caused the split brain?',
          hints: [
            { level: 1, text: 'Network partition between nodes is the classic cause.' },
            { level: 2, text: 'Check the quorum configuration and fencing mechanism.' }
          ],
          choices: [
            { id: 'network', label: 'Network partition + no fencing', next: 'obs1', correct_for: ['cap-theorem', 'consensus'] },
            { id: 'config', label: 'Misconfigured quorum', next: 'obs1', correct_for: ['leader-election'] },
            { id: 'clock', label: 'Clock skew between nodes', next: 'obs1', correct_for: [] },
            { id: 'bug', label: 'Software bug in failover', next: 'obs1', correct_for: [] }
          ]
        },
        obs1: {
          type: 'observation',
          narrative: 'Network partition lasted 45 seconds. Without proper fencing (STONITH), both nodes promoted themselves. No consensus protocol was in place — just heartbeat-based failover.',
          dashboard: '┌─ Cluster State ───────────────────┐\n│ Node A: PRIMARY (term 12)         │\n│ Node B: PRIMARY (term 13)         │\n│ Partition: 45s                     │\n│ Diverged Keys: 2,847              │\n│ No fencing token configured       │\n└───────────────────────────────────┘',
          next: 'step2'
        },
        step2: {
          type: 'decision',
          prompt: 'How to prevent split brain?',
          hints: [
            { level: 1, text: 'You need both a consensus mechanism AND a fencing mechanism.' },
            { level: 2, text: 'Raft/Paxos for consensus, STONITH for fencing.' }
          ],
          choices: [
            { id: 'raft', label: 'Raft consensus + STONITH fencing', next: 'final', correct_for: ['cap-theorem', 'consensus', 'leader-election'] },
            { id: 'stronger-hb', label: 'Faster heartbeat intervals', next: 'final', correct_for: [] },
            { id: 'manual', label: 'Manual failover only', next: 'final', correct_for: [] },
            { id: 'single', label: 'Run single-node (no HA)', next: 'final', correct_for: [] }
          ]
        },
        final: {
          type: 'resolution',
          narrative: 'Implemented Raft consensus with 3-node quorum and STONITH fencing. Data divergence is now impossible — only the majority partition can accept writes.',
          concepts_taught: ['cap-theorem', 'consensus', 'leader-election'],
          xp_earned: 160
        }
      }
    }
  },
  {
    id: 'case-006',
    slug: 'cascading-failure',
    title: 'Cascading Microservice Failure',
    difficulty: 'intermediate',
    estimated_min: 16,
    concept_ids: ['circuit-breaker', 'bulkhead', 'graceful-degradation'],
    scenario: {
      metadata: { total_steps: 3, max_xp: 150 },
      nodes: {
        start: {
          type: 'scenario',
          narrative: 'The recommendation service is slow (3s response). This is causing the product page service to exhaust its thread pool, which cascades to the checkout service. 40% of all requests are failing.',
          next: 'step1'
        },
        step1: {
          type: 'decision',
          prompt: 'First priority to stop the cascade?',
          hints: [
            { level: 1, text: 'You need to isolate the failing service from the rest.' },
            { level: 2, text: 'Circuit breakers stop calls to failing services.' }
          ],
          choices: [
            { id: 'circuit', label: 'Trip circuit breaker on recommendations', next: 'obs1', correct_for: ['circuit-breaker'] },
            { id: 'scale', label: 'Scale up all services', next: 'obs1', correct_for: [] },
            { id: 'restart', label: 'Restart everything', next: 'obs1', correct_for: [] },
            { id: 'timeout', label: 'Lower all timeouts to 1s', next: 'obs1', correct_for: [] }
          ]
        },
        obs1: {
          type: 'observation',
          narrative: 'Circuit breaker tripped — product page now returns cached recommendations. Checkout service recovered immediately. But the product page still has no live recommendations.',
          dashboard: '┌─ Service Health ──────────────────┐\n│ Recommendations: OPEN (failing)   │\n│ Product Page:    DEGRADED (cached)│\n│ Checkout:        HEALTHY          │\n│ Failure Rate:    40% → 3%         │\n└───────────────────────────────────┘',
          next: 'step2'
        },
        step2: {
          type: 'decision',
          prompt: 'How to make the system more resilient long-term?',
          hints: [
            { level: 1, text: 'Bulkheads isolate failure domains. Fallbacks provide degraded service.' },
            { level: 2, text: 'Each service should have its own thread pool and a fallback strategy.' }
          ],
          choices: [
            { id: 'bulkhead', label: 'Bulkheads + fallback + retry budget', next: 'final', correct_for: ['circuit-breaker', 'bulkhead', 'graceful-degradation'] },
            { id: 'timeout-all', label: 'Set all timeouts to 500ms', next: 'final', correct_for: [] },
            { id: 'sync', label: 'Make everything synchronous', next: 'final', correct_for: [] },
            { id: 'monolith', label: 'Merge services into monolith', next: 'final', correct_for: [] }
          ]
        },
        final: {
          type: 'resolution',
          narrative: 'Implemented bulkhead pattern with dedicated thread pools per dependency. Circuit breakers with half-open probes. Fallback to cached/stale data. System survived 3 subsequent recommendation outages with zero cascade.',
          concepts_taught: ['circuit-breaker', 'bulkhead', 'graceful-degradation'],
          xp_earned: 150
        }
      }
    }
  }
];

const CONCEPTS: Concept[] = [
  { id: 'database-indexes', name: 'Database Indexes', category: 'databases', difficulty: 'beginner', description: 'B-tree, hash, and composite indexes for query optimization', icon: '' },
  { id: 'query-optimization', name: 'Query Optimization', category: 'databases', difficulty: 'beginner', description: 'EXPLAIN plans, query rewriting, and N+1 detection', icon: '' },
  { id: 'connection-pooling', name: 'Connection Pooling', category: 'databases', difficulty: 'beginner', description: 'PgBouncer, pool sizing, and connection lifecycle', icon: '' },
  { id: 'load-balancing', name: 'Load Balancing', category: 'networking', difficulty: 'beginner', description: 'Round-robin, least-connections, and health-based routing', icon: '' },
  { id: 'reverse-proxy', name: 'Reverse Proxy', category: 'networking', difficulty: 'beginner', description: 'NGINX, HAProxy, and request routing', icon: '' },
  { id: 'health-checks', name: 'Health Checks', category: 'devops', difficulty: 'beginner', description: 'Liveness, readiness, and startup probes', icon: '' },
  { id: 'container-limits', name: 'Container Limits', category: 'devops', difficulty: 'beginner', description: 'CPU/memory limits, OOM kills, and resource requests', icon: '' },
  { id: 'garbage-collection', name: 'Garbage Collection', category: 'databases', difficulty: 'intermediate', description: 'Generational GC, tuning, and leak detection', icon: '' },
  { id: 'heap-analysis', name: 'Heap Analysis', category: 'databases', difficulty: 'intermediate', description: 'Memory profiling, dominator trees, and leak paths', icon: '' },
  { id: 'caching-strategy', name: 'Caching Strategy', category: 'caching', difficulty: 'intermediate', description: 'Cache-aside, write-through, and invalidation patterns', icon: '' },
  { id: 'ttl-management', name: 'TTL Management', category: 'caching', difficulty: 'intermediate', description: 'Expiration policies, jitter, and stale-while-revalidate', icon: '' },
  { id: 'thundering-herd', name: 'Thundering Herd', category: 'caching', difficulty: 'intermediate', description: 'Stampede prevention, locks, and request coalescing', icon: '' },
  { id: 'cap-theorem', name: 'CAP Theorem', category: 'databases', difficulty: 'advanced', description: 'Consistency, availability, and partition tolerance trade-offs', icon: '' },
  { id: 'consensus', name: 'Consensus Protocols', category: 'databases', difficulty: 'advanced', description: 'Raft, Paxos, and leader election', icon: '' },
  { id: 'leader-election', name: 'Leader Election', category: 'databases', difficulty: 'advanced', description: 'ZooKeeper, etcd, and distributed locks', icon: '' },
  { id: 'circuit-breaker', name: 'Circuit Breaker', category: 'networking', difficulty: 'intermediate', description: 'Failure detection, half-open state, and fallbacks', icon: '' },
  { id: 'bulkhead', name: 'Bulkhead Pattern', category: 'networking', difficulty: 'intermediate', description: 'Isolation of failure domains and resource partitioning', icon: '' },
  { id: 'graceful-degradation', name: 'Graceful Degradation', category: 'networking', difficulty: 'intermediate', description: 'Fallbacks, cached responses, and reduced functionality', icon: '' }
];

const CONCEPT_EDGES = [
  { source: 'database-indexes', target: 'query-optimization' },
  { source: 'query-optimization', target: 'connection-pooling' },
  { source: 'load-balancing', target: 'reverse-proxy' },
  { source: 'reverse-proxy', target: 'health-checks' },
  { source: 'container-limits', target: 'garbage-collection' },
  { source: 'garbage-collection', target: 'heap-analysis' },
  { source: 'caching-strategy', target: 'ttl-management' },
  { source: 'ttl-management', target: 'thundering-herd' },
  { source: 'database-indexes', target: 'cap-theorem' },
  { source: 'cap-theorem', target: 'consensus' },
  { source: 'consensus', target: 'leader-election' },
  { source: 'load-balancing', target: 'circuit-breaker' },
  { source: 'circuit-breaker', target: 'bulkhead' },
  { source: 'bulkhead', target: 'graceful-degradation' },
  { source: 'caching-strategy', target: 'circuit-breaker' }
];

const MOCK_USER: UserProfile = {
  id: 'user-demo',
  display_name: 'Engineer',
  difficulty: 'beginner',
  streak_days: 7,
  xp_total: 840,
  streak_freeze: 1
};

function generateActivity(): DailyActivity[] {
  const days: DailyActivity[] = [];
  const now = new Date();
  for (let i = 89; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    const active = Math.random() > 0.4;
    days.push({
      activity_date: dateStr,
      cases_solved: active ? Math.floor(Math.random() * 3) + 1 : 0,
      xp_earned: active ? Math.floor(Math.random() * 150) + 30 : 0,
      streak: active ? Math.max(1, 7 - Math.floor(i / 7)) : 0
    });
  }
  return days;
}

const MOCK_ATTEMPTS: CaseAttempt[] = [
  { id: 'att-1', case_id: 'case-001', started_at: '2025-06-20T10:00:00Z', completed_at: '2025-06-20T10:14:00Z', score: 0.75, xp_earned: 112, time_spent_ms: 840000, answers: [], hints_used: 1 },
  { id: 'att-2', case_id: 'case-002', started_at: '2025-06-21T14:00:00Z', completed_at: '2025-06-21T14:12:00Z', score: 1.0, xp_earned: 120, time_spent_ms: 720000, answers: [], hints_used: 0 },
  { id: 'att-3', case_id: 'case-003', started_at: '2025-06-22T09:00:00Z', completed_at: '2025-06-22T09:18:00Z', score: 0.5, xp_earned: 65, time_spent_ms: 1080000, answers: [], hints_used: 2 }
];

// Simulated API delay
const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

export const mockApi = {
  async getCases(difficulty?: string): Promise<Case[]> {
    await delay(300);
    if (difficulty) return CASES.filter(c => c.difficulty === difficulty);
    return CASES;
  },

  async getCase(slug: string): Promise<Case | undefined> {
    await delay(200);
    return CASES.find(c => c.slug === slug);
  },

  async getGraphData(): Promise<GraphData> {
    await delay(400);
    const masteryMap: Record<string, number> = {
      'database-indexes': 0.85,
      'query-optimization': 0.72,
      'connection-pooling': 0.60,
      'load-balancing': 0.45,
      'reverse-proxy': 0.38,
      'health-checks': 0.90,
      'container-limits': 0.55,
      'garbage-collection': 0.30,
      'heap-analysis': 0.15,
      'caching-strategy': 0.65,
      'ttl-management': 0.40,
      'thundering-herd': 0.10,
      'cap-theorem': 0.20,
      'consensus': 0.05,
      'leader-election': 0.0,
      'circuit-breaker': 0.50,
      'bulkhead': 0.25,
      'graceful-degradation': 0.12
    };
    return {
      nodes: CONCEPTS.map(c => ({ ...c, mastery: masteryMap[c.id] || 0 })),
      edges: CONCEPT_EDGES
    };
  },

  async getUserProfile(): Promise<UserProfile> {
    await delay(150);
    return MOCK_USER;
  },

  async getActivity(): Promise<DailyActivity[]> {
    await delay(250);
    return generateActivity();
  },

  async getAttempts(): Promise<CaseAttempt[]> {
    await delay(200);
    return MOCK_ATTEMPTS;
  },

  async startAttempt(_caseId: string): Promise<CaseAttempt> {
    await delay(200);
    return {
      id: 'att-new-' + Date.now(),
      case_id: _caseId,
      started_at: new Date().toISOString(),
      xp_earned: 0,
      answers: [],
      hints_used: 0
    };
  },

  async completeAttempt(_attemptId: string, answers: Answer[], _timeMs: number, _hintsUsed: number) {
    await delay(400);
    const correct = answers.filter(a => a.correct).length;
    const score = answers.length > 0 ? correct / answers.length : 0;
    const xpEarned = Math.round(150 * score);
    return { xp_earned: xpEarned, score, streak: 7 };
  }
};


