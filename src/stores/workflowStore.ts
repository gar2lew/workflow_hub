import { create } from 'zustand';
import type { Workflow, WorkflowNode, WorkflowEdge, ExecutionRun, GovernanceReport, CodeOutput } from '../types';

interface WorkflowState {
  workflows: Workflow[];
  currentWorkflow: Workflow | null;
  executionHistory: ExecutionRun[];
  currentExecution: ExecutionRun | null;
  governanceReport: GovernanceReport | null;
  codeOutputs: CodeOutput[];
  selectedNodes: string[];
  history: { nodes: WorkflowNode[]; edges: WorkflowEdge[] }[];
  historyIndex: number;
  addNode: (node: WorkflowNode) => void;
  updateNode: (id: string, data: Partial<WorkflowNode['data']>) => void;
  removeNode: (id: string) => void;
  addEdge: (edge: WorkflowEdge) => void;
  removeEdge: (id: string) => void;
  setNodes: (nodes: WorkflowNode[]) => void;
  setEdges: (edges: WorkflowEdge[]) => void;
  selectNodes: (ids: string[]) => void;
  loadWorkflow: (workflow: Workflow) => void;
  saveWorkflow: () => void;
  undo: () => void;
  redo: () => void;
  pushHistory: () => void;
  setGovernanceReport: (report: GovernanceReport | null) => void;
  setCodeOutputs: (outputs: CodeOutput[]) => void;
  startExecution: (run: ExecutionRun) => void;
  updateExecution: (run: ExecutionRun) => void;
  setWorkflows: (workflows: Workflow[]) => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  workflows: [],
  currentWorkflow: null,
  executionHistory: [],
  currentExecution: null,
  governanceReport: null,
  codeOutputs: [],
  selectedNodes: [],
  history: [],
  historyIndex: -1,
  addNode: (node) => {
    const w = get().currentWorkflow;
    if (!w) return;
    get().pushHistory();
    set({ currentWorkflow: { ...w, nodes: [...w.nodes, node] } });
  },
  updateNode: (id, data) => {
    const w = get().currentWorkflow;
    if (!w) return;
    set({
      currentWorkflow: {
        ...w,
        nodes: w.nodes.map((n) => (n.id === id ? { ...n, data: { ...n.data, ...data } } : n)),
      },
    });
  },
  removeNode: (id) => {
    const w = get().currentWorkflow;
    if (!w) return;
    get().pushHistory();
    set({
      currentWorkflow: {
        ...w,
        nodes: w.nodes.filter((n) => n.id !== id),
        edges: w.edges.filter((e) => e.source !== id && e.target !== id),
      },
    });
  },
  addEdge: (edge) => {
    const w = get().currentWorkflow;
    if (!w) return;
    get().pushHistory();
    set({ currentWorkflow: { ...w, edges: [...w.edges, edge] } });
  },
  removeEdge: (id) => {
    const w = get().currentWorkflow;
    if (!w) return;
    get().pushHistory();
    set({ currentWorkflow: { ...w, edges: w.edges.filter((e) => e.id !== id) } });
  },
  setNodes: (nodes) => {
    const w = get().currentWorkflow;
    if (!w) return;
    set({ currentWorkflow: { ...w, nodes } });
  },
  setEdges: (edges) => {
    const w = get().currentWorkflow;
    if (!w) return;
    set({ currentWorkflow: { ...w, edges } });
  },
  selectNodes: (ids) => set({ selectedNodes: ids }),
  loadWorkflow: (workflow) => {
    set({ currentWorkflow: workflow, history: [], historyIndex: -1 });
    get().pushHistory();
  },
  saveWorkflow: () => {
    const w = get().currentWorkflow;
    if (!w) return;
    set((s) => ({
      workflows: s.workflows.map((wf) => (wf.id === w.id ? { ...w, updatedAt: new Date().toISOString(), version: w.version + 1 } : wf)),
    }));
  },
  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const state = history[newIndex];
      set({
        historyIndex: newIndex,
        currentWorkflow: get().currentWorkflow ? { ...get().currentWorkflow!, nodes: state.nodes, edges: state.edges } : null,
      });
    }
  },
  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      const state = history[newIndex];
      set({
        historyIndex: newIndex,
        currentWorkflow: get().currentWorkflow ? { ...get().currentWorkflow!, nodes: state.nodes, edges: state.edges } : null,
      });
    }
  },
  pushHistory: () => {
    const w = get().currentWorkflow;
    if (!w) return;
    const { history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push({ nodes: [...w.nodes], edges: [...w.edges] });
    set({ history: newHistory, historyIndex: newHistory.length - 1 });
  },
  setGovernanceReport: (report) => set({ governanceReport: report }),
  setCodeOutputs: (outputs) => set({ codeOutputs: outputs }),
  startExecution: (run) => set((s) => ({ currentExecution: run, executionHistory: [run, ...s.executionHistory] })),
  updateExecution: (run) => set({ currentExecution: run }),
  setWorkflows: (workflows) => set({ workflows }),
}));
