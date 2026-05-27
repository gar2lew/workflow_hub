import type { Workflow, Template, Agent, Project, LogEntry, GovernanceReport, CodeOutput } from '../types';

export const demoAgents: Agent[] = [
  {
    id: 'architect',
    name: 'Architect',
    role: 'System Design',
    avatar: '🏗️',
    color: '#f97316',
    status: 'active',
    personality: 'Methodical and forward-thinking. Focuses on scalability and maintainability.',
    lastMessage: 'I recommend adding a circuit breaker pattern to the API call nodes to handle downstream failures gracefully.',
    recommendations: [
      { id: 'r1', agentId: 'architect', type: 'suggestion', message: 'Add retry logic with exponential backoff for external API calls', nodeId: 'api-1', timestamp: new Date().toISOString() },
      { id: 'r2', agentId: 'architect', type: 'optimization', message: 'Consider parallelizing the approval and notification steps', timestamp: new Date().toISOString() },
    ],
  },
  {
    id: 'security',
    name: 'Sentinel',
    role: 'Security Analysis',
    avatar: '🛡️',
    color: '#ef4444',
    status: 'thinking',
    personality: 'Paranoid and thorough. Questions every data flow and access pattern.',
    lastMessage: 'The email node is processing PII without encryption. This violates GDPR Article 32.',
    recommendations: [
      { id: 'r3', agentId: 'security', type: 'warning', message: 'PII detected in email node - encryption required', nodeId: 'email-1', timestamp: new Date().toISOString() },
      { id: 'r4', agentId: 'security', type: 'error', message: 'Hardcoded API key detected in script node', nodeId: 'script-1', timestamp: new Date().toISOString() },
    ],
  },
  {
    id: 'devops',
    name: 'Deployer',
    role: 'Infrastructure',
    avatar: '🚀',
    color: '#22c55e',
    status: 'idle',
    personality: 'Pragmatic and efficiency-focused. Loves automation and monitoring.',
    lastMessage: 'I can generate Kubernetes manifests and Terraform modules for this workflow.',
    recommendations: [
      { id: 'r5', agentId: 'devops', type: 'suggestion', message: 'Add health check endpoint for monitoring', timestamp: new Date().toISOString() },
      { id: 'r6', agentId: 'devops', type: 'optimization', message: 'Use serverless functions to reduce idle costs by 60%', timestamp: new Date().toISOString() },
    ],
  },
  {
    id: 'docs',
    name: 'Scribe',
    role: 'Documentation',
    avatar: '📝',
    color: '#a855f7',
    status: 'active',
    personality: 'Detail-oriented and articulate. Creates comprehensive documentation.',
    lastMessage: 'Generating executive summary and technical documentation for the onboarding workflow.',
    recommendations: [
      { id: 'r7', agentId: 'docs', type: 'suggestion', message: 'Add inline documentation for each decision branch', timestamp: new Date().toISOString() },
    ],
  },
  {
    id: 'qa',
    name: 'Validator',
    role: 'Quality Assurance',
    avatar: '🔍',
    color: '#06b6d4',
    status: 'idle',
    personality: 'Skeptical and systematic. Tests edge cases and failure modes.',
    lastMessage: 'I found 3 potential race conditions in the concurrent approval process.',
    recommendations: [
      { id: 'r8', agentId: 'qa', type: 'warning', message: 'Race condition: two approvers might conflict', timestamp: new Date().toISOString() },
    ],
  },
  {
    id: 'governance',
    name: 'Auditor',
    role: 'Compliance',
    avatar: '⚖️',
    color: '#eab308',
    status: 'thinking',
    personality: 'Regulation-aware and risk-averse. Ensures compliance frameworks.',
    lastMessage: 'This workflow touches SOC 2 Type II, GDPR, and HIPAA boundaries. Review required.',
    recommendations: [
      { id: 'r9', agentId: 'governance', type: 'warning', message: 'Data retention policy not defined for employee records', timestamp: new Date().toISOString() },
      { id: 'r10', agentId: 'governance', type: 'suggestion', message: 'Add audit log for all approval actions', timestamp: new Date().toISOString() },
    ],
  },
];

