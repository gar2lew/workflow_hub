import { useCallback, useEffect, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  type Connection,
  type Node,
  Panel,
  useReactFlow,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion } from 'framer-motion';
import {
  Zap, GitBranch, Globe, Brain, Mail, Database, Clock,
  UserCheck, FileText, Code, MessageSquare, Shield,
  Container, Play, Pause, RotateCcw, Plus, MousePointer, Move
} from 'lucide-react';
import { useWorkflowStore } from '../../stores/workflowStore';
import { useAppStore } from '../../stores/appStore';
import CustomNode from './CustomNode';
import type { WorkflowNode, WorkflowEdge } from '../../types';

const nodeTypes = {
  trigger: CustomNode,
  decision: CustomNode,
  api: CustomNode,
  ai: CustomNode,
  email: CustomNode,
  database: CustomNode,
  delay: CustomNode,
  approval: CustomNode,
  file: CustomNode,
  webhook: CustomNode,
  script: CustomNode,
  slack: CustomNode,
  teams: CustomNode,
  github: CustomNode,
  docker: CustomNode,
};

const nodePalette = [
  { type: 'trigger', label: 'Trigger', icon: Zap, color: '#f97316' },
  { type: 'decision', label: 'Decision', icon: GitBranch, color: '#06b6d4' },
  { type: 'api', label: 'API Call', icon: Globe, color: '#3b82f6' },
  { type: 'ai', label: 'AI Task', icon: Brain, color: '#a855f7' },
  { type: 'email', label: 'Email', icon: Mail, color: '#ef4444' },
  { type: 'database', label: 'Database', icon: Database, color: '#22c55e' },
  { type: 'delay', label: 'Delay', icon: Clock, color: '#eab308' },
  { type: 'approval', label: 'Approval', icon: UserCheck, color: '#f97316' },
  { type: 'file', label: 'File', icon: FileText, color: '#64748b' },
  { type: 'script', label: 'Script', icon: Code, color: '#f97316' },
  { type: 'slack', label: 'Slack', icon: MessageSquare, color: '#a855f7' },
  { type: 'github', label: 'GitHub', icon: Shield, color: '#64748b' },
  { type: 'docker', label: 'Docker', icon: Container, color: '#3b82f6' },
];

