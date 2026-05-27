import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User, Bell, Shield, Key, Palette, Globe,
  Database, Save, CheckCircle2
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useAppStore } from '../../stores/appStore';

const settingsSections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'integrations', label: 'Integrations', icon: Key },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'workspace', label: 'Workspace', icon: Globe },
  { id: 'data', label: 'Data & Storage', icon: Database },
];

export default function SettingsView() {
  const [activeSection, setActiveSection] = useState('profile');
  const [saved, setSaved] = useState(false);
  const { user } = useAuthStore();
  const { setToast } = useAppStore();

  const handleSave = () => {
    setSaved(true);
    setToast({ message: 'Settings saved', type: 'success' });
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Settings</h1>
          <p className="text-text-secondary">Manage your account, workspace, and preferences.</p>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-48 shrink-0 space-y-1">
            {settingsSections.map((s) => {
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
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 glass rounded-xl p-6"
          >
            {activeSection === 'profile' && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-text-primary">Profile</h2>
                <div className="flex items-center gap-4">
                  <img src={user?.avatar} alt="" className="w-16 h-16 rounded-full bg-bg-elevated" />
                  <div>
                    <button className="text-xs text-accent-orange hover:underline">Change avatar</button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-text-muted mb-1.5">Full Name</label>
                    <input type="text" defaultValue={user?.name} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-orange" />
                  </div>
                  <div>
                    <label className="block text-xs text-text-muted mb-1.5">Email</label>
                    <input type="email" defaultValue={user?.email} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-orange" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-text-muted mb-1.5">Role</label>
                  <div className="px-3 py-2 bg-bg-secondary border border-border-default rounded-lg text-sm text-text-muted capitalize">{user?.role}</div>
                </div>
              </div>
            )}

            {activeSection === 'notifications' && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-text-primary">Notifications</h2>
                {[
                  { label: 'Workflow execution alerts', desc: 'Get notified when workflows complete or fail', checked: true },
                  { label: 'Agent recommendations', desc: 'Receive AI agent suggestions and warnings', checked: true },
                  { label: 'Security alerts', desc: 'Critical security findings from Sentinel', checked: true },
                  { label: 'Token usage warnings', desc: 'Alert when approaching daily quota', checked: false },
                  { label: 'Weekly digest', desc: 'Summary of workflow activity and metrics', checked: true },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <input type="checkbox" defaultChecked={item.checked} className="mt-0.5 w-4 h-4 rounded border-border-default bg-bg-secondary text-accent-orange focus:ring-accent-orange" />
                    <div>
                      <div className="text-sm text-text-primary">{item.label}</div>
                      <div className="text-xs text-text-muted">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'security' && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-text-primary">Security</h2>
                <div>
                  <label className="block text-xs text-text-muted mb-1.5">Current Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-orange" />
                </div>
                <div>
                  <label className="block text-xs text-text-muted mb-1.5">New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-orange" />
                </div>
                <div className="p-3 rounded-lg bg-accent-yellow/5 border border-accent-yellow/20">
                  <div className="text-xs text-accent-yellow font-medium mb-1">Two-Factor Authentication</div>
                  <div className="text-xs text-text-secondary">Enable 2FA to add an extra layer of security to your account.</div>
                  <button className="mt-2 text-xs text-accent-orange hover:underline">Enable 2FA</button>
                </div>
              </div>
            )}

            {activeSection === 'integrations' && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-text-primary">Integrations</h2>
                {[
                  { name: 'OpenAI', status: 'connected', icon: '🤖' },
                  { name: 'Slack', status: 'connected', icon: '💬' },
                  { name: 'GitHub', status: 'disconnected', icon: '🐙' },
                  { name: 'Okta', status: 'connected', icon: '🔐' },
                  { name: 'Google Workspace', status: 'connected', icon: '📧' },
                ].map((int) => (
                  <div key={int.name} className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary border border-border-subtle">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{int.icon}</span>
                      <span className="text-sm text-text-primary">{int.name}</span>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      int.status === 'connected' ? 'bg-accent-green/10 text-accent-green' : 'bg-text-muted/10 text-text-muted'
                    }`}>
                      {int.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'appearance' && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-text-primary">Appearance</h2>
                <div>
                  <label className="block text-xs text-text-muted mb-2">Theme</label>
                  <div className="flex gap-3">
                    <div className="flex-1 p-3 rounded-lg bg-bg-secondary border-2 border-accent-orange text-center">
                      <div className="text-xs text-text-primary font-medium">Dark</div>
                      <div className="text-[10px] text-text-muted">Default</div>
                    </div>
                    <div className="flex-1 p-3 rounded-lg bg-bg-secondary border border-border-subtle text-center opacity-50">
                      <div className="text-xs text-text-primary">Light</div>
                      <div className="text-[10px] text-text-muted">Coming soon</div>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-text-muted mb-2">Accent Color</label>
                  <div className="flex gap-2">
                    {['#f97316', '#06b6d4', '#a855f7', '#22c55e', '#ef4444'].map((color) => (
                      <button key={color} className="w-8 h-8 rounded-full border-2 border-transparent hover:border-white transition-colors" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'workspace' && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-text-primary">Workspace</h2>
                <div>
                  <label className="block text-xs text-text-muted mb-1.5">Workspace Name</label>
                  <input type="text" defaultValue={user?.workspace} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-orange" />
                </div>
                <div>
                  <label className="block text-xs text-text-muted mb-1.5">Team Members</label>
                  <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-accent-orange/20 flex items-center justify-center text-xs">JD</div>
                      <span className="text-sm text-text-primary">Jane Doe</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent-orange/10 text-accent-orange ml-auto">Admin</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-accent-cyan/20 flex items-center justify-center text-xs">MK</div>
                      <span className="text-sm text-text-primary">Mike Kim</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-bg-elevated text-text-muted ml-auto">Editor</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'data' && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-text-primary">Data & Storage</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-bg-secondary border border-border-subtle text-center">
                    <div className="text-2xl font-bold text-text-primary">2.4 GB</div>
                    <div className="text-xs text-text-muted">Storage Used</div>
                  </div>
                  <div className="p-4 rounded-lg bg-bg-secondary border border-border-subtle text-center">
                    <div className="text-2xl font-bold text-text-primary">847</div>
                    <div className="text-xs text-text-muted">Workflows Stored</div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-accent-red/5 border border-accent-red/20">
                  <div className="text-xs text-accent-red font-medium mb-1">Danger Zone</div>
                  <div className="text-xs text-text-secondary mb-2">These actions are irreversible.</div>
                  <button className="text-xs text-accent-red hover:underline">Delete all workflow data</button>
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-border-subtle flex justify-end">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 bg-accent-orange hover:bg-accent-orange-dim text-white rounded-lg text-sm font-medium transition-colors"
              >
                {saved ? <CheckCircle2 size={14} /> : <Save size={14} />}
                {saved ? 'Saved' : 'Save Changes'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