export const onboardingWorkflow: Workflow = {
  id: 'wf-onboarding-001',
  name: 'Employee Onboarding Automation',
  description: 'End-to-end employee onboarding workflow with HRIS integration, IT provisioning, and compliance checks.',
  category: 'HR',
  complexity: 'Complex',
  tags: ['hr', 'onboarding', 'compliance', 'it-provisioning'],
  integrations: ['Slack', 'Google Workspace', 'Okta', 'BambooHR', 'Jira'],
  roi: '$45,000/year',
  version: 1,
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-03-20T14:30:00Z',
  nodes: [
    { id: 'trigger-1', type: 'trigger', position: { x: 100, y: 200 }, data: { label: 'New Hire Submitted', description: 'Triggered when HR submits new hire form', icon: 'zap', status: 'success' } },
    { id: 'decision-1', type: 'decision', position: { x: 300, y: 200 }, data: { label: 'Background Check?', description: 'Check if background check is required', icon: 'git-branch', status: 'idle' } },
    { id: 'api-1', type: 'api', position: { x: 500, y: 100 }, data: { label: 'Run Background Check', description: 'Call Checkr API for background verification', icon: 'shield', status: 'idle', agent: 'security' } },
    { id: 'delay-1', type: 'delay', position: { x: 500, y: 300 }, data: { label: 'Wait 24h', description: 'Buffer for manual review', icon: 'clock', status: 'idle' } },
    { id: 'ai-1', type: 'ai', position: { x: 700, y: 200 }, data: { label: 'Classify Role', description: 'AI determines role type and access level', icon: 'brain', status: 'idle', agent: 'architect' } },
    { id: 'api-2', type: 'api', position: { x: 900, y: 100 }, data: { label: 'Create Okta Account', description: 'Provision SSO account', icon: 'key', status: 'idle' } },
    { id: 'api-3', type: 'api', position: { x: 900, y: 300 }, data: { label: 'Create Google Account', description: 'Provision Workspace account', icon: 'mail', status: 'idle' } },
    { id: 'email-1', type: 'email', position: { x: 1100, y: 200 }, data: { label: 'Send Welcome Email', description: 'Personalized onboarding email', icon: 'send', status: 'warning', agent: 'security' } },
    { id: 'slack-1', type: 'slack', position: { x: 1300, y: 100 }, data: { label: 'Notify Team', description: 'Post to #new-hires channel', icon: 'message-square', status: 'idle' } },
    { id: 'approval-1', type: 'approval', position: { x: 1300, y: 300 }, data: { label: 'Manager Approval', description: 'Approve equipment request', icon: 'user-check', status: 'idle' } },
    { id: 'db-1', type: 'database', position: { x: 1500, y: 200 }, data: { label: 'Update HRIS', description: 'Mark onboarding complete', icon: 'database', status: 'idle' } },
  ],
  edges: [
    { id: 'e1', source: 'trigger-1', target: 'decision-1', animated: true },
    { id: 'e2', source: 'decision-1', target: 'api-1', label: 'Yes' },
    { id: 'e3', source: 'decision-1', target: 'delay-1', label: 'No' },
    { id: 'e4', source: 'api-1', target: 'ai-1' },
    { id: 'e5', source: 'delay-1', target: 'ai-1' },
    { id: 'e6', source: 'ai-1', target: 'api-2', label: 'IT' },
    { id: 'e7', source: 'ai-1', target: 'api-3', label: 'General' },
    { id: 'e8', source: 'api-2', target: 'email-1' },
    { id: 'e9', source: 'api-3', target: 'email-1' },
    { id: 'e10', source: 'email-1', target: 'slack-1' },
    { id: 'e11', source: 'email-1', target: 'approval-1' },
    { id: 'e12', source: 'slack-1', target: 'db-1' },
    { id: 'e13', source: 'approval-1', target: 'db-1' },
  ],
};

export const emailTriageWorkflow: Workflow = {
  id: 'wf-email-002',
  name: 'AI Email Triage',
  description: 'Intelligent email classification and routing using LLM analysis.',
  category: 'Operations',
  complexity: 'Moderate',
  tags: ['ai', 'email', 'operations', 'classification'],
  integrations: ['Gmail', 'Slack', 'Zendesk', 'OpenAI'],
  roi: '$28,000/year',
  version: 2,
  createdAt: '2024-02-01T09:00:00Z',
  updatedAt: '2024-03-15T11:00:00Z',
  nodes: [
    { id: 't1', type: 'trigger', position: { x: 100, y: 200 }, data: { label: 'New Email', icon: 'zap', status: 'success' } },
    { id: 't2', type: 'ai', position: { x: 300, y: 200 }, data: { label: 'Classify Intent', icon: 'brain', status: 'idle' } },
    { id: 't3', type: 'decision', position: { x: 500, y: 200 }, data: { label: 'Urgent?', icon: 'git-branch', status: 'idle' } },
    { id: 't4', type: 'slack', position: { x: 700, y: 100 }, data: { label: 'Alert Team', icon: 'message-square', status: 'idle' } },
    { id: 't5', type: 'api', position: { x: 700, y: 300 }, data: { label: 'Create Ticket', icon: 'ticket', status: 'idle' } },
    { id: 't6', type: 'email', position: { x: 900, y: 200 }, data: { label: 'Auto-Reply', icon: 'send', status: 'idle' } },
  ],
  edges: [
    { id: 'te1', source: 't1', target: 't2', animated: true },
    { id: 'te2', source: 't2', target: 't3' },
    { id: 'te3', source: 't3', target: 't4', label: 'Yes' },
    { id: 'te4', source: 't3', target: 't5', label: 'No' },
    { id: 'te5', source: 't4', target: 't6' },
    { id: 'te6', source: 't5', target: 't6' },
  ],
};