export default function WorkflowCanvas() {
  const { currentWorkflow, selectNodes, pushHistory } = useWorkflowStore();
  const { simulationMode, setSimulationMode, setView } = useAppStore();
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [showPalette, setShowPalette] = useState(false);
  const [selectedTool, setSelectedTool] = useState<'select' | 'pan'>('select');
  const { fitView } = useReactFlow();

  // Sync with store
  useEffect(() => {
    if (currentWorkflow) {
      const flowNodes: Node[] = currentWorkflow.nodes.map((n: WorkflowNode) => ({
        id: n.id,
        type: n.type,
        position: n.position,
        data: n.data,
      }));
      const flowEdges: Edge[] = currentWorkflow.edges.map((e: WorkflowEdge) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        animated: e.animated,
        label: e.label,
        type: e.type,
      }));
      setNodes(flowNodes);
      setEdges(flowEdges);
      setTimeout(() => fitView({ padding: 0.2 }), 100);
    }
  }, [currentWorkflow?.id, setNodes, setEdges, fitView]);

  const onConnect = useCallback(
    (connection: Connection) => {
      pushHistory();
      setEdges((eds) => addEdge({ ...connection, animated: true }, eds));
    },
    [pushHistory, setEdges]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      selectNodes([node.id]);
    },
    [selectNodes]
  );

  const onPaneClick = useCallback(() => {
    selectNodes([]);
  }, [selectNodes]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const type = e.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const paletteItem = nodePalette.find((p) => p.type === type);
      if (!paletteItem) return;

      const rect = (e.target as HTMLElement).closest('.react-flow')?.getBoundingClientRect();
      if (!rect) return;

      const position = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };

      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: {
          label: paletteItem.label,
          description: '',
          icon: paletteItem.type,
          status: 'idle',
        },
      };

      pushHistory();
      setNodes((nds) => [...nds, newNode]);
    },
    [pushHistory, setNodes]
  );

  const minimapNodeColor = (node: Node) => {
    const colors: Record<string, string> = {
      trigger: '#f97316',
      decision: '#06b6d4',
      api: '#3b82f6',
      ai: '#a855f7',
      email: '#ef4444',
      database: '#22c55e',
      delay: '#eab308',
      approval: '#f97316',
      file: '#64748b',
      script: '#f97316',
      slack: '#a855f7',
      github: '#64748b',
      docker: '#3b82f6',
    };
    return colors[node.type || ''] || '#64748b';
  };

  return (
    <div className="h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onDragOver={onDragOver}
        onDrop={onDrop}
        nodeTypes={nodeTypes}
        fitView
        snapToGrid
        snapGrid={[15, 15]}
        attributionPosition="bottom-left"
        className="bg-bg-primary"
        selectionOnDrag={selectedTool === 'select'}
        panOnDrag={selectedTool === 'pan'}
        nodesConnectable={!simulationMode}
        nodesDraggable={!simulationMode}
        edgesFocusable={!simulationMode}
      >
        <Background color="#2a2a38" gap={20} size={1} />
        <Controls className="!bg-bg-card !border-border-default !rounded-lg !shadow-lg" />
        <MiniMap
          nodeColor={minimapNodeColor}
          maskColor="rgba(10, 10, 15, 0.7)"
          className="!bg-bg-card !border-border-default !rounded-lg"
          style={{ backgroundColor: '#0a0a0f' }}
        />

        {/* Toolbar */}
        <Panel position="top-left" className="m-4">
          <div className="glass rounded-lg p-1.5 flex items-center gap-1">
            <button
              onClick={() => setSelectedTool('select')}
              className={`p-1.5 rounded-md transition-colors ${selectedTool === 'select' ? 'bg-accent-orange/20 text-accent-orange' : 'text-text-muted hover:text-text-primary'}`}
              title="Select"
            >
              <MousePointer size={16} />
            </button>
            <button
              onClick={() => setSelectedTool('pan')}
              className={`p-1.5 rounded-md transition-colors ${selectedTool === 'pan' ? 'bg-accent-orange/20 text-accent-orange' : 'text-text-muted hover:text-text-primary'}`}
              title="Pan"
            >
              <Move size={16} />
            </button>
            <div className="w-px h-4 bg-border-subtle mx-1" />
            <button
              onClick={() => setShowPalette(!showPalette)}
              className="p-1.5 rounded-md text-text-muted hover:text-text-primary transition-colors"
              title="Add Node"
            >
              <Plus size={16} />
            </button>
          </div>
        </Panel>

        {/* Simulation Controls */}
        <Panel position="top-center" className="m-4">
          {simulationMode && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-lg px-4 py-2 flex items-center gap-3"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
                <span className="text-sm text-text-primary font-medium">Simulation Running</span>
              </div>
              <div className="w-px h-4 bg-border-subtle" />
              <button className="p-1 rounded hover:bg-bg-elevated text-text-muted hover:text-text-primary transition-colors">
                <Pause size={14} />
              </button>
              <button
                onClick={() => setSimulationMode(false)}
                className="p-1 rounded hover:bg-bg-elevated text-text-muted hover:text-text-primary transition-colors"
              >
                <RotateCcw size={14} />
              </button>
            </motion.div>
          )}
        </Panel>

        {/* Quick Actions */}
        <Panel position="bottom-center" className="m-4">
          <div className="glass rounded-lg px-3 py-2 flex items-center gap-2">
            <button
              onClick={() => setView('simulation')}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-orange/10 hover:bg-accent-orange/20 text-accent-orange rounded-md text-xs font-medium transition-colors"
            >
              <Play size={12} />
              Simulate
            </button>
            <button
              onClick={() => setView('codegen')}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-bg-elevated hover:bg-bg-secondary text-text-secondary rounded-md text-xs font-medium transition-colors"
            >
              <Code size={12} />
              Generate Code
            </button>
            <button
              onClick={() => setView('governance')}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-bg-elevated hover:bg-bg-secondary text-text-secondary rounded-md text-xs font-medium transition-colors"
            >
              <Shield size={12} />
              Governance
            </button>
          </div>
        </Panel>
      </ReactFlow>

      {/* Node Palette */}
      {showPalette && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute left-4 top-20 w-52 glass-strong rounded-xl border border-border-default shadow-2xl z-10 max-h-[70vh] overflow-y-auto"
        >
          <div className="px-3 py-2 border-b border-border-subtle flex items-center justify-between">
            <span className="text-xs font-medium text-text-primary">Node Palette</span>
            <button onClick={() => setShowPalette(false)} className="text-text-muted hover:text-text-primary text-xs">✕</button>
          </div>
          <div className="p-2 grid grid-cols-2 gap-1.5">
            {nodePalette.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.type}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('application/reactflow', item.type);
                    e.dataTransfer.effectAllowed = 'move';
                  }}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-bg-elevated cursor-grab active:cursor-grabbing transition-colors border border-transparent hover:border-border-default"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <Icon size={16} style={{ color: item.color }} />
                  </div>
                  <span className="text-[10px] text-text-muted">{item.label}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
