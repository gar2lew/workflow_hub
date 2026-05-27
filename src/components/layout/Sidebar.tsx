import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Workflow, LayoutGrid, Shield, BarChart3, FileText,
  Settings, ChevronLeft, ChevronRight, Sparkles, Folder,
  Play, Code2, Users
} from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useAuthStore } from '../../stores/authStore';
import type { View } from '../../types';

interface NavItem {
  id: View;
  label: string;
  icon: any;
  badge?: string;
}

const navItems: NavItem[] = [
  { id: 'canvas', label: 'Workflow Canvas', icon: Workflow },
  { id: 'templates', label: 'Templates', icon: LayoutGrid, badge: 'New' },
  { id: 'projects', label: 'Projects', icon: Folder },
  { id: 'agents', label: 'AI Agents', icon: Sparkles },
  { id: 'simulation', label: 'Simulator', icon: Play },
  { id: 'codegen', label: 'Code Gen', icon: Code2 },
  { id: 'governance', label: 'Governance', icon: Shield },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'documentation', label: 'Documentation', icon: FileText },
];

const bottomItems: NavItem[] = [
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar, currentView, setView } = useAppStore();
  const { user, isAdmin } = useAuthStore();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 240 : 64 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="h-full bg-bg-panel border-r border-border-subtle flex flex-col relative z-20"
    >
      {/* Logo */}
      <div className="h-14 flex items-center px-4 border-b border-border-subtle">
        <div className="w-8 h-8 rounded-lg bg-accent-orange flex items-center justify-center shrink-0">
          <Workflow size={18} className="text-white" />
        </div>
        {sidebarOpen && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="ml-3 font-bold text-sm text-text-primary whitespace-nowrap"
          >
            Workflow Forge
          </motion.span>
        )}
      </div>

      {/* Workspace */}
      {sidebarOpen && user && (
        <div className="px-4 py-3 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-accent-purple/20 flex items-center justify-center">
              <Users size={10} className="text-accent-purple" />
            </div>
            <span className="text-xs text-text-secondary truncate">{user.workspace}</span>
            {isAdmin && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent-orange/10 text-accent-orange font-medium">
                Admin
              </span>
            )}
          </div>
        </div>
      )}

      {/* Nav Items */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-all duration-150 group relative ${
                isActive
                  ? 'bg-accent-orange/10 text-accent-orange'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
              }`}
            >
              <Icon size={18} className="shrink-0" />
              {sidebarOpen && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="truncate"
                >
                  {item.label}
                </motion.span>
              )}
              {sidebarOpen && item.badge && (
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-accent-orange/10 text-accent-orange font-medium">
                  {item.badge}
                </span>
              )}
              {!sidebarOpen && hoveredItem === item.id && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-bg-elevated border border-border-default rounded-md text-xs text-text-primary whitespace-nowrap z-50 shadow-lg">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Items */}
      <div className="py-3 px-2 space-y-0.5 border-t border-border-subtle">
        {bottomItems.map((item) => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-accent-orange/10 text-accent-orange'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
              }`}
            >
              <Icon size={18} className="shrink-0" />
              {sidebarOpen && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}

        {/* User */}
        {user && (
          <button className="w-full flex items-center gap-3 px-2.5 py-2 rounded-lg hover:bg-bg-elevated transition-colors mt-2">
            <img src={user.avatar} alt="" className="w-7 h-7 rounded-full bg-bg-elevated" />
            {sidebarOpen && (
              <div className="text-left overflow-hidden">
                <div className="text-sm text-text-primary truncate">{user.name}</div>
                <div className="text-[10px] text-text-muted truncate">{user.email}</div>
              </div>
            )}
          </button>
        )}
      </div>

      {/* Toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-20 w-6 h-6 bg-bg-elevated border border-border-default rounded-full flex items-center justify-center text-text-muted hover:text-text-primary transition-colors z-30"
      >
        {sidebarOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
      </button>
    </motion.aside>
  );
}