export const invoiceApprovalWorkflow: Workflow = {
  id: 'wf-invoice-003',
  name: 'Invoice Approval Pipeline',
  description: 'Automated invoice processing with OCR, validation, and multi-tier approval.',
  category: 'Finance',
  complexity: 'Enterprise',
  tags: ['finance', 'invoice', 'approval', 'ocr'],
  integrations: ['SAP', 'Stripe', 'Slack', 'DocuSign'],
  roi: '$120,000/year',
  version: 3,
  createdAt: '2024-01-20T08:00:00Z',
  updatedAt: '2024-03-22T16:00:00Z',
  nodes: [
    { id: 'i1', type: 'trigger', position: { x: 100, y: 200 }, data: { label: 'Invoice Received', icon: 'zap', status: 'success' } },
    { id: 'i2', type: 'file', position: { x: 300, y: 200 }, data: { label: 'OCR Extract', icon: 'file-text', status: 'idle' } },
    { id: 'i3', type: 'ai', position: { x: 500, y: 200 }, data: { label: 'Validate Amount', icon: 'brain', status: 'idle' } },
    { id: 'i4', type: 'decision', position: { x: 700, y: 200 }, data: { label: 'Under $5K?', icon: 'git-branch', status: 'idle' } },
    { id: 'i5', type: 'approval', position: { x: 900, y: 100 }, data: { label: 'Manager Approval', icon: 'user-check', status: 'idle' } },
    { id: 'i6', type: 'approval', position: { x: 900, y: 300 }, data: { label: 'CFO Approval', icon: 'user-check', status: 'idle' } },
    { id: 'i7', type: 'api', position: { x: 1100, y: 200 }, data: { label: 'Process Payment', icon: 'credit-card', status: 'idle' } },
  ],
  edges: [
    { id: 'ie1', source: 'i1', target: 'i2', animated: true },
    { id: 'ie2', source: 'i2', target: 'i3' },
    { id: 'ie3', source: 'i3', target: 'i4' },
    { id: 'ie4', source: 'i4', target: 'i5', label: 'Yes' },
    { id: 'ie5', source: 'i4', target: 'i6', label: 'No' },
    { id: 'ie6', source: 'i5', target: 'i7' },
    { id: 'ie7', source: 'i6', target: 'i7' },
  ],
};

export const securityIncidentWorkflow: Workflow = {
  id: 'wf-sec-004',
  name: 'Security Incident Response',
  description: 'Automated security incident triage and response orchestration.',
  category: 'Security',
  complexity: 'Enterprise',
  tags: ['security', 'incident', 'response', 'soar'],
  integrations: ['Splunk', 'PagerDuty', 'Slack', 'ServiceNow', 'VirusTotal'],
  roi: '$200,000/year',
  version: 1,
  createdAt: '2024-03-01T00:00:00Z',
  updatedAt: '2024-03-20T00:00:00Z',
  nodes: [
    { id: 's1', type: 'trigger', position: { x: 100, y: 200 }, data: { label: 'SIEM Alert', icon: 'zap', status: 'success' } },
    { id: 's2', type: 'api', position: { x: 300, y: 200 }, data: { label: 'Enrich IOC', icon: 'search', status: 'idle' } },
    { id: 's3', type: 'ai', position: { x: 500, y: 200 }, data: { label: 'Severity Score', icon: 'brain', status: 'idle' } },
    { id: 's4', type: 'decision', position: { x: 700, y: 200 }, data: { label: 'Critical?', icon: 'git-branch', status: 'idle' } },
    { id: 's5', type: 'api', position: { x: 900, y: 100 }, data: { label: 'Page On-Call', icon: 'bell', status: 'idle' } },
    { id: 's6', type: 'script', position: { x: 900, y: 300 }, data: { label: 'Isolate Host', icon: 'terminal', status: 'idle' } },
    { id: 's7', type: 'slack', position: { x: 1100, y: 200 }, data: { label: 'War Room', icon: 'message-square', status: 'idle' } },
  ],
  edges: [
    { id: 'se1', source: 's1', target: 's2', animated: true },
    { id: 'se2', source: 's2', target: 's3' },
    { id: 'se3', source: 's3', target: 's4' },
    { id: 'se4', source: 's4', target: 's5', label: 'Yes' },
    { id: 'se5', source: 's4', target: 's6', label: 'No' },
    { id: 'se6', source: 's5', target: 's7' },
    { id: 'se7', source: 's6', target: 's7' },
  ],
};

