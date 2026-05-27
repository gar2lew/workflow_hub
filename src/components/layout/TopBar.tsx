import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Command, Bell, Save, Play, Download, Share2,
  GitBranch, Clock, MoreHorizontal, CheckCircle2, AlertCircle
} from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useWorkflowStore } from '../../stores/workflowStore';
import { useAuthStore } from '../../stores/authStore';

export default function TopBar() {
  const { openCommandPalette, currentView, setView, setToast } = useAppStore();
  const { currentWorkflow, saveWorkflow } = useWorkflowStore();
  const { user } = useAuthStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [savedIndicator, setSavedIndicator] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openCommandPalette();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openCommandPalette]);

  const handleSave = () => {
    saveWorkflow();
    setSavedIndicator(true);
    setToast({ message: 'Workflow saved', type: 'success' });
    setTimeout(() => setSavedIndicator(false), 2000);
  };

  const notifications = [
    { id: 1, message: 'Security Agent found 2 warnings', type: 'warning', time: '2m ago' },
    { id: 2, message: 'Workflow "Employee Onboarding" deployed', type: 'success', time: '15m ago' },
    { id: 3, message: 'Token usage at 80% of daily quota', type: 'warning', time: '1h ago' },
  ];

  const isCanvas = currentView === 'canvas';

  return (
    <header className="h-14 bg-bg-panel border-b border-border-subtle flex items-center px-4 gap-3 shrink-0">
      {/* Search / Command */}
      <button
        onClick={openCommandPalette}
        className="flex items-center gap-2 px-3 py-1.5 bg-bg-secondary border border-border-default rounded-lg text-text-muted hover:text-text-secondary hover:border-border-hover transition-colors min-w-[200px]"
      >
        <Search size={14} />
        <span className="text-sm">Search...</span>
        <div className="ml-auto flex items-center gap-1 text-[10px] text-text-dim bg-bg-tertiary px-1.5 py-0.5 rounded">
          <Command size={10} />
          <span>K</span>
        </div>
      </button>

      {/* Breadcrumb / Workflow Info */}
      {isCanvas && currentWorkflow && (
        <div className="flex items-center gap-2 text-sm">
          <span className="text-text-muted">Projects</span>
          <span className="text-text-dim">/</span>
          <span className="text-text-secondary">HR Automation Suite</span>
          <span className="text-text-dim">/</span>
          <span className="text-text-primary font-medium">{currentWorkflow.name}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-bg-tertiary text-text-muted font-mono">
            v{currentWorkflow.version}
          </span>
        </div>
      )}

      <div className="flex-1" />

      {/* Actions */}
      {isCanvas && (
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-colors"
          >
            {savedIndicator ? <CheckCircle2 size={14} className="text-accent-green" /> : <Save size={14} />}
            <span className="hidden sm:inline">Save</span>
          </button>
          <button
            onClick={() => setView('simulation')}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-colors"
          >
            <Play size={14} />
            <span className="hidden sm:inline">Run</span>
          </button>
          <button
            onClick={() => setView('codegen')}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-colors"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-colors">
            <Share2 size={14} />
          </button>
          <div className="w-px h-5 bg-border-subtle mx-1" />
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-colors">
            <GitBranch size={14} />
            <span className="hidden sm:inline">main</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-colors">
            <Clock size={14} />
            <span className="hidden sm:inline">History</span>
          </button>
        </div>
      )}

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative p-2 text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-colors"
        >
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-red rounded-full" />
        </button>

        <AnimatePresence>
          {showNotifications && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              className="absolute right-0 top-full mt-2 w-80 glass-strong rounded-xl border border-border-default shadow-2xl overflow-hidden z-50"
            >
              <div className="px-4 py-3 border-b border-border-subtle flex items-center justify-between">
                <span className="text-sm font-medium text-text-primary">Notifications</span>
                <span className="text-xs text-accent-orange cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="px-4 py-3 hover:bg-bg-elevated/50 transition-colors border-b border-border-subtle/50 last:border-0">
                    <div className="flex items-start gap-2.5">
                      {n.type === 'success' ? (
                        <CheckCircle2 size={14} className="text-accent-green mt-0.5 shrink-0" />
                      ) : (
                        <AlertCircle size={14} className="text-accent-yellow mt-0.5 shrink-0" />
                      )}
                      <div>
                        <p className="text-sm text-text-primary">{n.message}</p>
                        <p className="text-xs text-text-muted mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* User */}
      {user && (
        <button className="flex items-center gap-2 p-1 rounded-lg hover:bg-bg-elevated transition-colors">
          <img src={user.avatar} alt="" className="w-7 h-7 rounded-full" />
        </button>
      )}

      <button className="p-1.5 text-text-muted hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-colors">
        <MoreHorizontal size={16} />
      </button>
    </header>
  );
}
