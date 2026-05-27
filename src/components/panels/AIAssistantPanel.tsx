import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, User, Bot, Loader2, Lightbulb, Wand2 } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useWorkflowStore } from '../../stores/workflowStore';

const suggestionPrompts = [
  'Add error handling to all API nodes',
  'Optimize this workflow for cost',
  'Generate documentation for this flow',
  'What security risks do you see?',
  'Can we parallelize these steps?',
];

export default function AIAssistantPanel() {
  const { chatMessages, addChatMessage } = useAppStore();
  const { currentWorkflow } = useWorkflowStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  // Initial welcome message
  useEffect(() => {
    if (chatMessages.length === 0 && currentWorkflow) {
      addChatMessage({
        id: 'welcome',
        role: 'assistant',
        content: `I'm your AI workflow assistant. I can help you design, optimize, and secure "${currentWorkflow.name}". What would you like to do?`,
        timestamp: new Date().toISOString(),
      });
    }
  }, [currentWorkflow, chatMessages.length, addChatMessage]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = {
      id: 'msg-' + Date.now(),
      role: 'user' as const,
      content: input,
      timestamp: new Date().toISOString(),
    };
    addChatMessage(userMsg);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    await new Promise((r) => setTimeout(r, 1500));
    setIsTyping(false);

    const responses = [
      "I've analyzed your workflow. I recommend adding a circuit breaker pattern to the API call nodes and implementing exponential backoff for retries. Would you like me to generate the updated configuration?",
      "Good question! Looking at the current flow, you could parallelize the Okta and Google account provisioning steps since they don't depend on each other. This would reduce execution time by approximately 40%.",
      "I notice the email node is processing PII without encryption. The Security Agent flagged this as a GDPR Article 32 violation. I suggest implementing tokenized data references and enabling TLS for email transmission.",
      "Based on the workflow structure, I can generate n8n JSON, Python orchestrator code, Docker Compose, and Kubernetes manifests. Which format would you prefer?",
    ];

    addChatMessage({
      id: 'resp-' + Date.now(),
      role: 'assistant',
      content: responses[Math.floor(Math.random() * responses.length)],
      timestamp: new Date().toISOString(),
    });
  };

  const handleSuggestion = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border-subtle flex items-center gap-2">
        <div className="w-6 h-6 rounded bg-accent-orange/10 flex items-center justify-center">
          <Sparkles size={14} className="text-accent-orange" />
        </div>
        <span className="text-sm font-medium text-text-primary">AI Assistant</span>
        <div className="ml-auto flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
          <span className="text-[10px] text-text-muted">Online</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {chatMessages.map((msg) => (
          <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-accent-purple/20' : 'bg-accent-orange/20'
            }`}>
              {msg.role === 'user' ? <User size={12} className="text-accent-purple" /> : <Bot size={12} className="text-accent-orange" />}
            </div>
            <div className={`max-w-[85%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'bg-accent-purple/10 text-text-primary'
                : 'bg-bg-elevated text-text-secondary'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}

        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-2"
            >
              <div className="w-6 h-6 rounded-full bg-accent-orange/20 flex items-center justify-center shrink-0">
                <Bot size={12} className="text-accent-orange" />
              </div>
              <div className="bg-bg-elevated px-3 py-2 rounded-xl flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {chatMessages.length < 3 && (
        <div className="px-4 py-2 border-t border-border-subtle">
          <div className="flex items-center gap-1.5 mb-2">
            <Lightbulb size={12} className="text-accent-yellow" />
            <span className="text-[10px] text-text-muted uppercase tracking-wider">Suggestions</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {suggestionPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSuggestion(prompt)}
                className="text-[11px] px-2 py-1 rounded-md bg-bg-elevated text-text-muted hover:text-text-primary hover:bg-bg-secondary border border-border-subtle transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3 border-t border-border-subtle">
        <div className="flex items-center gap-2 bg-bg-secondary border border-border-default rounded-xl px-3 py-2 focus-within:border-accent-orange/40 transition-colors">
          <Wand2 size={14} className="text-text-muted shrink-0" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask the AI assistant..."
            className="flex-1 bg-transparent text-sm text-text-primary outline-none placeholder:text-text-dim"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="p-1.5 rounded-lg bg-accent-orange/10 text-accent-orange hover:bg-accent-orange/20 disabled:opacity-30 transition-colors"
          >
            {isTyping ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
}