export const docGenWorkflow: Workflow = {
  id: 'wf-doc-005',
  name: 'Document Generation Pipeline',
  description: 'AI-powered document generation with review and approval workflow.',
  category: 'AI Automation',
  complexity: 'Complex',
  tags: ['ai', 'documents', 'generation', 'legal'],
  integrations: ['OpenAI', 'Google Docs', 'DocuSign', 'SharePoint'],
  roi: '$65,000/year',
  version: 2,
  createdAt: '2024-02-10T10:00:00Z',
  updatedAt: '2024-03-18T14:00:00Z',
  nodes: [
    { id: 'd1', type: 'trigger', position: { x: 100, y: 200 }, data: { label: 'Template Selected', icon: 'zap', status: 'success' } },
    { id: 'd2', type: 'api', position: { x: 300, y: 200 }, data: { label: 'Fetch Data', icon: 'database', status: 'idle' } },
    { id: 'd3', type: 'ai', position: { x: 500, y: 200 }, data: { label: 'Generate Draft', icon: 'brain', status: 'idle' } },
    { id: 'd4', type: 'approval', position: { x: 700, y: 200 }, data: { label: 'Legal Review', icon: 'user-check', status: 'idle' } },
    { id: 'd5', type: 'ai', position: { x: 900, y: 200 }, data: { label: 'Final Polish', icon: 'brain', status: 'idle' } },
    { id: 'd6', type: 'file', position: { x: 1100, y: 200 }, data: { label: 'Export PDF', icon: 'file-text', status: 'idle' } },
  ],
  edges: [
    { id: 'de1', source: 'd1', target: 'd2', animated: true },
    { id: 'de2', source: 'd2', target: 'd3' },
    { id: 'de3', source: 'd3', target: 'd4' },
    { id: 'de4', source: 'd4', target: 'd5' },
    { id: 'de5', source: 'd5', target: 'd6' },
  ],
};

export const codeReviewWorkflow: Workflow = {
  id: 'wf-code-006',
  name: 'Multi-Agent Code Review',
  description: 'Automated code review with multiple AI agents specializing in different aspects.',
  category: 'DevOps',
  complexity: 'Complex',
  tags: ['devops', 'code-review', 'ai', 'github'],
  integrations: ['GitHub', 'OpenAI', 'SonarQube', 'Slack'],
  roi: '$85,000/year',
  version: 1,
  createdAt: '2024-03-05T09:00:00Z',
  updatedAt: '2024-03-21T13:00:00Z',
  nodes: [
    { id: 'c1', type: 'trigger', position: { x: 100, y: 200 }, data: { label: 'PR Opened', icon: 'zap', status: 'success' } },
    { id: 'c2', type: 'api', position: { x: 300, y: 100 }, data: { label: 'Fetch Diff', icon: 'git-pull-request', status: 'idle' } },
    { id: 'c3', type: 'ai', position: { x: 500, y: 100 }, data: { label: 'Security Review', icon: 'shield', status: 'idle', agent: 'security' } },
    { id: 'c4', type: 'ai', position: { x: 500, y: 200 }, data: { label: 'Performance Review', icon: 'gauge', status: 'idle', agent: 'architect' } },
    { id: 'c5', type: 'ai', position: { x: 500, y: 300 }, data: { label: 'Style Review', icon: 'paintbrush', status: 'idle', agent: 'qa' } },
    { id: 'c6', type: 'decision', position: { x: 700, y: 200 }, data: { label: 'All Pass?', icon: 'git-branch', status: 'idle' } },
    { id: 'c7', type: 'slack', position: { x: 900, y: 100 }, data: { label: 'Notify Team', icon: 'message-square', status: 'idle' } },
    { id: 'c8', type: 'api', position: { x: 900, y: 300 }, data: { label: 'Request Changes', icon: 'git-pull-request', status: 'idle' } },
  ],
  edges: [
    { id: 'ce1', source: 'c1', target: 'c2', animated: true },
    { id: 'ce2', source: 'c2', target: 'c3' },
    { id: 'ce3', source: 'c2', target: 'c4' },
    { id: 'ce4', source: 'c2', target: 'c5' },
    { id: 'ce5', source: 'c3', target: 'c6' },
    { id: 'ce6', source: 'c4', target: 'c6' },
    { id: 'ce7', source: 'c5', target: 'c6' },
    { id: 'ce8', source: 'c6', target: 'c7', label: 'Yes' },
    { id: 'ce9', source: 'c6', target: 'c8', label: 'No' },
  ],
};

export const allWorkflows = [
  onboardingWorkflow,
  emailTriageWorkflow,
  invoiceApprovalWorkflow,
  securityIncidentWorkflow,
  docGenWorkflow,
  codeReviewWorkflow,
];

