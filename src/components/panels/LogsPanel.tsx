import { useAppStore } from '../../stores/appStore';
import { Terminal, Info, AlertTriangle, AlertCircle, Bug } from 'lucide-react';

export default function LogsPanel() {
  const { logs } = useAppStore();

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'info': return <Info size={12} className="text-accent-cyan" />;
      case 'warn': return <AlertTriangle size={12} className="text-accent-yellow" />;
      case 'error': return <AlertCircle size={12} className="text-accent-red" />;
      case 'debug': return <Bug size={12} className="text-text-muted" />;
      default: return <Info size={12} className="text-text-muted" />;
    }
  };

  const getLevelBg = (level: string) => {
    switch (level) {
      case 'info': return 'bg-accent-cyan/5';
      case 'warn': return 'bg-accent-yellow/5';
      case 'error': return 'bg-accent-red/5';
      case 'debug': return 'bg-text-muted/5';
      default: return '';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-3 border-b border-border-subtle flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-text-muted" />
          <span className="text-sm font-medium text-text-primary">Execution Logs</span>
        </div>
        <span className="text-[10px] text-text-muted">{logs.length} entries</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-text-muted">
            <Terminal size={24} className="mb-2 opacity-50" />
            <span className="text-sm">No logs yet</span>
          </div>
        ) : (
          <div className="divide-y divide-border-subtle/50">
            {logs.map((log) => (
              <div key={log.id} className={`px-4 py-2.5 ${getLevelBg(log.level)}`}>
                <div className="flex items-start gap-2">
                  {getLevelIcon(log.level)}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text-secondary leading-relaxed">{log.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-text-dim font-mono">{new Date(log.timestamp).toLocaleTimeString()}</span>
                      <span className="text-[10px] text-text-dim">{log.source}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
