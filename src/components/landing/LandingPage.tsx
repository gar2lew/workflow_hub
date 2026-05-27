import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Zap, ArrowRight, Sparkles, GitBranch, Shield, Brain,
  Terminal, Globe, ChevronDown, Play, Layers, Lock,
  BarChart3, FileCode, Users, Workflow
} from 'lucide-react';
import { useAppStore } from '../../stores/appStore';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    const colors = ['#f97316', '#06b6d4', '#a855f7', '#22c55e'];
    particlesRef.current = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouse);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse attraction
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          p.vx += dx * 0.00005;
          p.vy += dy * 0.00005;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });

      // Draw connections
      ctx.globalAlpha = 0.08;
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />;
}

function AnimatedWorkflowPreview() {
  const steps = [
    { icon: Zap, label: 'Trigger', color: '#f97316', delay: 0 },
    { icon: Brain, label: 'AI Analyze', color: '#a855f7', delay: 0.5 },
    { icon: GitBranch, label: 'Decide', color: '#06b6d4', delay: 1 },
    { icon: Shield, label: 'Validate', color: '#22c55e', delay: 1.5 },
    { icon: Terminal, label: 'Execute', color: '#f97316', delay: 2 },
  ];

  return (
    <div className="flex items-center gap-3 px-6 py-4 glass rounded-xl">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-3">
          <motion.div
            initial={{ opacity: 0.3, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: step.delay, duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
            className="flex flex-col items-center gap-1"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${step.color}20`, border: `1px solid ${step.color}40` }}
            >
              <step.icon size={18} style={{ color: step.color }} />
            </div>
            <span className="text-[10px] text-text-muted font-mono">{step.label}</span>
          </motion.div>
          {i < steps.length - 1 && (
            <motion.div
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: step.delay }}
              className="w-6 h-px bg-accent-orange"
            />
          )}
        </div>
      ))}
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc, delay }: { icon: any; title: string; desc: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="glass rounded-xl p-6 hover:border-accent-orange/40 transition-all duration-300 group"
    >
      <div className="w-10 h-10 rounded-lg bg-accent-orange/10 flex items-center justify-center mb-4 group-hover:bg-accent-orange/20 transition-colors">
        <Icon size={20} className="text-accent-orange" />
      </div>
      <h3 className="text-text-primary font-semibold mb-2">{title}</h3>
      <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function LandingPage() {
  const setView = useAppStore((s) => s.setView);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContent = useCallback(() => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary relative overflow-x-hidden">
      <ParticleCanvas />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-strong py-3' : 'py-5 bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent-orange flex items-center justify-center">
              <Workflow size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg text-text-primary">Workflow Forge</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
            <button onClick={scrollToContent} className="hover:text-text-primary transition-colors">Features</button>
            <button onClick={() => setView('templates')} className="hover:text-text-primary transition-colors">Templates</button>
            <button onClick={() => setView('auth')} className="hover:text-text-primary transition-colors">Pricing</button>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setView('auth')}
              className="text-sm text-text-secondary hover:text-text-primary transition-colors px-4 py-2"
            >
              Sign In
            </button>
            <button
              onClick={() => setView('canvas')}
              className="text-sm bg-accent-orange hover:bg-accent-orange-dim text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              <Sparkles size={14} />
              Get Started
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-orange/10 border border-accent-orange/20 text-accent-orange text-xs font-medium mb-8">
            <Sparkles size={12} />
            AI-Native Automation Operating System
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 tracking-tight">
            Describe work.
            <br />
            <span className="text-accent-orange">Deploy systems.</span>
          </h1>

          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            The first AI operating system for business automation. Describe any process in plain English,
            and watch as intelligent agents architect, secure, and deploy production-ready workflows.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => setView('canvas')}
              className="w-full sm:w-auto px-8 py-3.5 bg-accent-orange hover:bg-accent-orange-dim text-white rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent-orange/20"
            >
              <Zap size={18} />
              Build Workflow
            </button>
            <button
              onClick={() => setView('templates')}
              className="w-full sm:w-auto px-8 py-3.5 glass hover:bg-bg-elevated text-text-primary rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Layers size={18} />
              Explore Templates
            </button>
            <button
              onClick={() => setView('canvas')}
              className="w-full sm:w-auto px-8 py-3.5 glass hover:bg-bg-elevated text-text-primary rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Play size={18} />
              Live Demo
            </button>
          </div>

          <AnimatedWorkflowPreview />
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={scrollToContent}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-text-muted hover:text-text-secondary transition-colors"
        >
          <ChevronDown size={24} className="animate-bounce" />
        </motion.button>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              An operating system for automation
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Six intelligent agents collaborate to design, secure, and deploy your workflows —
              from concept to production in minutes, not months.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={Brain}
              title="AI Requirements Engine"
              desc="Describe processes in plain English. Our AI interrogates requirements, detects gaps, and suggests optimizations."
              delay={0}
            />
            <FeatureCard
              icon={GitBranch}
              title="Visual Workflow Canvas"
              desc="Drag-and-drop node graph with 20+ node types. Zoom, pan, multi-select, and animate execution in real-time."
              delay={0.1}
            />
            <FeatureCard
              icon={FileCode}
              title="Multi-Output Code Gen"
              desc="Generate n8n, Python, Bash, Terraform, K8s YAML, GitHub Actions, and more — all production-ready."
              delay={0.2}
            />
            <FeatureCard
              icon={Users}
              title="Agent Orchestration"
              desc="Six specialized AI agents collaborate: Architect, Security, DevOps, Docs, QA, and Governance."
              delay={0.3}
            />
            <FeatureCard
              icon={BarChart3}
              title="Execution Simulator"
              desc="Simulate workflows step-by-step with error injection, retry logic, and cost estimation."
              delay={0.4}
            />
            <FeatureCard
              icon={Lock}
              title="Governance & Risk"
              desc="Enterprise-grade compliance tracking, risk scoring, audit trails, and security analysis."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 py-20 px-6 border-y border-border-subtle">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '10,000+', label: 'Workflows Built' },
            { value: '6', label: 'AI Agents' },
            { value: '20+', label: 'Node Types' },
            { value: '99.9%', label: 'Uptime' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-accent-orange mb-1">{stat.value}</div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <Globe size={40} className="text-accent-orange mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Ready to forge your first workflow?
          </h2>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto">
            Join thousands of teams automating their operations with AI-native workflows.
            Start free, scale infinitely.
          </p>
          <button
            onClick={() => setView('canvas')}
            className="px-8 py-3.5 bg-accent-orange hover:bg-accent-orange-dim text-white rounded-xl font-medium transition-all duration-200 inline-flex items-center gap-2"
          >
            Start Building
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 border-t border-border-subtle">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-accent-orange flex items-center justify-center">
              <Workflow size={14} className="text-white" />
            </div>
            <span className="text-sm text-text-muted">Workflow Forge © 2024</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-text-muted">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Security</span>
            <span>Status</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
