export interface WorkflowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: {
    label: string;
    description?: string;
    icon?: string;
    config?: Record<string, unknown>;
    status?: 'idle' | 'running' | 'success' | 'error' | 'warning';
    agent?: string;
  };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  animated?: boolean;
  label?: string;
  type?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  tags: string[];
  category: string;
  complexity: 'Simple' | 'Moderate' | 'Complex' | 'Enterprise';
  roi?: string;
  integrations: string[];
  createdAt: string;
  updatedAt: string;
  version: number;
  isFavorite?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  color: string;
  status: 'idle' | 'thinking' | 'active' | 'warning';
  personality: string;
  lastMessage?: string;
  recommendations: Recommendation[];
}

export interface Recommendation {
  id: string;
  agentId: string;
  type: 'suggestion' | 'warning' | 'error' | 'optimization';
  message: string;
  nodeId?: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'agent';
  content: string;
  agentName?: string;
  agentColor?: string;
  timestamp: string;
  isTyping?: boolean;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  complexity: 'Simple' | 'Moderate' | 'Complex' | 'Enterprise';
  roi: string;
  integrations: string[];
  deploymentDifficulty: 'Easy' | 'Medium' | 'Hard';
  nodes: number;
  previewNodes: WorkflowNode[];
  previewEdges: WorkflowEdge[];
  tags: string[];
}

export interface ExecutionStep {
  id: string;
  nodeId: string;
  nodeName: string;
  status: 'pending' | 'running' | 'success' | 'error' | 'skipped';
  startTime?: number;
  endTime?: number;
  duration?: number;
  output?: string;
  error?: string;
}

export interface ExecutionRun {
  id: string;
  workflowId: string;
  status: 'running' | 'completed' | 'failed' | 'cancelled';
  steps: ExecutionStep[];
  startTime: number;
  endTime?: number;
  totalDuration?: number;
  costEstimate?: number;
  tokenEstimate?: number;
}

export interface GovernanceRisk {
  id: string;
  category: 'data' | 'security' | 'compliance' | 'cost' | 'reliability' | 'ai';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  nodeId?: string;
  mitigation: string;
  score: number;
}

export interface GovernanceReport {
  overallScore: number;
  risks: GovernanceRisk[];
  dataSensitivity: 'low' | 'medium' | 'high' | 'critical';
  apiExposure: number;
  credentialCount: number;
  failurePoints: number;
  complianceConcerns: string[];
  aiHallucinationRisk: number;
  estimatedCost: number;
}

export interface CodeOutput {
  language: string;
  filename: string;
  code: string;
  dependencies: string[];
  securityWarnings: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  workflows: Workflow[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'editor' | 'viewer';
  workspace: string;
}

export interface DashboardMetric {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  unit?: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  source: string;
  workflowId?: string;
}

export type View =
  | 'landing'
  | 'auth'
  | 'canvas'
  | 'templates'
  | 'governance'
  | 'analytics'
  | 'documentation'
  | 'settings'
  | 'agents'
  | 'simulation'
  | 'codegen'
  | 'projects';
