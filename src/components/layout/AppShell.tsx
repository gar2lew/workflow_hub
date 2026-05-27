import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '../../stores/appStore';
import { useWorkflowStore } from '../../stores/workflowStore';
import { useAuthStore } from '../../stores/authStore';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import CommandPalette from './CommandPalette';
import AIAssistantPanel from '../panels/AIAssistantPanel';
import AgentPanel from '../panels/AgentPanel';
import PropertiesPanel from '../panels/PropertiesPanel';
import LogsPanel from '../panels/LogsPanel';
import WorkflowCanvas from '../canvas/WorkflowCanvas';
import TemplatesView from '../views/TemplatesView';
import GovernanceView from '../views/GovernanceView';
import AnalyticsView from '../views/AnalyticsView';
import DocumentationView from '../views/DocumentationView';
import SimulationView from '../views/SimulationView';
import CodeGenView from '../views/CodeGenView';
import ProjectsView from '../views/ProjectsView';
import SettingsView from '../views/SettingsView';
import AgentOrchestrationView from '../views/AgentOrchestrationView';
import { onboardingWorkflow, allWorkflows, demoAgents, demoLogs } from '../../data/demoData';

export default function AppShell() {
  const { currentView, rightPanelOpen, rightPanelTab, toast, setToast } = useAppStore();
  const { loadWorkflow, setWorkflows } = useWorkflowStore();
  const { isAuthenticated: _isAuthenticated } = useAuthStore();

  // Initialize demo data
  useEffect(() => {
    setWorkflows(allWorkflows);
    loadWorkflow(onboardingWorkflow);
  }, [setWorkflows, loadWorkflow]);

  // Initialize demo agents and logs in app store
  useEffect(() => {
    const store = useAppStore.getState();
    if (store.agents.length === 0) {
      store.agents = demoAgents;
    }
    if (store.logs.length === 0) {
      demoLogs.forEach((log) => store.addLog(log));
    }
  }, []);

  // Toast auto-dismiss
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, setToast]);

  const renderContent = () => {
    switch (currentView) {
      case 'canvas': return <WorkflowCanvas />;
      case 'templates': return <TemplatesView />;
      case 'governance': return <GovernanceView />;
      case 'analytics': return <AnalyticsView />;
      case 'documentation': return <DocumentationView />;
      case 'simulation': return <SimulationView />;
      case 'codegen': return <CodeGenView />;
      case 'projects': return <ProjectsView />;
      case 'settings': return <SettingsView />;
      case 'agents': return <AgentOrchestrationView />;
      default: return <WorkflowCanvas />;
    }
  };

  const renderRightPanel = () => {
    switch (rightPanelTab) {
      case 'chat': return <AIAssistantPanel />;
      case 'agents': return <AgentPanel />;
      case 'properties': return <PropertiesPanel />;
      case 'logs': return <LogsPanel />;
      default: return <AIAssistantPanel />;
    }
  };

  const showRightPanel = ['canvas', 'simulation', 'codegen', 'governance'].includes(currentView);

  return (
    <div className="h-screen flex flex-col bg-bg-primary overflow-hidden">
      <CommandPalette />

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-[200] px-4 py-2.5 glass-strong rounded-lg border border-border-default shadow-lg flex items-center gap-2"
          >
            <div className={`w-2 h-2 rounded-full ${
              toast.type === 'success' ? 'bg-accent-green' :
              toast.type === 'error' ? 'bg-accent-red' : 'bg-accent-orange'
            }`} />
            <span className="text-sm text-text-primary">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex flex-col flex-1 min-w-0">
          <TopBar />
          <div className="flex flex-1 overflow-hidden">
            <main className="flex-1 min-w-0 overflow-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentView}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </main>
            {showRightPanel && rightPanelOpen && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 320, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="border-l border-border-subtle bg-bg-panel overflow-hidden flex flex-col shrink-0"
              >
                {/* Panel Tabs */}
                <div className="flex items-center border-b border-border-subtle">
                  {(['chat', 'agents', 'properties', 'logs'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => useAppStore.getState().setRightPanelTab(tab)}
                      className={`flex-1 py-2.5 text-xs font-medium capitalize transition-colors border-b-2 ${
                        rightPanelTab === tab
                          ? 'text-accent-orange border-accent-orange'
                          : 'text-text-muted border-transparent hover:text-text-secondary'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="flex-1 overflow-auto">
                  {renderRightPanel()}
                </div>
              </motion.aside>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
