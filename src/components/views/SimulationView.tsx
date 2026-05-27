import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, RotateCcw, Zap, Clock,
  AlertCircle, CheckCircle2, DollarSign, Cpu
} from 'lucide-react';
import { useWorkflowStore } from '../../stores/workflowStore';
import { useAppStore } from '../../stores/appStore';

interface SimStep {
  id: string;
  nodeName: string;
  status: 'pending' | 'running' | 'success' | 'error' | 'warning';
  duration: number;
  output?: string;
}

const simulationSteps: SimStep[] = [
  { id: 's1', nodeName: 'New Hire Submitted', status: 'success', duration: 0.8, output: 'Webhook received: employee_id=EMP-4821' },
  { id: 's2', nodeName: 'Background Check?', status: 'success', duration: 0.3, output: 'Condition evaluated: true' },
  { id: 's3', nodeName: 'Run Background Check', status: 'success', duration: 2.5, output: 'Checkr report_id=rep_9x7k2m, status=clear' },
  { id: 's4', nodeName: 'Classify Role', status: 'success', duration: 1.2, output: 'AI classification: elevated_access=true, dept=engineering' },
  { id: 's5', nodeName: 'Create Okta Account', status: 'success', duration: 1.8, output: 'User created: id=00u123abc, status=STAGED' },
  { id: 's6', nodeName: 'Create Google Account', status: 'success', duration: 2.1, output: 'Workspace user created: jane.doe@company.com' },
  { id: 's7', nodeName: 'Send Welcome Email', status: 'warning', duration: 3.2, output: 'SMTP timeout, retrying... (attempt 2/3)' },
  { id: 's8', nodeName: 'Send Welcome Email', status: 'success', duration: 1.5, output: 'Email delivered: message_id=msg_8x2k9p' },
  { id: 's9', nodeName: 'Notify Team', status: 'success', duration: 0.6, output: 'Slack message posted to #new-hires' },
  { id: 's10', nodeName: 'Manager Approval', status: 'success', duration: 0.4, output: 'Approval request sent to manager@company.com' },
  { id: 's11', nodeName: 'Update HRIS', status: 'success', duration: 1.0, output: 'BambooHR updated: onboarding_status=complete' },
];

export default function SimulationView() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [completedSteps, setCompletedSteps] = useState<SimStep[]>([]);
  const [speed, setSpeed] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { currentWorkflow: _currentWorkflow } = useWorkflowStore();
  const { setSimulationMode } = useAppStore();

  useEffect(() => {
    setSimulationMode(true);
    return () => setSimulationMode(false);
  }, [setSimulationMode]);

  const startSimulation = () => {
    if (currentStep >= simulationSteps.length - 1) {
      resetSimulation();
      return;
    }
    setIsRunning(true);
  };

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) clearTimeout(intervalRef.current);
      return;
    }

    if (currentStep >= simulationSteps.length - 1) {
      setIsRunning(false);
      return;
    }

    const nextIndex = currentStep + 1;
    const step = simulationSteps[nextIndex];
    const delay = step.duration * 1000 / speed;

    intervalRef.current = setTimeout(() => {
      setCurrentStep(nextIndex);
      setCompletedSteps((prev) => [...prev, step]);
    }, delay);

    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [isRunning, currentStep, speed]);

  const resetSimulation = () => {
    setIsRunning(false);
    setCurrentStep(-1);
    setCompletedSteps([]);
  };

  const totalDuration = completedSteps.reduce((sum, s) => sum + s.duration, 0);
  const successCount = completedSteps.filter((s) => s.status === 'success').length;
  const errorCount = completedSteps.filter((s) => s.status === 'error').length;
  const warningCount = completedSteps.filter((s) => s.status === 'warning').length;

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Execution Simulator</h1>
          <p className="text-text-secondary">Step-by-step workflow execution with mock data and timing.</p>
        </div>

        {/* Controls */}
        <div className="glass rounded-xl p-4 mb-6 flex items-center gap-4">
          <button
            onClick={startSimulation}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isRunning
                ? 'bg-accent-yellow/10 text-accent-yellow'
                : 'bg-accent-orange/10 text-accent-orange hover:bg-accent-orange/20'
            }`}
          >
            {isRunning ? <Pause size={16} /> : <Play size={16} />}
            {isRunning ? 'Pause' : currentStep >= 0 ? 'Resume' : 'Start Simulation'}
          </button>
          <button
            onClick={resetSimulation}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
          >
            <RotateCcw size={16} />
            Reset
          </button>
          <div className="w-px h-6 bg-border-subtle" />
          <span className="text-xs text-text-muted">Speed:</span>
          {[0.5, 1, 2, 4].map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                speed === s ? 'bg-accent-orange/20 text-accent-orange' : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {s}x
            </button>
          ))}
          <div className="flex-1" />
          <div className="flex items-center gap-3 text-xs text-text-muted">
            <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-accent-green" /> {successCount}</span>
            <span className="flex items-center gap-1"><AlertCircle size={12} className="text-accent-yellow" /> {warningCount}</span>
            <span className="flex items-center gap-1"><AlertCircle size={12} className="text-accent-red" /> {errorCount}</span>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Duration', value: `${totalDuration.toFixed(1)}s`, icon: Clock },
            { label: 'Steps Complete', value: `${completedSteps.length}/${simulationSteps.length}`, icon: Zap },
            { label: 'Est. Cost', value: `$${(totalDuration * 0.02).toFixed(3)}`, icon: DollarSign },
            { label: 'Tokens Used', value: `${(completedSteps.length * 450).toLocaleString()}`, icon: Cpu },
          ].map((m) => (
            <div key={m.label} className="glass rounded-xl p-4 text-center">
              <m.icon size={16} className="text-text-muted mx-auto mb-2" />
              <div className="text-lg font-bold text-text-primary">{m.value}</div>
              <div className="text-[10px] text-text-muted">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-medium text-text-primary mb-4">Execution Timeline</h3>
          <div className="space-y-2">
            {simulationSteps.map((step, i) => {
              const isActive = i === currentStep;
              const isCompleted = i <= currentStep;

              return (
                <motion.div
                  key={step.id}
                  initial={false}
                  animate={{
                    backgroundColor: isActive ? 'rgba(59, 130, 246, 0.08)' : isCompleted ? 'rgba(34, 197, 94, 0.05)' : 'transparent',
                  }}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                    isActive ? 'border-blue-500/30' : isCompleted ? 'border-accent-green/20' : 'border-border-subtle/50'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-blue-500/20' :
                    step.status === 'success' ? 'bg-accent-green/20' :
                    step.status === 'warning' ? 'bg-accent-yellow/20' :
                    step.status === 'error' ? 'bg-accent-red/20' :
                    'bg-bg-tertiary'
                  }`}>
                    {isActive ? <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" /> :
                     step.status === 'success' ? <CheckCircle2 size={12} className="text-accent-green" /> :
                     step.status === 'warning' ? <AlertCircle size={12} className="text-accent-yellow" /> :
                     step.status === 'error' ? <AlertCircle size={12} className="text-accent-red" /> :
                     <div className="w-1.5 h-1.5 rounded-full bg-text-dim" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm ${isCompleted ? 'text-text-primary' : 'text-text-muted'}`}>{step.nodeName}</span>
                      {isActive && <span className="text-[10px] text-blue-400 animate-pulse">Running...</span>}
                    </div>
                    <AnimatePresence>
                      {isCompleted && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-1"
                        >
                          <p className="text-[11px] text-text-muted font-mono">{step.output}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <span className="text-xs text-text-dim font-mono shrink-0">{step.duration}s</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
