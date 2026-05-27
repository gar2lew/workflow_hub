import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download, Copy, CheckCircle2, BookOpen,
  Terminal, Server, Shield, Users
} from 'lucide-react';
import { useAppStore } from '../../stores/appStore';

const docSections = [
  {
    id: 'overview',
    title: 'Executive Summary',
    icon: BookOpen,
    content: `# Employee Onboarding Automation — Executive Summary

## Overview
This workflow automates the complete employee onboarding process, from new hire submission to IT provisioning and team notification. It integrates with HRIS, identity providers, and communication platforms.

## Business Impact
- **Time Savings**: 4.5 hours per onboarding (previously manual)
- **Cost Reduction**: $45,000 annually
- **Error Reduction**: 92% fewer provisioning mistakes
- **Compliance**: Automated audit trail for SOC 2 and GDPR

## Key Stakeholders
- HR Operations Team
- IT Security
- Hiring Managers
- New Employees

## ROI Analysis
The workflow pays for itself within 3 weeks of deployment based on time savings alone. Additional benefits include improved compliance posture and employee experience.`,
  },
  {
    id: 'technical',
    title: 'Technical Documentation',
    icon: Terminal,
    content: `# Technical Architecture

## System Components

### Trigger Layer
- **Webhook Endpoint**: \`/hooks/onboarding\`
- **Authentication**: HMAC-SHA256 signature validation
- **Rate Limiting**: 100 req/min per source IP

### Processing Layer
- **Background Check**: Checkr API v1
  - Async polling with 5-min timeout
  - Retry: 3 attempts with exponential backoff
- **Role Classification**: OpenAI GPT-4 Turbo
  - Prompt engineering for IT access levels
  - Temperature: 0.1 (deterministic)
  - Max tokens: 150

### Provisioning Layer
- **Okta**: SCIM 2.0 user creation
- **Google Workspace**: Admin SDK Directory API
- **Slack**: chat.postMessage with bot token

### Data Flow
\`\`\`
HRIS → Webhook → Validation → Background Check → AI Classification
  → Parallel Provisioning (Okta + Google) → Notifications → Audit Log
\`\`\`

## Error Handling
- Circuit breaker on external APIs
- Dead letter queue for failed provisions
- Auto-retry with jitter for transient failures`,
  },
  {
    id: 'deployment',
    title: 'Deployment Guide',
    icon: Server,
    content: `# Deployment Guide

## Prerequisites
- Docker 24+ and Docker Compose 2.20+
- Kubernetes cluster (v1.28+)
- TLS certificates for ingress
- API keys for: Checkr, Okta, Google, OpenAI, Slack

## Environment Setup
\`\`\`bash
# Clone repository
git clone https://github.com/company/workflow-forge.git
cd workflow-forge

# Configure environment
cp .env.example .env
# Edit .env with your API keys

# Deploy with Docker Compose
docker-compose up -d

# Or deploy to Kubernetes
kubectl apply -f k8s/
\`\`\`

## Verification
\`\`\`bash
# Health check
curl https://forge.internal/health

# Test webhook
curl -X POST https://forge.internal/hooks/onboarding \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Test","email":"test@company.com"}'
\`\`\`

## Monitoring
- Prometheus metrics at \`/metrics\`
- Grafana dashboard included in \`monitoring/\`
- PagerDuty integration for critical alerts`,
  },
  {
    id: 'security',
    title: 'Security & Compliance',
    icon: Shield,
    content: `# Security & Compliance

## Data Classification
- **PII Processed**: Employee names, emails, SSN (background check)
- **Data Sensitivity**: HIGH
- **Encryption**: TLS 1.3 in transit, AES-256 at rest

## Access Controls
- Webhook endpoints require HMAC validation
- API keys stored in HashiCorp Vault
- Service accounts follow least-privilege principle

## Compliance Mapping
| Control | Framework | Implementation |
|---------|-----------|----------------|
| Access Review | SOC 2 CC6.1 | Automated Okta group assignments |
| Data Retention | GDPR Art. 5 | 7-year retention with auto-deletion |
| Audit Logging | SOC 2 CC7.2 | Immutable audit trail in PostgreSQL |
| Encryption | GDPR Art. 32 | AES-256-GCM for all stored data |

## Risk Mitigations
- PII tokenization before email transmission
- Background check data auto-deleted after 90 days
- Human-in-the-loop for elevated access roles`,
  },
  {
    id: 'sop',
    title: 'Standard Operating Procedure',
    icon: Users,
    content: `# SOP: Employee Onboarding Workflow

## Purpose
Standardize the new employee onboarding process to ensure consistent, secure, and timely provisioning of IT resources.

## Procedure

### Step 1: HR Initiates Onboarding
1. Log into BambooHR
2. Navigate to "New Hire" form
3. Complete all required fields
4. Submit form (triggers webhook automatically)

### Step 2: Automated Processing
1. System validates form data
2. Background check initiated (if required)
3. AI classifies role for access level
4. Parallel provisioning begins

### Step 3: Manual Review Points
- **Elevated Access**: Requires manager approval
- **Security Flags**: Security team notification
- **Failed Provisioning**: IT ops manual intervention

### Step 4: Completion Verification
1. Verify Okta account created
2. Confirm Google Workspace access
3. Check welcome email delivered
4. Validate Slack channel notification

## Escalation Path
- **L1**: HR Operations (business hours)
- **L2**: IT Security (24/7 for critical)
- **L3**: Engineering On-Call (infrastructure issues)`,
  },
];