export const demoTemplates: Template[] = [
  {
    id: 'tmpl-1',
    name: 'Employee Onboarding',
    description: 'Complete onboarding with IT provisioning, access management, and welcome sequences.',
    category: 'HR',
    complexity: 'Complex',
    roi: '$45,000/year',
    integrations: ['Slack', 'Google Workspace', 'Okta'],
    deploymentDifficulty: 'Medium',
    nodes: 11,
    previewNodes: onboardingWorkflow.nodes.slice(0, 5),
    previewEdges: onboardingWorkflow.edges.slice(0, 4),
    tags: ['hr', 'onboarding'],
  },
  {
    id: 'tmpl-2',
    name: 'AI Email Triage',
    description: 'Intelligent email classification and routing using LLM analysis.',
    category: 'Operations',
    complexity: 'Moderate',
    roi: '$28,000/year',
    integrations: ['Gmail', 'Slack', 'OpenAI'],
    deploymentDifficulty: 'Easy',
    nodes: 6,
    previewNodes: emailTriageWorkflow.nodes.slice(0, 4),
    previewEdges: emailTriageWorkflow.edges.slice(0, 3),
    tags: ['ai', 'email'],
  },
  {
    id: 'tmpl-3',
    name: 'Invoice Approval',
    description: 'Automated invoice processing with OCR, validation, and multi-tier approval.',
    category: 'Finance',
    complexity: 'Enterprise',
    roi: '$120,000/year',
    integrations: ['SAP', 'Stripe', 'DocuSign'],
    deploymentDifficulty: 'Hard',
    nodes: 7,
    previewNodes: invoiceApprovalWorkflow.nodes.slice(0, 4),
    previewEdges: invoiceApprovalWorkflow.edges.slice(0, 3),
    tags: ['finance', 'invoice'],
  },
  {
    id: 'tmpl-4',
    name: 'Security Incident Response',
    description: 'Automated security incident triage and response orchestration.',
    category: 'Security',
    complexity: 'Enterprise',
    roi: '$200,000/year',
    integrations: ['Splunk', 'PagerDuty', 'ServiceNow'],
    deploymentDifficulty: 'Hard',
    nodes: 7,
    previewNodes: securityIncidentWorkflow.nodes.slice(0, 4),
    previewEdges: securityIncidentWorkflow.edges.slice(0, 3),
    tags: ['security', 'incident'],
  },
  {
    id: 'tmpl-5',
    name: 'Document Generation',
    description: 'AI-powered document generation with review and approval workflow.',
    category: 'AI Automation',
    complexity: 'Complex',
    roi: '$65,000/year',
    integrations: ['OpenAI', 'Google Docs', 'DocuSign'],
    deploymentDifficulty: 'Medium',
    nodes: 6,
    previewNodes: docGenWorkflow.nodes.slice(0, 4),
    previewEdges: docGenWorkflow.edges.slice(0, 3),
    tags: ['ai', 'documents'],
  },
  {
    id: 'tmpl-6',
    name: 'Multi-Agent Code Review',
    description: 'Automated code review with multiple AI agents.',
    category: 'DevOps',
    complexity: 'Complex',
    roi: '$85,000/year',
    integrations: ['GitHub', 'OpenAI', 'SonarQube'],
    deploymentDifficulty: 'Medium',
    nodes: 8,
    previewNodes: codeReviewWorkflow.nodes.slice(0, 4),
    previewEdges: codeReviewWorkflow.edges.slice(0, 3),
    tags: ['devops', 'code-review'],
  },
  {
    id: 'tmpl-7',
    name: 'Customer Support Escalation',
    description: 'Smart ticket routing and escalation based on sentiment and urgency.',
    category: 'Operations',
    complexity: 'Moderate',
    roi: '$52,000/year',
    integrations: ['Zendesk', 'Slack', 'Salesforce'],
    deploymentDifficulty: 'Easy',
    nodes: 8,
    previewNodes: [],
    previewEdges: [],
    tags: ['support', 'escalation'],
  },
  {
    id: 'tmpl-8',
    name: 'Marketing Campaign Launch',
    description: 'End-to-end campaign orchestration across multiple channels.',
    category: 'Marketing',
    complexity: 'Complex',
    roi: '$95,000/year',
    integrations: ['HubSpot', 'Mailchimp', 'Google Ads', 'Meta'],
    deploymentDifficulty: 'Medium',
    nodes: 12,
    previewNodes: [],
    previewEdges: [],
    tags: ['marketing', 'campaign'],
  },
];

export const demoProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'HR Automation Suite',
    description: 'Complete HR process automation including onboarding, offboarding, and compliance.',
    workflows: [onboardingWorkflow],
    tags: ['hr', 'enterprise'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-03-20T14:30:00Z',
    isFavorite: true,
  },
  {
    id: 'proj-2',
    name: 'Finance Operations',
    description: 'Invoice processing, expense management, and financial reporting automation.',
    workflows: [invoiceApprovalWorkflow],
    tags: ['finance', 'accounting'],
    createdAt: '2024-02-01T09:00:00Z',
    updatedAt: '2024-03-22T16:00:00Z',
    isFavorite: false,
  },
  {
    id: 'proj-3',
    name: 'Security Operations Center',
    description: 'SOC automation, incident response, and threat intelligence workflows.',
    workflows: [securityIncidentWorkflow],
    tags: ['security', 'soc'],
    createdAt: '2024-03-01T00:00:00Z',
    updatedAt: '2024-03-20T00:00:00Z',
    isFavorite: true,
  },
];

