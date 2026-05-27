import { useWorkflowStore } from '../../stores/workflowStore';
import { Settings2, Type, AlignLeft, Tag, Hash } from 'lucide-react';

export default function PropertiesPanel() {
  const { currentWorkflow, selectedNodes, updateNode } = useWorkflowStore();

  const selectedNode = currentWorkflow?.nodes.find((n) => selectedNodes.includes(n.id));

  if (!selectedNode) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center px-6">
        <Settings2 size={32} className="text-text-dim mb-3" />
        <p className="text-sm text-text-muted">Select a node to view and edit its properties</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-3 border-b border-border-subtle">
        <span className="text-sm font-medium text-text-primary">Node Properties</span>
        <p className="text-xs text-text-muted mt-0.5">{selectedNode.data.label}</p>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-text-secondary mb-1.5">
            <Type size={12} />
            Label
          </label>
          <input
            type="text"
            value={selectedNode.data.label}
            onChange={(e) => updateNode(selectedNode.id, { label: e.target.value })}
            className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-orange transition-colors"
          />
        </div>
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-text-secondary mb-1.5">
            <AlignLeft size={12} />
            Description
          </label>
          <textarea
            value={selectedNode.data.description || ''}
            onChange={(e) => updateNode(selectedNode.id, { description: e.target.value })}
            rows={3}
            className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-orange transition-colors resize-none"
          />
        </div>
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-text-secondary mb-1.5">
            <Tag size={12} />
            Node Type
          </label>
          <div className="px-3 py-2 bg-bg-secondary border border-border-default rounded-lg text-sm text-text-muted capitalize">
            {selectedNode.type}
          </div>
        </div>
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-text-secondary mb-1.5">
            <Hash size={12} />
            Node ID
          </label>
          <div className="px-3 py-2 bg-bg-secondary border border-border-default rounded-lg text-sm text-text-muted font-mono text-xs">
            {selectedNode.id}
          </div>
        </div>
        <div>
          <label className="text-xs font-medium text-text-secondary mb-1.5 block">Status</label>
          <select
            value={selectedNode.data.status || 'idle'}
            onChange={(e) => updateNode(selectedNode.id, { status: e.target.value as any })}
            className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-orange transition-colors"
          >
            <option value="idle">Idle</option>
            <option value="running">Running</option>
            <option value="success">Success</option>
            <option value="error">Error</option>
            <option value="warning">Warning</option>
          </select>
        </div>
      </div>
    </div>
  );
}
