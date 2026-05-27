import { create } from 'zustand';
import type { View, ChatMessage, Agent, Template, Project, LogEntry } from '../types';

interface AppState {
  currentView: View;
  previousView: View | null;
  sidebarOpen: boolean;
  rightPanelOpen: boolean;
  rightPanelTab: 'chat' | 'agents' | 'properties' | 'logs';
  commandPaletteOpen: boolean;
  isLoading: boolean;
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  chatMessages: ChatMessage[];
  agents: Agent[];
  templates: Template[];
  projects: Project[];
  logs: LogEntry[];
  searchQuery: string;
  simulationMode: boolean;
  simulationSpeed: number;
  activeWorkflowId: string | null;
  activeProjectId: string | null;
  showOnboarding: boolean;
  theme: 'dark';
  setView: (view: View) => void;
  goBack: () => void;
  toggleSidebar: () => void;
  toggleRightPanel: () => void;
  setRightPanelTab: (tab: 'chat' | 'agents' | 'properties' | 'logs') => void;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  addChatMessage: (msg: ChatMessage) => void;
  setToast: (toast: { message: string; type: 'success' | 'error' | 'info' } | null) => void;
  setSearchQuery: (q: string) => void;
  setSimulationMode: (v: boolean) => void;
  setSimulationSpeed: (v: number) => void;
  setActiveWorkflow: (id: string | null) => void;
  setActiveProject: (id: string | null) => void;
  addLog: (log: LogEntry) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentView: 'landing',
  previousView: null,
  sidebarOpen: true,
  rightPanelOpen: true,
  rightPanelTab: 'chat',
  commandPaletteOpen: false,
  isLoading: false,
  toast: null,
  chatMessages: [],
  agents: [],
  templates: [],
  projects: [],
  logs: [],
  searchQuery: '',
  simulationMode: false,
  simulationSpeed: 1,
  activeWorkflowId: null,
  activeProjectId: null,
  showOnboarding: true,
  theme: 'dark',
  setView: (view) => set((s) => ({ previousView: s.currentView, currentView: view })),
  goBack: () => set((s) => ({ currentView: s.previousView || 'canvas', previousView: null })),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleRightPanel: () => set((s) => ({ rightPanelOpen: !s.rightPanelOpen })),
  setRightPanelTab: (tab) => set({ rightPanelTab: tab }),
  openCommandPalette: () => set({ commandPaletteOpen: true }),
  closeCommandPalette: () => set({ commandPaletteOpen: false }),
  addChatMessage: (msg) => set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
  setToast: (toast) => set({ toast }),
  setSearchQuery: (q) => set({ searchQuery: q }),
  setSimulationMode: (v) => set({ simulationMode: v }),
  setSimulationSpeed: (v) => set({ simulationSpeed: v }),
  setActiveWorkflow: (id) => set({ activeWorkflowId: id }),
  setActiveProject: (id) => set({ activeProjectId: id }),
  addLog: (log) => set((s) => ({ logs: [log, ...s.logs].slice(0, 500) })),
}));