export default function DocumentationView() {
  const [activeSection, setActiveSection] = useState(docSections[0].id);
  const [copied, setCopied] = useState(false);
  const { setToast } = useAppStore();

  const section = docSections.find((s) => s.id === activeSection) || docSections[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(section.content);
    setCopied(true);
    setToast({ message: 'Copied to clipboard', type: 'success' });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = (format: string) => {
    setToast({ message: `Exporting as ${format}...`, type: 'info' });
  };

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-text-primary mb-2">Documentation</h1>
            <p className="text-text-secondary">Auto-generated technical and operational documentation.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-2 bg-bg-secondary border border-border-default rounded-lg text-xs text-text-secondary hover:text-text-primary transition-colors"
            >
              {copied ? <CheckCircle2 size={14} className="text-accent-green" /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              onClick={() => handleExport('PDF')}
              className="flex items-center gap-1.5 px-3 py-2 bg-accent-orange/10 text-accent-orange rounded-lg text-xs font-medium hover:bg-accent-orange/20 transition-colors"
            >
              <Download size={14} />
              Export PDF
            </button>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-56 shrink-0 space-y-1">
            {docSections.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors text-left ${
                    activeSection === s.id
                      ? 'bg-accent-orange/10 text-accent-orange'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                  }`}
                >
                  <Icon size={16} />
                  {s.title}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 glass rounded-xl p-6 min-h-[500px]"
          >
            <div className="prose prose-invert prose-sm max-w-none">
              {section.content.split('\n').map((line, i) => {
                if (line.startsWith('# ')) {
                  return <h1 key={i} className="text-xl font-bold text-text-primary mb-4">{line.slice(2)}</h1>;
                }
                if (line.startsWith('## ')) {
                  return <h2 key={i} className="text-lg font-semibold text-text-primary mt-6 mb-3">{line.slice(3)}</h2>;
                }
                if (line.startsWith('### ')) {
                  return <h3 key={i} className="text-sm font-medium text-text-secondary mt-4 mb-2">{line.slice(4)}</h3>;
                }
                if (line.startsWith('```')) {
                  return <div key={i} className="my-3 p-3 bg-bg-secondary rounded-lg border border-border-subtle font-mono text-xs text-text-secondary overflow-x-auto">{line.replace(/```/g, '')}</div>;
                }
                if (line.startsWith('- ')) {
                  return <li key={i} className="text-sm text-text-secondary ml-4">{line.slice(2)}</li>;
                }
                if (line.startsWith('| ')) {
                  return <div key={i} className="text-xs text-text-secondary font-mono my-1">{line}</div>;
                }
                if (line.trim() === '') {
                  return <div key={i} className="h-2" />;
                }
                return <p key={i} className="text-sm text-text-secondary leading-relaxed">{line}</p>;
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
