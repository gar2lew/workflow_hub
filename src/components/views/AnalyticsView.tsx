import { motion } from 'framer-motion';
import {
  Activity, Clock, AlertCircle,
  CheckCircle2, DollarSign, Brain
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

const executionData = [
  { time: '00:00', runs: 12, success: 11, failed: 1 },
  { time: '04:00', runs: 8, success: 8, failed: 0 },
  { time: '08:00', runs: 45, success: 42, failed: 3 },
  { time: '12:00', runs: 62, success: 58, failed: 4 },
  { time: '16:00', runs: 38, success: 36, failed: 2 },
  { time: '20:00', runs: 25, success: 24, failed: 1 },
];

const tokenData = [
  { day: 'Mon', input: 45000, output: 12000 },
  { day: 'Tue', input: 52000, output: 15000 },
  { day: 'Wed', input: 38000, output: 9800 },
  { day: 'Thu', input: 61000, output: 18000 },
  { day: 'Fri', input: 48000, output: 13500 },
  { day: 'Sat', input: 22000, output: 6000 },
  { day: 'Sun', input: 18000, output: 4500 },
];

const nodeTypeData = [
  { name: 'API', value: 35, color: '#3b82f6' },
  { name: 'AI', value: 28, color: '#a855f7' },
  { name: 'Trigger', value: 15, color: '#f97316' },
  { name: 'Email', value: 12, color: '#ef4444' },
  { name: 'Other', value: 10, color: '#64748b' },
];

const metrics = [
  { label: 'Total Runs', value: '12,847', change: '+23%', trend: 'up', icon: Activity },
  { label: 'Success Rate', value: '94.2%', change: '+1.2%', trend: 'up', icon: CheckCircle2 },
  { label: 'Avg Duration', value: '3.2s', change: '-0.4s', trend: 'up', icon: Clock },
  { label: 'Token Usage', value: '2.4M', change: '+18%', trend: 'down', icon: Brain },
  { label: 'Cost/Run', value: '$0.04', change: '-12%', trend: 'up', icon: DollarSign },
  { label: 'Errors', value: '23', change: '-5', trend: 'up', icon: AlertCircle },
];

export default function AnalyticsView() {
  return (
    <div className="h-full overflow-auto">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Analytics Dashboard</h1>
          <p className="text-text-secondary">Workflow execution metrics and performance insights.</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <m.icon size={14} className="text-text-muted" />
                <span className="text-[10px] text-text-muted uppercase tracking-wider">{m.label}</span>
              </div>
              <div className="text-xl font-bold text-text-primary">{m.value}</div>
              <div className={`text-[10px] mt-1 ${m.trend === 'up' ? 'text-accent-green' : 'text-accent-red'}`}>
                {m.change}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-text-primary">Execution Volume</h3>
              <span className="text-[10px] text-text-muted">Last 24h</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={executionData}>
                <defs>
                  <linearGradient id="successGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="failGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a38" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#16161f', border: '1px solid #2a2a38', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
                <Area type="monotone" dataKey="success" stroke="#22c55e" fill="url(#successGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="failed" stroke="#ef4444" fill="url(#failGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-text-primary">Token Usage</h3>
              <span className="text-[10px] text-text-muted">This week</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={tokenData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a38" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#16161f', border: '1px solid #2a2a38', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
                <Bar dataKey="input" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="output" fill="#a855f7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="glass rounded-xl p-5">
            <h3 className="text-sm font-medium text-text-primary mb-4">Node Type Distribution</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={nodeTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {nodeTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#16161f', border: '1px solid #2a2a38', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {nodeTypeData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-[10px] text-text-muted">{d.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-xl p-5 lg:col-span-2">
            <h3 className="text-sm font-medium text-text-primary mb-4">Recent Executions</h3>
            <div className="space-y-2">
              {[
                { workflow: 'Employee Onboarding', status: 'success', duration: '17.3s', time: '2m ago' },
                { workflow: 'AI Email Triage', status: 'success', duration: '4.1s', time: '5m ago' },
                { workflow: 'Invoice Approval', status: 'warning', duration: '32.8s', time: '12m ago' },
                { workflow: 'Security Incident', status: 'success', duration: '8.5s', time: '18m ago' },
                { workflow: 'Document Generation', status: 'error', duration: '—', time: '25m ago' },
              ].map((exec, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-bg-elevated/50 transition-colors">
                  <div className={`w-2 h-2 rounded-full ${
                    exec.status === 'success' ? 'bg-accent-green' :
                    exec.status === 'warning' ? 'bg-accent-yellow' : 'bg-accent-red'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-text-primary">{exec.workflow}</div>
                  </div>
                  <span className="text-xs text-text-muted font-mono">{exec.duration}</span>
                  <span className="text-[10px] text-text-dim">{exec.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
