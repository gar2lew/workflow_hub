import { motion } from 'framer-motion';
import { useAppStore } from '../../stores/appStore';
import { CheckCircle2, AlertCircle, Lightbulb, XCircle } from 'lucide-react';

export default function AgentPanel() {
  const { agents } = useAppStore();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />;
      case 'thinking': return <div className="w-2 h-2 rounded-full bg-accent-yellow animate-pulse" />;
      case 'warning': return <div className="w-2 h-2 rounded-full bg-accent-red animate-pulse" />;
      default: return <div className="w-2 h-2 rounded-full bg-text-muted" />;
    }
  };

  const getRecIcon = (type: string) => {
    switch (type) {
      case 'suggestion': return <Lightbulb size={12} className="text-accent-cyan" />;
      case 'warning': return <AlertCircle size={12} className="text-accent-yellow" />;
      case 'error': return <XCircle size={12} className="text-accent-red" />;
      case 'optimization': return <CheckCircle2 size={12} className="text-accent-green" />;
      default: return <Lightbulb size={12} className="text-text-muted" />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-3 border-b border-border-subtle">
        <span className="text-sm font-medium text-text-primary">Active Agents</span>
        <p className="text-xs text-text-muted mt-0.5">{agents.length} agents monitoring this workflow</p>
      </div>
      <div className="flex-1 overflow-y-auto">
        {agents.map((agent, i) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="border-b border-border-subtle/50 last:border-0"
          >
            <div className="px-4 py-3">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: `${agent.color}15` }}>
                  {agent.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-text-primary">{agent.name}</span>
                    {getStatusIcon(agent.status)}
                  </div>
                  <span className="text-[10px] text-text-muted">{agent.role}</span>
                </div>
              </div>
              {agent.lastMessage && (
                <p className="text-xs text-text-secondary leading-relaxed mb-2 pl-10.5">
                  "{agent.lastMessage}"
                </p>
              )}
              {agent.recommendations.length > 0 && (
                <div className="space-y-1.5 pl-10.5">
                  {agent.recommendations.slice(0, 2).map((rec) => (
                    <div key={rec.id} className="flex items-start gap-1.5 p-1.5 rounded bg-bg-elevated/50">
                      {getRecIcon(rec.type)}
                      <span className="text-[11px] text-text-secondary leading-tight">{rec.message}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
