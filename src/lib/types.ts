export interface Hint {
  level: number;
  text: string;
}

export interface Choice {
  id: string;
  label: string;
  next: string;
  correct_for: string[];
}

export interface ScenarioNode {
  type: 'scenario' | 'decision' | 'observation' | 'resolution';
  narrative?: string;
  prompt?: string;
  hints?: Hint[];
  choices?: Choice[];
  next?: string;
  dashboard?: string;
  concepts_taught?: string[];
  xp_earned?: number;
}

export interface Scenario {
  nodes: Record<string, ScenarioNode>;
  metadata: { total_steps: number; max_xp: number };
}

export interface Case {
  id: string;
  slug: string;
  title: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  scenario: Scenario;
  concept_ids: string[];
  estimated_min: number;
}

export interface Concept {
  id: string;
  name: string;
  category: string;
  difficulty: string;
  description: string;
  icon: string;
  mastery?: number;
}

export interface ConceptEdge {
  source: string;
  target: string;
}

export interface GraphData {
  nodes: Concept[];
  edges: ConceptEdge[];
}

export interface Answer {
  node_id: string;
  choice_id: string;
  correct: boolean;
  time_ms: number;
}

export interface UserProfile {
  id: string;
  display_name: string;
  difficulty: string;
  streak_days: number;
  xp_total: number;
  streak_freeze: number;
}

export interface DailyActivity {
  activity_date: string;
  cases_solved: number;
  xp_earned: number;
  streak: number;
}

export interface CaseAttempt {
  id: string;
  case_id: string;
  started_at: string;
  completed_at?: string;
  score?: number;
  xp_earned: number;
  time_spent_ms?: number;
  answers: Answer[];
  hints_used: number;
}
