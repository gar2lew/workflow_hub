import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, Filter, Layers, Zap, Shield, BarChart3, FileText,
  Code2, Users, ArrowRight, Star, Clock, Puzzle
} from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useWorkflowStore } from '../../stores/workflowStore';
import { demoTemplates } from '../../data/demoData';

const categories = ['All', 'HR', 'Finance', 'IT', 'Security', 'Marketing', 'Operations', 'AI Automation', 'DevOps'];

const categoryIcons: Record<string, any> = {
  All: Layers, HR: Users, Finance: BarChart3, IT: Puzzle,
  Security: Shield, Marketing: Zap, Operations: Clock,
  'AI Automation': FileText, DevOps: Code2,
};

export default function TemplatesView() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { setView, setToast } = useAppStore();
  const { loadWorkflow: _loadWorkflow } = useWorkflowStore();

  const filtered = demoTemplates.filter((t) => {
    const matchesCategory = activeCategory === 'All' || t.category === activeCategory;
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleUseTemplate = (template: typeof demoTemplates[0]) => {
    setToast({ message: `Loaded template: ${template.name}`, type: 'success' });
    setView('canvas');
  };

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Template Marketplace</h1>
          <p className="text-text-secondary">Pre-built workflows designed by industry experts and AI agents.</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates..."
              className="w-full bg-bg-secondary border border-border-default rounded-lg pl-10 pr-4 py-2.5 text-sm text-text-primary outline-none focus:border-accent-orange transition-colors"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-text-muted" />
            <span className="text-xs text-text-muted">{filtered.length} templates</span>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat] || Layers;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-accent-orange/10 text-accent-orange border border-accent-orange/20'
                    : 'bg-bg-secondary text-text-secondary border border-border-default hover:bg-bg-elevated'
                }`}
              >
                <Icon size={12} />
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((template, i) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl border border-border-default hover:border-border-hover transition-all duration-200 group overflow-hidden"
            >
              {/* Preview */}
              <div className="h-32 bg-bg-secondary border-b border-border-subtle relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-2 opacity-40">
                    {template.previewNodes.slice(0, 3).map((_n, idx) => (
                      <div key={idx} className="w-8 h-8 rounded-lg bg-bg-elevated border border-border-default flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-accent-orange" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    template.complexity === 'Simple' ? 'bg-accent-green/10 text-accent-green' :
                    template.complexity === 'Moderate' ? 'bg-accent-yellow/10 text-accent-yellow' :
                    template.complexity === 'Complex' ? 'bg-accent-orange/10 text-accent-orange' :
                    'bg-accent-red/10 text-accent-red'
                  }`}>
                    {template.complexity}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-semibold text-text-primary">{template.name}</h3>
                  <button className="text-text-muted hover:text-accent-yellow transition-colors">
                    <Star size={14} />
                  </button>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed mb-3">{template.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {template.integrations.slice(0, 3).map((int) => (
                    <span key={int} className="text-[10px] px-1.5 py-0.5 rounded bg-bg-elevated text-text-muted border border-border-subtle">
                      {int}
                    </span>
                  ))}
                  {template.integrations.length > 3 && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-bg-elevated text-text-muted">
                      +{template.integrations.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-text-muted">{template.nodes} nodes</span>
                    <span className="text-[10px] text-accent-green font-medium">{template.roi}</span>
                  </div>
                  <button
                    onClick={() => handleUseTemplate(template)}
                    className="flex items-center gap-1 text-xs text-accent-orange hover:text-accent-orange-glow font-medium transition-colors"
                  >
                    Use Template
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
