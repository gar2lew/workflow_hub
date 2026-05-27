import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy, CheckCircle2, Download, FileCode, Shield,
  AlertTriangle, Package, ChevronDown, ChevronUp, Sparkles
} from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { demoCodeOutputs } from '../../data/demoData';

const languageColors: Record<string, string> = {
  json: '#3b82f6',
  python: '#eab308',
  yaml: '#ef4444',
  javascript: '#f97316',
};

const languageLabels: Record<string, string> = {
  json: 'n8n Workflow',
  python: 'Python',
  yaml: 'Docker / K8s',
  javascript: 'GitHub Actions',
};

export default function CodeGenView() {
  const [activeLang, setActiveLang] = useState(demoCodeOutputs[0].language);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedWarnings, setExpandedWarnings] = useState(true);
  const [expandedDeps, setExpandedDeps] = useState(true);
  const { setToast } = useAppStore();

  const output = demoCodeOutputs.find((o) => o.language === activeLang) || demoCodeOutputs[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(output.code);
    setCopiedId(output.language);
    setToast({ message: `${output.filename} copied to clipboard`, type: 'success' });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([output.code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = output.filename;
    a.click();
    URL.revokeObjectURL(url);
    setToast({ message: `Downloaded ${output.filename}`, type: 'success' });
  };

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Code Generation</h1>
          <p className="text-text-secondary">Export your workflow as production-ready code in multiple formats.</p>
        </div>

        {/* Language Selector */}
        <div className="flex items-center gap-2 mb-6">
          {demoCodeOutputs.map((o) => (
            <button
              key={o.language}
              onClick={() => setActiveLang(o.language)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeLang === o.language
                  ? 'bg-accent-orange/10 text-accent-orange border border-accent-orange/20'
                  : 'bg-bg-secondary text-text-secondary border border-border-default hover:bg-bg-elevated'
              }`}
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: languageColors[o.language] }} />
              {languageLabels[o.language] || o.language}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Code Panel */}
          <div className="lg:col-span-2">
            <div className="glass rounded-xl border border-border-default overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle bg-bg-secondary/50">
                <div className="flex items-center gap-2">
                  <FileCode size={14} className="text-text-muted" />
                  <span className="text-sm text-text-primary font-mono">{output.filename}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
                  >
                    {copiedId === output.language ? <CheckCircle2 size={12} className="text-accent-green" /> : <Copy size={12} />}
                    {copiedId === output.language ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
                  >
                    <Download size={12} />
                    Download
                  </button>
                </div>
              </div>
              {/* Code */}
              <div className="p-4 overflow-x-auto">
                <pre className="code-block text-text-secondary">
                  <code>{output.code}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Security Warnings */}
            <div className="glass rounded-xl border border-border-default overflow-hidden">
              <button
                onClick={() => setExpandedWarnings(!expandedWarnings)}
                className="w-full flex items-center justify-between px-4 py-3 border-b border-border-subtle"
              >
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-accent-yellow" />
                  <span className="text-sm font-medium text-text-primary">Security Warnings</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent-yellow/10 text-accent-yellow">{output.securityWarnings.length}</span>
                </div>
                {expandedWarnings ? <ChevronUp size={14} className="text-text-muted" /> : <ChevronDown size={14} className="text-text-muted" />}
              </button>
              <AnimatePresence>
                {expandedWarnings && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 space-y-2">
                      {output.securityWarnings.map((w, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <AlertTriangle size={12} className="text-accent-yellow mt-0.5 shrink-0" />
                          <span className="text-xs text-text-secondary">{w}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dependencies */}
            <div className="glass rounded-xl border border-border-default overflow-hidden">
              <button
                onClick={() => setExpandedDeps(!expandedDeps)}
                className="w-full flex items-center justify-between px-4 py-3 border-b border-border-subtle"
              >
                <div className="flex items-center gap-2">
                  <Package size={14} className="text-accent-cyan" />
                  <span className="text-sm font-medium text-text-primary">Dependencies</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent-cyan/10 text-accent-cyan">{output.dependencies.length}</span>
                </div>
                {expandedDeps ? <ChevronUp size={14} className="text-text-muted" /> : <ChevronDown size={14} className="text-text-muted" />}
              </button>
              <AnimatePresence>
                {expandedDeps && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 space-y-1.5">
                      {output.dependencies.map((dep, i) => (
                        <div key={i} className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-bg-elevated text-xs text-text-secondary font-mono">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                          {dep}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* AI Explain */}
            <button
              onClick={() => setToast({ message: 'AI explanation coming soon', type: 'info' })}
              className="w-full flex items-center gap-2 px-4 py-3 glass rounded-xl border border-border-default hover:border-accent-orange/30 transition-colors"
            >
              <Sparkles size={14} className="text-accent-orange" />
              <span className="text-sm text-text-primary">Explain this code</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