export const demoGovernanceReport: GovernanceReport = {
  overallScore: 72,
  risks: [
    { id: 'risk-1', category: 'security', severity: 'high', title: 'Unencrypted PII in Email Node', description: 'The welcome email node processes employee personal information without encryption.', nodeId: 'email-1', mitigation: 'Enable email encryption and use tokenized data references.', score: 15 },
    { id: 'risk-2', category: 'data', severity: 'medium', title: 'Missing Data Retention Policy', description: 'No retention policy defined for employee records in the database node.', mitigation: 'Add automated data lifecycle management with 7-year retention.', score: 8 },
    { id: 'risk-3', category: 'compliance', severity: 'medium', title: 'GDPR Article 32 Violation', description: 'Background check data may be stored beyond necessary duration.', mitigation: 'Implement automatic deletion after 90 days post-verification.', score: 10 },
    { id: 'risk-4', category: 'reliability', severity: 'low', title: 'Single Point of Failure', description: 'Okta provisioning has no fallback identity provider.', mitigation: 'Add secondary IdP or manual provisioning fallback.', score: 5 },
    { id: 'risk-5', category: 'cost', severity: 'low', title: 'API Call Inefficiency', description: 'Multiple sequential API calls could be batched.', mitigation: 'Implement request batching for Google Workspace API.', score: 3 },
    { id: 'risk-6', category: 'ai', severity: 'medium', title: 'AI Hallucination Risk', description: 'Role classification AI may misclassify sensitive roles.', mitigation: 'Add human-in-the-loop validation for high-privilege roles.', score: 7 },
  ],
  dataSensitivity: 'high',
  apiExposure: 4,
  credentialCount: 3,
  failurePoints: 2,
  complianceConcerns: ['GDPR', 'SOC 2 Type II', 'CCPA'],
  aiHallucinationRisk: 0.23,
  estimatedCost: 340.5,
};

