import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import {
  Zap, GitBranch, Globe, Brain, Mail, Database, Clock,
  UserCheck, FileText, Code, MessageSquare, Shield,
  Container, AlertTriangle, CheckCircle2, Loader2
} from 'lucide-react';

const iconMap: Record<string, any> = {
  zap: Zap, 'git-branch': GitBranch, shield: Shield, brain: Brain,
  mail: Mail, send: Mail, database: Database, clock: Clock,
  'user-check': UserCheck, 'file-text': FileText, code: Code,
  terminal: Code, 'message-square': MessageSquare, globe: Globe,
  container: Container, key: Shield, ticket: FileText,
  'git-pull-request': GitBranch, gauge: Shield, paintbrush: Shield,
  bell: Zap, search: Globe, 'credit-card': Shield,
};

const statusConfig: Record<string, { color: string; bg: string; icon: any }> = {
  idle: { color: '#64748b', bg: '#1e1e2e', icon: null },
  running: { color: '#3b82f6', bg: '#1e3a5f', icon: Loader2 },
  success: { color: '#22c55e', bg: '#1a3a2e', icon: CheckCircle2 },
  error: { color: '#ef4444', bg: '#3a1e1e', icon: AlertTriangle },
  warning: { color: '#eab308', bg: '#3a3a1e', icon: AlertTriangle },
};

const typeColors: Record<string, string> = {
  trigger: '#f97316', decision: '#06b6d4', api: '#3b82f6', ai: '#a855f7',
  email: '#ef4444', database: '#22c55e', delay: '#eab308', approval: '#f97316',
  file: '#64748b', webhook: '#a855f7', script: '#f97316', slack: '#a855f7',
  teams: '#3b82f6', github: '#64748b', docker: '#3b82f6',
};

function CustomNode(props: any) {
  const { data, selected } = props;
  const status = data?.status || 'idle';
  const config = statusConfig[status] || statusConfig.idle;
  const StatusIcon = config.icon;
  const nodeColor = typeColors[data?.type || ''] || '#64748b';
  const IconComp = iconMap[data?.icon || ''] || Globe;

  return (
    <div
      className={`relative rounded-xl border px-4 py-3 min-w-[160px] transition-all duration-200 ${
        selected ? 'border-accent-orange shadow-lg shadow-accent-orange/10' : 'border-border-default'
      }`}
      style={{
        backgroundColor: status === 'idle' ? '#16161f' : config.bg,
        borderColor: selected ? '#f97316' : status !== 'idle' ? config.color : '#2a2a38',
      }}
    >
      <Handle type="target" position={Position.Top} className="!w-2 !h-2 !bg-accent-orange !border-bg-primary" />
      <Handle type="source" position={Position.Bottom} className="!w-2 !h-2 !bg-accent-orange !border-bg-primary" />

      <div className="flex items-center gap-2.5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${nodeColor}15` }}
        >
          <IconComp size={16} style={{ color: nodeColor }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium text-text-primary truncate">{data?.label || 'Node'}</span>
            {StatusIcon && (
              <StatusIcon size={12} style={{ color: config.color }} className={status === 'running' ? 'animate-spin' : ''} />
            )}
          </div>
          {data?.description && (
            <p className="text-[10px] text-text-muted truncate mt-0.5">{data.description}</p>
          )}
        </div>
      </div>

      {data?.agent && (
        <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-bg-elevated border border-border-default flex items-center justify-center text-[10px]">
          {data.agent === 'architect' ? '🏗️' :
           data.agent === 'security' ? '🛡️' :
           data.agent === 'devops' ? '🚀' :
           data.agent === 'docs' ? '📝' :
           data.agent === 'qa' ? '🔍' : '⚖️'}
        </div>
      )}

      {status === 'running' && (
        <div className="absolute inset-0 rounded-xl border-2 border-blue-400/30 animate-pulse pointer-events-none" />
      )}
    </div>
  );
}

export default memo(CustomNode);
