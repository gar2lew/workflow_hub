import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, AlertTriangle, AlertCircle, CheckCircle2, FileText,
  Lock, Globe, DollarSign, Cpu, TrendingUp, TrendingDown
} from 'lucide-react';
import { useWorkflowStore } from '../../stores/workflowStore';
import { demoGovernanceReport } from '../../data/demoData';

const severityConfig = {
  low: { color: '#22c55e', bg: 'bg-accent-green/10', icon: CheckCircle2 },
  medium: { color: '#eab308', bg: 'bg-accent-yellow/10', icon: AlertTriangle },
  high: { color: '#f97316', bg: 'bg-accent-orange/10', icon: AlertCircle },
  critical: { color: '#ef4444', bg: 'bg-accent-red/10', icon: AlertCircle },
};

const categoryConfig = {
  data: { icon: Lock, label: 'Data' },
  security: { icon: Shield, label: 'Security' },
  compliance: { icon: FileText, label: 'Compliance' },
  cost: { icon: DollarSign, label: 'Cost' },
  reliability: { icon: Globe, label: 'Reliability' },
  ai: { icon: Cpu, label: 'AI Risk' },
};

export default function GovernanceView() {
  const { setGovernanceReport } = useWorkflowStore();

  useEffect(() => {
    setGovernanceReport(demoGovernanceReport);
  }, [setGovernanceReport]);

  const report = demoGovernanceReport;
  const scoreColor = report.overallScore >= 80 ? 'text-accent-green' : report.overallScore >= 60 ? 'text-accent-yellow' : 'text-accent-red';

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Governance & Risk</h1>
          <p className="text-text-secondary">Enterprise compliance analysis and risk assessment.</p>
        </div>

        {/* Score Card */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-xl p-6 text-center md:col-span-1"
          >
            <div className={`text-5xl font-bold ${scoreColor} mb-2`}>{report.overallScore}</div>
            <div className="text-sm text-text-secondary">Overall Risk Score</div>
            <div className="mt-3 w-full h-2 bg-bg-tertiary rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  report.overallScore >= 80 ? 'bg-accent-green' :
                  report.overallScore >= 60 ? 'bg-accent-yellow' : 'bg-accent-red'
                }`}
                style={{ width: `${report.overallScore}%` }}
              />
            </div>
          </motion.div>

          {[
            { label: 'API Exposure', value: report.apiExposure, icon: Globe, color: 'text-accent-cyan' },
            { label: 'Credentials', value: report.credentialCount, icon: Lock, color: 'text-accent-orange' },
            { label: 'Failure Points', value: report.failurePoints, icon: AlertTriangle, color: 'text-accent-yellow' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-5 flex flex-col justify-center"
            >
              <div className="flex items-center gap-2 mb-2">
                <stat.icon size={16} className={stat.color} />
                <span className="text-xs text-text-muted">{stat.label}</span>
              </div>
              <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="glass rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-text-secondary">Data Sensitivity</span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                report.dataSensitivity === 'critical' ? 'bg-accent-red/10 text-accent-red' :
                report.dataSensitivity === 'high' ? 'bg-accent-orange/10 text-accent-orange' :
                'bg-accent-yellow/10 text-accent-yellow'
              }`}>
                {report.dataSensitivity.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <TrendingUp size={12} className="text-accent-red" />
              PII detected in 2 nodes
            </div>
          </div>
          <div className="glass rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-text-secondary">AI Hallucination Risk</span>
              <span className="text-xs font-medium text-text-primary">{(report.aiHallucinationRisk * 100).toFixed(0)}%</span>
            </div>
            <div className="w-full h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
              <div className="h-full bg-accent-purple rounded-full" style={{ width: `${report.aiHallucinationRisk * 100}%` }} />
            </div>
          </div>
          <div className="glass rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-text-secondary">Est. Monthly Cost</span>
              <span className="text-xs font-medium text-text-primary">${report.estimatedCost.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <TrendingDown size={12} className="text-accent-green" />
              12% below budget
            </div>
          </div>
        </div>

        {/* Compliance */}
        <div className="glass rounded-xl p-5 mb-6">
          <h3 className="text-sm font-medium text-text-primary mb-3">Compliance Frameworks</h3>
          <div className="flex flex-wrap gap-2">
            {report.complianceConcerns.map((c) => (
              <span key={c} className="text-xs px-2.5 py-1 rounded-lg bg-accent-yellow/5 text-accent-yellow border border-accent-yellow/20 font-medium">
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Risks */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-text-primary">Identified Risks ({report.risks.length})</h3>
          {report.risks.map((risk, i) => {
            const config = severityConfig[risk.severity];
            const catConfig = categoryConfig[risk.category];
            const CatIcon = catConfig.icon;
            return (
              <motion.div
                key={risk.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl p-4 border border-border-default hover:border-border-hover transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${config.bg} shrink-0`}>
                    <config.icon size={16} style={{ color: config.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-text-primary">{risk.title}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium uppercase`} style={{ color: config.color, backgroundColor: `${config.color}15` }}>
                        {risk.severity}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-text-muted">
                        <CatIcon size={10} />
                        {catConfig.label}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary mb-2">{risk.description}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-text-muted">Mitigation:</span>
                      <span className="text-[11px] text-accent-cyan">{risk.mitigation}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-lg font-bold" style={{ color: config.color }}>{risk.score}</div>
                    <div className="text-[10px] text-text-muted">risk pts</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