export const demoCodeOutputs: CodeOutput[] = [
  {
    language: 'json',
    filename: 'workflow.n8n.json',
    code: `{
  "name": "Employee Onboarding Automation",
  "nodes": [
    {
      "type": "n8n-nodes-base.webhook",
      "name": "New Hire Webhook",
      "webhookUri": "https://forge.internal/hooks/onboarding"
    },
    {
      "type": "n8n-nodes-base.if",
      "name": "Background Check Required?",
      "condition": "={{ $json.requiresBackgroundCheck }}"
    },
    {
      "type": "n8n-nodes-base.httpRequest",
      "name": "Checkr Background Check",
      "url": "https://api.checkr.com/v1/reports",
      "method": "POST",
      "headers": {
        "Authorization": "Bearer {{ $env.CHECKR_API_KEY }}"
      }
    },
    {
      "type": "n8n-nodes-base.openAi",
      "name": "Classify Role with GPT-4",
      "model": "gpt-4-turbo-preview",
      "prompt": "Classify the following role for IT access level: {{ $json.jobTitle }}"
    },
    {
      "type": "n8n-nodes-base.okta",
      "name": "Create Okta User",
      "operation": "create",
      "profile": {
        "firstName": "={{ $json.firstName }}",
        "lastName": "={{ $json.lastName }}",
        "email": "={{ $json.email }}",
        "login": "={{ $json.email }}"
      }
    },
    {
      "type": "n8n-nodes-base.googleWorkspaceAdmin",
      "name": "Create Google Account",
      "operation": "userCreate",
      "primaryEmail": "={{ $json.email }}"
    },
    {
      "type": "n8n-nodes-base.sendEmail",
      "name": "Send Welcome Email",
      "to": "={{ $json.email }}",
      "subject": "Welcome to the team!",
      "html": "<h1>Welcome {{ $json.firstName }}!</h1>"
    },
    {
      "type": "n8n-nodes-base.slack",
      "name": "Notify #new-hires",
      "channel": "#new-hires",
      "text": "🎉 New team member starting: {{ $json.firstName }} {{ $json.lastName }}"
    }
  ],
  "connections": {
    "New Hire Webhook": {
      "main": [[{"node": "Background Check Required?"}]]
    }
  }
}`,
    dependencies: ['n8n-nodes-base', 'n8n-nodes-base.okta', 'n8n-nodes-base.googleWorkspaceAdmin'],
    securityWarnings: ['Ensure CHECKR_API_KEY is stored in environment variables', 'Validate webhook signature to prevent spoofing'],
  },
  {
    language: 'python',
    filename: 'onboarding_pipeline.py',
    code: `import asyncio
import os
from datetime import datetime, timedelta
from typing import Dict, Any
import httpx
from pydantic import BaseModel, EmailStr

class Employee(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    job_title: str
    department: str
    start_date: datetime
    requires_background_check: bool = True

class OnboardingOrchestrator:
    def __init__(self):
        self.checkr_key = os.getenv("CHECKR_API_KEY")
        self.okta_token = os.getenv("OKTA_API_TOKEN")
        self.google_admin = os.getenv("GOOGLE_ADMIN_CREDENTIALS")
        self.slack_token = os.getenv("SLACK_BOT_TOKEN")
    
    async def run(self, employee: Employee) -> Dict[str, Any]:
        results = {"employee": employee.email, "steps": []}
        
        # Step 1: Background Check
        if employee.requires_background_check:
            report = await self._run_background_check(employee)
            results["steps"].append({"step": "background_check", "status": "completed", "report_id": report["id"]})
        
        # Step 2: AI Role Classification
        access_level = await self._classify_role(employee.job_title, employee.department)
        results["steps"].append({"step": "role_classification", "access_level": access_level})
        
        # Step 3: Parallel Provisioning
        await asyncio.gather(
            self._create_okta_account(employee, access_level),
            self._create_google_account(employee),
        )
        results["steps"].append({"step": "provisioning", "status": "completed"})
        
        # Step 4: Notifications
        await asyncio.gather(
            self._send_welcome_email(employee),
            self._notify_team(employee),
        )
        results["steps"].append({"step": "notifications", "status": "completed"})
        
        return results
    
    async def _run_background_check(self, emp: Employee) -> Dict:
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                "https://api.checkr.com/v1/reports",
                auth=(self.checkr_key, ""),
                json={"candidate_id": emp.email, "package": "premium"}
            )
            resp.raise_for_status()
            return resp.json()
    
    async def _classify_role(self, title: str, dept: str) -> str:
        # Integration with OpenAI for role classification
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Authorization": f"Bearer {os.getenv('OPENAI_API_KEY')}"},
                json={
                    "model": "gpt-4-turbo-preview",
                    "messages": [
                        {"role": "system", "content": "Classify IT access level: basic, standard, elevated, admin"},
                        {"role": "user", "content": f"Job: {title}, Department: {dept}"}
                    ]
                }
            )
            return resp.json()["choices"][0]["message"]["content"].strip().lower()
    
    async def _create_okta_account(self, emp: Employee, level: str):
        async with httpx.AsyncClient() as client:
            await client.post(
                "https://forge.okta.com/api/v1/users",
                headers={"Authorization": f"SSWS {self.okta_token}"},
                json={
                    "profile": {
                        "firstName": emp.first_name,
                        "lastName": emp.last_name,
                        "email": emp.email,
                        "login": emp.email,
                        "accessLevel": level
                    }
                }
            )
    
    async def _create_google_account(self, emp: Employee):
        # Google Admin SDK integration
        pass
    
    async def _send_welcome_email(self, emp: Employee):
        # Email service integration
        pass
    
    async def _notify_team(self, emp: Employee):
        async with httpx.AsyncClient() as client:
            await client.post(
                "https://slack.com/api/chat.postMessage",
                headers={"Authorization": f"Bearer {self.slack_token}"},
                json={"channel": "#new-hires", "text": f"🎉 Welcome {emp.first_name} {emp.last_name}!"}
            )

if __name__ == "__main__":
    emp = Employee(
        first_name="Jane",
        last_name="Doe",
        email="jane.doe@company.com",
        job_title="Senior Software Engineer",
        department="Engineering",
        start_date=datetime.now() + timedelta(days=14)
    )
    orchestrator = OnboardingOrchestrator()
    result = asyncio.run(orchestrator.run(emp))
    print(result)`,
    dependencies: ['httpx', 'pydantic', 'python-dotenv'],
    securityWarnings: ['Store all API keys in environment variables', 'Implement rate limiting for background check API', 'Validate all inputs before processing'],
  },
  {
    language: 'yaml',
    filename: 'docker-compose.yml',
    code: `version: '3.8'

services:
  workflow-forge:
    build: .
    container_name: forge-orchestrator
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://forge:$\{DB_PASSWORD\}@postgres:5432/forge
      - REDIS_URL=redis://redis:6379
      - OPENAI_API_KEY=$\{OPENAI_API_KEY\}
      - CHECKR_API_KEY=$\{CHECKR_API_KEY\}
      - OKTA_API_TOKEN=$\{OKTA_API_TOKEN\}
    depends_on:
      - postgres
      - redis
      - n8n
    networks:
      - forge-network
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  n8n:
    image: n8nio/n8n:latest
    container_name: forge-n8n
    restart: unless-stopped
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=$\{N8N_PASSWORD\}
      - WEBHOOK_URL=https://forge.internal/
    volumes:
      - n8n_data:/home/node/.n8n
    networks:
      - forge-network

  postgres:
    image: postgres:15-alpine
    container_name: forge-postgres
    restart: unless-stopped
    environment:
      - POSTGRES_USER=forge
      - POSTGRES_PASSWORD=$\{DB_PASSWORD\}
      - POSTGRES_DB=forge
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - forge-network

  redis:
    image: redis:7-alpine
    container_name: forge-redis
    restart: unless-stopped
    volumes:
      - redis_data:/data
    networks:
      - forge-network

  worker:
    build: .
    container_name: forge-worker
    restart: unless-stopped
    command: ["node", "dist/worker.js"]
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://forge:$\{DB_PASSWORD\}@postgres:5432/forge
      - REDIS_URL=redis://redis:6379
    depends_on:
      - postgres
      - redis
    networks:
      - forge-network
    deploy:
      replicas: 3

volumes:
  n8n_data:
  postgres_data:
  redis_data:

networks:
  forge-network:
    driver: bridge`,
    dependencies: ['Docker 24+', 'Docker Compose 2.20+'],
    securityWarnings: ['Use Docker secrets for sensitive environment variables in production', 'Enable TLS for all external-facing services'],
  },
  {
    language: 'yaml',
    filename: 'github-actions.yml',
    code: `name: Workflow Forge CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

env:
  NODE_VERSION: '20'
  REGISTRY: ghcr.io

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run type check
        run: npm run typecheck
      
      - name: Run tests
        run: npm run test:coverage
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3

  security-scan:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - uses: actions/checkout@v4
      
      - name: Run Trivy vulnerability scanner
        uses: aquasecurity/trivy-action@master
        with:
          scan-type: 'fs'
          format: 'sarif'
          output: 'trivy-results.sarif'
      
      - name: Upload scan results
        uses: github/codeql-action/upload-sarif@v2
        with:
          sarif_file: 'trivy-results.sarif'

  build:
    runs-on: ubuntu-latest
    needs: [test, security-scan]
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: \${{ env.NODE_VERSION }}
      
      - name: Build application
        run: |
          npm ci
          npm run build
      
      - name: Build Docker image
        run: |
          docker build -t \${{ env.REGISTRY }}/\${{ github.repository }}:\${{ github.sha }} .
      
      - name: Push to registry
        if: github.ref == 'refs/heads/main'
        run: |
          echo \${{ secrets.GITHUB_TOKEN }} | docker login \${{ env.REGISTRY }} -u \${{ github.actor }} --password-stdin
          docker push \${{ env.REGISTRY }}/\${{ github.repository }}:\${{ github.sha }}

  deploy:
    runs-on: ubuntu-latest
    needs: build
    if: github.ref == 'refs/heads/main'
    environment: production
    steps:
      - uses: actions/checkout@v4
      
      - name: Deploy to Kubernetes
        run: |
          kubectl apply -f k8s/
          kubectl rollout status deployment/workflow-forge`,
    dependencies: ['GitHub Actions', 'Docker', 'Kubernetes CLI'],
    securityWarnings: ['Rotate GITHUB_TOKEN regularly', 'Use OIDC for cloud provider authentication instead of long-lived credentials'],
  },
];

