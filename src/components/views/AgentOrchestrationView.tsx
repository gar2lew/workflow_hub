import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare, Lightbulb, AlertTriangle,
  XCircle, CheckCircle2, Send
} from 'lucide-react';
import { useAppStore } from '../../stores/appStore';

export default function AgentOrchestrationView() {
  const { agents } = useAppStore();
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [agentMessage, setAgentMessage] = useState('');

  const activeAgent = agents.find((a) => a.id === selectedAgent);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-accent-green';
      case 'thinking': return 'text-accent-yellow';
      case 'warning': return 'text-accent-red';
      default: return 'text-text-muted';
    }
  };

  const getRecIcon = (type: string) => {
    switch (type) {
      case 'suggestion': return <Lightbulb size={14} className="text-accent-cyan" />;
      case 'warning': return <AlertTriangle size={14} className="text-accent-yellow" />;
      case 'error': return <XCircle size={14} className="text-accent-red" />;
      case 'optimization': return <CheckCircle2 size={14} className="text-accent-green" />;
      default: return <Lightbulb size={14} className="text-text-muted" />;
    }
  };

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">AI Agent Orchestration</h1>
          <p className="text-text-secondary">Six specialized agents collaborate to design, secure, and deploy your workflows.</p>
        </div>

        {/* Agent Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {agents.map((agent, i) => (
            <motion.button
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedAgent(agent.id)}
              className={`glass rounded-xl p-4 text-center transition-all duration-200 ${
                selectedAgent === agent.id
                  ? 'border-accent-orange shadow-lg shadow-accent-orange/10'
                  : 'border-border-default hover:border-border-hover'
              }`}
            >
              <div className="text-3xl mb-2">{agent.avatar}</div>
              <div className="text-sm font-medium text-text-primary">{agent.name}</div>
              <div className="text-[10px] text-text-muted mb-2">{agent.role}</div>
              <div className={`flex items-center justify-center gap-1 text-[10px] ${getStatusColor(agent.status)}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${
                  agent.status === 'active' ? 'bg-accent-green animate-pulse' :
                  agent.status === 'thinking' ? 'bg-accent-yellow animate-pulse' :
                  agent.status === 'warning' ? 'bg-accent-red animate-pulse' :
                  'bg-text-muted'
                }`} />
                {agent.status}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Collaboration Timeline */}
        <div className="glass rounded-xl p-5 mb-6">
          <h3 className="text-sm font-medium text-text-primary mb-4">Collaborative Reasoning</h3>
          <div className="space-y-3">
            {agents.flatMap((a) => a.recommendations).map((rec, i) => {
              const agent = agents.find((a) => a.id === rec.agentId);
              return (
                <motion.div
                  key={rec.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-bg-secondary/50 border border-border-subtle/50"
                >
                  <div className="text-lg shrink-0">{agent?.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-text-primary">{agent?.name}</span>
                      <span className="text-[10px] text-text-muted">{new Date(rec.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      {getRecIcon(rec.type)}
                      <span className="text-xs text-text-secondary">{rec.message}</span>
                    </div>
                  </div>
                  {rec.nodeId && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-bg-elevated text-text-muted font-mono shrink-0">
                      {rec.nodeId}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Agent Detail */}
        {activeAgent && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-5"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="text-4xl">{activeAgent.avatar}</div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">{activeAgent.name}</h3>
                <p className="text-sm text-text-secondary">{activeAgent.role}</p>
                <p className="text-xs text-text-muted mt-1">{activeAgent.personality}</p>
              </div>
              <div className="ml-auto">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  activeAgent.status === 'active' ? 'bg-accent-green/10 text-accent-green' :
                  activeAgent.status === 'thinking' ? 'bg-accent-yellow/10 text-accent-yellow' :
                  'bg-text-muted/10 text-text-muted'
                }`}>
                  {activeAgent.status}
                </span>
              </div>
            </div>

            {activeAgent.lastMessage && (
              <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <MessageSquare size={12} className="text-accent-orange" />
                  <span className="text-xs text-text-muted">Latest message</span>
                </div>
                <p className="text-sm text-text-primary italic">"{activeAgent.lastMessage}"</p>
              </div>
            )}

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={agentMessage}
                onChange={(e) => setAgentMessage(e.target.value)}
                placeholder={`Ask ${activeAgent.name}...`}
                className="flex-1 bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-orange transition-colors"
              />
              <button className="p-2 bg-accent-orange/10 text-accent-orange rounded-lg hover:bg-accent-orange/20 transition-colors">
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
