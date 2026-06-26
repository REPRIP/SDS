import { create } from 'zustand';
import type { Case, Answer } from '../lib/types';
import { api } from '../lib/api';

interface CaseState {
  caseData: Case | null;
  currentNodeId: string;
  answers: Answer[];
  hintsUsed: number;
  startTime: number;
  loading: boolean;
  showResult: boolean;
  selectedChoiceId: string | null;
  currentHint: string | null;

  loadCase: (slug: string) => Promise<void>;
  makeChoice: (choiceId: string) => void;
  useHint: () => void;
  showFeedback: () => void;
  nextNode: () => void;
  complete: () => Promise<any>;
  reset: () => void;
}

export const useCaseStore = create<CaseState>((set, get) => ({
  caseData: null,
  currentNodeId: 'start',
  answers: [],
  hintsUsed: 0,
  startTime: 0,
  loading: false,
  showResult: false,
  selectedChoiceId: null,
  currentHint: null,

  loadCase: async (slug: string) => {
    set({ loading: true, caseData: null, currentNodeId: 'start', answers: [], hintsUsed: 0, showResult: false, selectedChoiceId: null, currentHint: null });
    const data = await api.getCase(slug);
    set({ caseData: data, currentNodeId: 'start', startTime: Date.now(), loading: false });
  },

  makeChoice: (choiceId: string) => {
    const { caseData, currentNodeId, answers } = get();
    if (!caseData) return;
    const node = caseData.scenario.nodes[currentNodeId];
    if (!node.choices) return;
    const choice = node.choices.find(c => c.id === choiceId);
    if (!choice) return;
    const correct = choice.correct_for.length > 0;
    set({
      answers: [...answers, { node_id: currentNodeId, choice_id: choiceId, correct, time_ms: Date.now() }],
      selectedChoiceId: choiceId,
      showResult: true
    });
  },

  useHint: () => {
    const { caseData, currentNodeId, hintsUsed } = get();
    if (!caseData) return;
    const node = caseData.scenario.nodes[currentNodeId];
    if (!node.hints || hintsUsed >= node.hints.length) return;
    set({ hintsUsed: hintsUsed + 1, currentHint: node.hints[hintsUsed].text });
  },

  showFeedback: () => {
    set({ showResult: true });
  },

  nextNode: () => {
    const { caseData, currentNodeId, selectedChoiceId } = get();
    if (!caseData || !selectedChoiceId) return;
    const node = caseData.scenario.nodes[currentNodeId];
    if (!node.choices) return;
    const choice = node.choices.find(c => c.id === selectedChoiceId);
    if (!choice) return;
    set({ currentNodeId: choice.next, showResult: false, selectedChoiceId: null, currentHint: null });
  },

  complete: async () => {
    const { answers, startTime, hintsUsed } = get();
    return api.completeAttempt('new', answers, Date.now() - startTime, hintsUsed);
  },

  reset: () => set({ caseData: null, currentNodeId: 'start', answers: [], hintsUsed: 0, showResult: false, selectedChoiceId: null, currentHint: null })
}));