export const demoLogs: LogEntry[] = [
  { id: 'l1', timestamp: '2024-03-22T14:32:01Z', level: 'info', message: 'Workflow "Employee Onboarding" started execution', source: 'orchestrator', workflowId: 'wf-onboarding-001' },
  { id: 'l2', timestamp: '2024-03-22T14:32:02Z', level: 'info', message: 'Node "New Hire Submitted" completed successfully', source: 'executor', workflowId: 'wf-onboarding-001' },
  { id: 'l3', timestamp: '2024-03-22T14:32:03Z', level: 'info', message: 'Node "Background Check?" evaluated to TRUE', source: 'executor', workflowId: 'wf-onboarding-001' },
  { id: 'l4', timestamp: '2024-03-22T14:32:05Z', level: 'warn', message: 'Checkr API response time exceeded 2s threshold', source: 'api-client', workflowId: 'wf-onboarding-001' },
  { id: 'l5', timestamp: '2024-03-22T14:32:08Z', level: 'info', message: 'Node "Run Background Check" completed', source: 'executor', workflowId: 'wf-onboarding-001' },
  { id: 'l6', timestamp: '2024-03-22T14:32:10Z', level: 'info', message: 'AI Agent "Architect" analyzed workflow structure', source: 'agent-orchestrator', workflowId: 'wf-onboarding-001' },
  { id: 'l7', timestamp: '2024-03-22T14:32:12Z', level: 'error', message: 'Node "Send Welcome Email" failed: SMTP connection timeout', source: 'executor', workflowId: 'wf-onboarding-001' },
  { id: 'l8', timestamp: '2024-03-22T14:32:13Z', level: 'info', message: 'Auto-retry initiated for "Send Welcome Email"', source: 'executor', workflowId: 'wf-onboarding-001' },
  { id: 'l9', timestamp: '2024-03-22T14:32:16Z', level: 'info', message: 'Node "Send Welcome Email" completed on retry', source: 'executor', workflowId: 'wf-onboarding-001' },
  { id: 'l10', timestamp: '2024-03-22T14:32:18Z', level: 'info', message: 'Workflow "Employee Onboarding" completed in 17.3s', source: 'orchestrator', workflowId: 'wf-onboarding-001' },
  { id: 'l11', timestamp: '2024-03-22T14:35:00Z', level: 'info', message: 'Security Agent "Sentinel" completed scan - 2 warnings found', source: 'agent-orchestrator', workflowId: 'wf-onboarding-001' },
  { id: 'l12', timestamp: '2024-03-22T14:40:22Z', level: 'warn', message: 'Token usage approaching 80% of daily quota', source: 'billing' },
];
