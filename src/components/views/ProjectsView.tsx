import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Folder, Search, Star, Clock, Plus, MoreHorizontal,
  Workflow, ArrowRight
} from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useWorkflowStore } from '../../stores/workflowStore';
import { demoProjects } from '../../data/demoData';

export default function ProjectsView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const { setView, setToast } = useAppStore();
  const { loadWorkflow } = useWorkflowStore();

  const filtered = demoProjects.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFav = !favoritesOnly || p.isFavorite;
    return matchesSearch && matchesFav;
  });

  const handleOpenProject = (project: typeof demoProjects[0]) => {
    if (project.workflows.length > 0) {
      loadWorkflow(project.workflows[0]);
    }
    setToast({ message: `Opened project: ${project.name}`, type: 'success' });
    setView('canvas');
  };

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-text-primary mb-2">Projects</h1>
            <p className="text-text-secondary">Organize and manage your workflow projects.</p>
          </div>
          <button
            onClick={() => setToast({ message: 'Create project coming soon', type: 'info' })}
            className="flex items-center gap-2 px-4 py-2 bg-accent-orange/10 text-accent-orange rounded-lg text-sm font-medium hover:bg-accent-orange/20 transition-colors"
          >
            <Plus size={16} />
            New Project
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full bg-bg-secondary border border-border-default rounded-lg pl-10 pr-4 py-2.5 text-sm text-text-primary outline-none focus:border-accent-orange transition-colors"
            />
          </div>
          <button
            onClick={() => setFavoritesOnly(!favoritesOnly)}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors ${
              favoritesOnly
                ? 'bg-accent-yellow/10 text-accent-yellow border border-accent-yellow/20'
                : 'bg-bg-secondary text-text-secondary border border-border-default'
            }`}
          >
            <Star size={14} />
            Favorites
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl border border-border-default hover:border-border-hover transition-all duration-200 group"
            >
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-orange/10 flex items-center justify-center">
                    <Folder size={20} className="text-accent-orange" />
                  </div>
                  <div className="flex items-center gap-1">
                    {project.isFavorite && <Star size={14} className="text-accent-yellow fill-accent-yellow" />}
                    <button className="p-1 text-text-muted hover:text-text-primary transition-colors">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </div>

                <h3 className="text-sm font-semibold text-text-primary mb-1">{project.name}</h3>
                <p className="text-xs text-text-secondary leading-relaxed mb-3">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-bg-elevated text-text-muted border border-border-subtle">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
                  <div className="flex items-center gap-3 text-[10px] text-text-muted">
                    <span className="flex items-center gap-1">
                      <Workflow size={10} />
                      {project.workflows.length} workflows
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={10} />
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <button
                    onClick={() => handleOpenProject(project)}
                    className="flex items-center gap-1 text-xs text-accent-orange hover:text-accent-orange-glow font-medium transition-colors opacity-0 group-hover:opacity-100"
                  >
                    Open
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
