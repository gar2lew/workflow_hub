import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Command, FileText, Play, Download, Settings,
  Palette, Sparkles, LayoutGrid, Shield, BarChart3,
  Folder, Code2, LogOut, Plus, ArrowRight
} from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useAuthStore } from '../../stores/authStore';
import { useWorkflowStore } from '../../stores/workflowStore';


interface CommandItem {
  id: string;
  label: string;
  description: string;
  icon: any;
  action: () => void;
  shortcut?: string;
  category: string;
}

export default function CommandPalette() {
  const { commandPaletteOpen, closeCommandPalette, setView, setToast } = useAppStore();
  const { logout } = useAuthStore();
  const { currentWorkflow: _currentWorkflow } = useWorkflowStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandItem[] = useMemo(() => {
    const list: CommandItem[] = [
      {
        id: 'new-workflow',
        label: 'Create Workflow',
        description: 'Start building a new automation workflow',
        icon: Plus,
        action: () => { setView('canvas'); closeCommandPalette(); },
        shortcut: '⌘N',
        category: 'Workflow',
      },
      {
        id: 'run-simulation',
        label: 'Run Simulation',
        description: 'Execute workflow simulation with mock data',
        icon: Play,
        action: () => { setView('simulation'); closeCommandPalette(); },
        shortcut: '⌘R',
        category: 'Workflow',
      },
      {
        id: 'generate-code',
        label: 'Generate Code',
        description: 'Export workflow as production code',
        icon: Code2,
        action: () => { setView('codegen'); closeCommandPalette(); },
        shortcut: '⌘G',
        category: 'Workflow',
      },
      {
        id: 'export',
        label: 'Export Project',
        description: 'Download workflow as JSON or archive',
        icon: Download,
        action: () => { setToast({ message: 'Export started...', type: 'info' }); closeCommandPalette(); },
        category: 'Workflow',
      },
      {
        id: 'templates',
        label: 'Browse Templates',
        description: 'Explore pre-built workflow templates',
        icon: LayoutGrid,
        action: () => { setView('templates'); closeCommandPalette(); },
        category: 'Navigate',
      },
      {
        id: 'projects',
        label: 'Open Projects',
        description: 'Manage your workflow projects',
        icon: Folder,
        action: () => { setView('projects'); closeCommandPalette(); },
        category: 'Navigate',
      },
      {
        id: 'agents',
        label: 'AI Agents',
        description: 'View and manage AI agent orchestration',
        icon: Sparkles,
        action: () => { setView('agents'); closeCommandPalette(); },
        category: 'Navigate',
      },
      {
        id: 'governance',
        label: 'Governance Dashboard',
        description: 'Review compliance and risk analysis',
        icon: Shield,
        action: () => { setView('governance'); closeCommandPalette(); },
        category: 'Navigate',
      },
      {
        id: 'analytics',
        label: 'Analytics',
        description: 'View workflow execution metrics',
        icon: BarChart3,
        action: () => { setView('analytics'); closeCommandPalette(); },
        category: 'Navigate',
      },
      {
        id: 'documentation',
        label: 'Documentation',
        description: 'Auto-generated technical documentation',
        icon: FileText,
        action: () => { setView('documentation'); closeCommandPalette(); },
        category: 'Navigate',
      },
      {
        id: 'settings',
        label: 'Open Settings',
        description: 'Configure preferences and integrations',
        icon: Settings,
        action: () => { setView('settings'); closeCommandPalette(); },
        shortcut: '⌘,',
        category: 'Preferences',
      },
      {
        id: 'theme',
        label: 'Switch Theme',
        description: 'Toggle between available themes',
        icon: Palette,
        action: () => { setToast({ message: 'Theme switching coming soon', type: 'info' }); closeCommandPalette(); },
        category: 'Preferences',
      },
      {
        id: 'ai-explain',
        label: 'AI Explain Workflow',
        description: 'Get AI analysis of current workflow',
        icon: Sparkles,
        action: () => { setView('canvas'); closeCommandPalette(); setToast({ message: 'AI analysis requested', type: 'info' }); },
        category: 'AI',
      },
      {
        id: 'logout',
        label: 'Sign Out',
        description: 'Log out of your account',
        icon: LogOut,
        action: () => { logout(); closeCommandPalette(); },
        category: 'Account',
      },
    ];
    return list;
  }, [setView, closeCommandPalette, setToast, logout]);

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const grouped = useMemo(() => {
    const groups: Record<string, CommandItem[]> = {};
    filtered.forEach((c) => {
      if (!groups[c.category]) groups[c.category] = [];
      groups[c.category].push(c);
    });
    return groups;
  }, [filtered]);

  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [commandPaletteOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!commandPaletteOpen) return;
      if (e.key === 'Escape') {
        closeCommandPalette();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const item = filtered[selectedIndex];
        if (item) item.action();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen, filtered, selectedIndex, closeCommandPalette]);

  let flatIndex = 0;

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] bg-black/60 backdrop-blur-sm"
          onClick={closeCommandPalette}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="w-full max-w-xl glass-strong rounded-xl border border-border-default shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border-subtle">
              <Search size={18} className="text-text-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-text-primary text-sm outline-none placeholder:text-text-dim"
              />
              <div className="flex items-center gap-1 text-[10px] text-text-dim bg-bg-tertiary px-1.5 py-0.5 rounded">
                <Command size={10} />
                <span>K</span>
              </div>
            </div>

            {/* Results */}
            <div className="max-h-[50vh] overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-text-muted text-sm">
                  No commands found for "{query}"
                </div>
              ) : (
                Object.entries(grouped).map(([category, items]) => (
                  <div key={category}>
                    <div className="px-4 py-1.5 text-[10px] font-medium text-text-muted uppercase tracking-wider">
                      {category}
                    </div>
                    {items.map((item) => {
                      const isSelected = flatIndex === selectedIndex;
                      const idx = flatIndex++;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={item.action}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                            isSelected ? 'bg-accent-orange/10' : 'hover:bg-bg-elevated/50'
                          }`}
                        >
                          <Icon size={16} className={isSelected ? 'text-accent-orange' : 'text-text-muted'} />
                          <div className="flex-1 min-w-0">
                            <div className={`text-sm ${isSelected ? 'text-accent-orange' : 'text-text-primary'}`}>
                              {item.label}
                            </div>
                            <div className="text-xs text-text-muted truncate">{item.description}</div>
                          </div>
                          {item.shortcut && (
                            <span className="text-[10px] text-text-dim bg-bg-tertiary px-1.5 py-0.5 rounded font-mono">
                              {item.shortcut}
                            </span>
                          )}
                          {isSelected && <ArrowRight size={14} className="text-accent-orange" />}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 border-t border-border-subtle flex items-center gap-4 text-[10px] text-text-muted">
              <span className="flex items-center gap-1">
                <span className="px-1 bg-bg-tertiary rounded">↑↓</span> Navigate
              </span>
              <span className="flex items-center gap-1">
                <span className="px-1 bg-bg-tertiary rounded">↵</span> Select
              </span>
              <span className="flex items-center gap-1">
                <span className="px-1 bg-bg-tertiary rounded">esc</span> Close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
