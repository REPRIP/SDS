import { create } from 'zustand';
import type { UserProfile, DailyActivity, GraphData } from '../lib/types';
import { api } from '../lib/api';

interface UserState {
  profile: UserProfile | null;
  activity: DailyActivity[];
  graphData: GraphData | null;
  loading: boolean;

  loadProfile: () => Promise<void>;
  loadActivity: () => Promise<void>;
  loadGraph: () => Promise<void>;
  addXP: (amount: number) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  profile: null,
  activity: [],
  graphData: null,
  loading: false,

  loadProfile: async () => {
    set({ loading: true });
    const profile = await api.getProfile();
    set({ profile, loading: false });
  },

  loadActivity: async () => {
    const activity = await api.getActivity();
    set({ activity });
  },

  loadGraph: async () => {
    const graphData = await api.getGraphData();
    set({ graphData });
  },

  addXP: (amount: number) => {
    const { profile } = get();
    if (!profile) return;
    set({ profile: { ...profile, xp_total: profile.xp_total + amount } });
  }
}));
