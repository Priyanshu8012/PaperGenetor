import { useState } from 'react';
import { Save, Building2, Palette, Bell, Shield, Mail, Clock } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  
  const [settings, setSettings] = useState({
    instituteName: 'PrepMaster Coaching', instituteEmail: 'contact@prepmaster.com', institutePhone: '+91 98765 43210', address: '123 Education Lane, Knowledge City, 400001', website: 'https://prepmaster.com', timezone: 'Asia/Kolkata', dateFormat: 'DD/MM/YYYY', language: 'en',
    emailNotifications: true, testReminders: true, resultNotifications: true, systemAlerts: true,
    defaultTestDuration: 180, negativeMarkingDefault: true, negativeMarkValue: 1, shuffleQuestionsDefault: true, showResultsImmediately: true, allowRetake: false,
    sessionTimeout: 30, enforcePasswordPolicy: true, twoFactorAuth: false,
  });

  const tabs = [
    { id: 'general', label: 'General', icon: Building2 },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'tests', label: 'Test Defaults', icon: Clock },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  const handleSave = () => alert('Settings saved successfully!');
  const updateSetting = (key, value) => setSettings(prev => ({ ...prev, [key]: value }));

  const ToggleSetting = ({ setting, title, description, icon: Icon }) => (
    <label className="flex items-center justify-between p-5 bg-bg-card rounded-xl cursor-pointer hover:bg-bg-card-hover transition-colors">
      <div className="flex items-center gap-4">
        {Icon && <Icon size={20} className="text-primary-medium" />}
        <div>
          <span className="block font-semibold text-primary-dark text-sm">{title}</span>
          <span className="block text-sm text-[#8b7b6b]">{description}</span>
        </div>
      </div>
      <input type="checkbox" className="hidden" checked={settings[setting]} onChange={(e) => updateSetting(setting, e.target.checked)} />
      <span className={`w-12 h-6 rounded-full relative transition-colors flex-shrink-0 ${settings[setting] ? 'bg-primary-medium' : 'bg-[#d4c4b4]'}`}>
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${settings[setting] ? 'translate-x-6' : ''}`} />
      </span>
    </label>
  );

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl text-primary-dark mb-2">Settings</h1>
          <p className="text-[#8b7b6b]">Configure your coaching institute platform</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave}><Save size={18} />Save Changes</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
        {/* Tabs */}
        <div className="bg-white rounded-2xl p-4 shadow-sm lg:sticky lg:top-24">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-sm font-medium transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-primary-medium/10 text-primary-dark' : 'text-[#5a4a3a] hover:bg-bg-card'}`}>
                <tab.icon size={20} className="flex-shrink-0" /><span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
          {activeTab === 'general' && (
            <div>
              <h2 className="text-xl text-primary-dark mb-2">Institute Information</h2>
              <p className="text-[#8b7b6b] text-sm mb-7">Basic information about your coaching institute</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div><label className="form-label">Institute Name</label><input type="text" className="form-input" value={settings.instituteName} onChange={(e) => updateSetting('instituteName', e.target.value)} /></div>
                <div><label className="form-label">Email</label><input type="email" className="form-input" value={settings.instituteEmail} onChange={(e) => updateSetting('instituteEmail', e.target.value)} /></div>
                <div><label className="form-label">Phone</label><input type="tel" className="form-input" value={settings.institutePhone} onChange={(e) => updateSetting('institutePhone', e.target.value)} /></div>
                <div><label className="form-label">Website</label><input type="url" className="form-input" value={settings.website} onChange={(e) => updateSetting('website', e.target.value)} /></div>
                <div className="md:col-span-2"><label className="form-label">Address</label><textarea className="form-input resize-y" rows={2} value={settings.address} onChange={(e) => updateSetting('address', e.target.value)} /></div>
              </div>
              <h3 className="font-poppins font-semibold text-primary-dark mt-8 mb-4">Localization</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div><label className="form-label">Timezone</label><select className="form-select" value={settings.timezone} onChange={(e) => updateSetting('timezone', e.target.value)}><option value="Asia/Kolkata">Asia/Kolkata (IST)</option><option value="UTC">UTC</option></select></div>
                <div><label className="form-label">Date Format</label><select className="form-select" value={settings.dateFormat} onChange={(e) => updateSetting('dateFormat', e.target.value)}><option value="DD/MM/YYYY">DD/MM/YYYY</option><option value="MM/DD/YYYY">MM/DD/YYYY</option></select></div>
                <div><label className="form-label">Language</label><select className="form-select" value={settings.language} onChange={(e) => updateSetting('language', e.target.value)}><option value="en">English</option><option value="hi">Hindi</option></select></div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div>
              <h2 className="text-xl text-primary-dark mb-2">Appearance</h2>
              <p className="text-[#8b7b6b] text-sm mb-7">Customize the look and feel of your platform</p>
              <h3 className="font-poppins font-semibold text-primary-dark mb-4">Theme</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[{ name: 'Default Brown', gradient: 'from-primary-medium to-primary-dark' }, { name: 'Ocean Blue', gradient: 'from-blue-500 to-blue-700' }, { name: 'Forest Green', gradient: 'from-green-500 to-green-700' }].map((theme, i) => (
                  <label key={theme.name} className="cursor-pointer">
                    <input type="radio" name="theme" defaultChecked={i === 0} className="hidden peer" />
                    <div className={`h-28 rounded-xl bg-gradient-to-br ${theme.gradient} flex items-end p-4 border-[3px] border-transparent peer-checked:border-primary-gold peer-checked:shadow-lg transition-all`}>
                      <span className="text-white font-semibold text-sm">{theme.name}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div>
              <h2 className="text-xl text-primary-dark mb-2">Notification Preferences</h2>
              <p className="text-[#8b7b6b] text-sm mb-7">Configure how and when you receive notifications</p>
              <div className="space-y-4">
                <ToggleSetting setting="emailNotifications" title="Email Notifications" description="Receive notifications via email" icon={Mail} />
                <ToggleSetting setting="testReminders" title="Test Reminders" description="Get reminders before scheduled tests" icon={Clock} />
                <ToggleSetting setting="resultNotifications" title="Result Notifications" description="Notify when test results are published" icon={Bell} />
                <ToggleSetting setting="systemAlerts" title="System Alerts" description="Important system and security alerts" icon={Shield} />
              </div>
            </div>
          )}

          {activeTab === 'tests' && (
            <div>
              <h2 className="text-xl text-primary-dark mb-2">Test Default Settings</h2>
              <p className="text-[#8b7b6b] text-sm mb-7">Default values when creating new tests</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div><label className="form-label">Default Duration (minutes)</label><input type="number" className="form-input" value={settings.defaultTestDuration} onChange={(e) => updateSetting('defaultTestDuration', parseInt(e.target.value))} /></div>
                <div><label className="form-label">Negative Marking Value</label><input type="number" className="form-input" value={settings.negativeMarkValue} onChange={(e) => updateSetting('negativeMarkValue', parseFloat(e.target.value))} step="0.25" disabled={!settings.negativeMarkingDefault} /></div>
              </div>
              <div className="space-y-4">
                <ToggleSetting setting="negativeMarkingDefault" title="Negative Marking" description="Enable negative marking by default" />
                <ToggleSetting setting="shuffleQuestionsDefault" title="Shuffle Questions" description="Randomize question order by default" />
                <ToggleSetting setting="showResultsImmediately" title="Show Results Immediately" description="Show results right after test submission" />
                <ToggleSetting setting="allowRetake" title="Allow Test Retake" description="Allow students to retake tests" />
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div>
              <h2 className="text-xl text-primary-dark mb-2">Security Settings</h2>
              <p className="text-[#8b7b6b] text-sm mb-7">Configure security and authentication options</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div><label className="form-label">Session Timeout (minutes)</label><input type="number" className="form-input" value={settings.sessionTimeout} onChange={(e) => updateSetting('sessionTimeout', parseInt(e.target.value))} min="5" max="120" /></div>
              </div>
              <div className="space-y-4">
                <ToggleSetting setting="enforcePasswordPolicy" title="Enforce Password Policy" description="Require strong passwords with special characters" />
                <ToggleSetting setting="twoFactorAuth" title="Two-Factor Authentication" description="Require 2FA for admin accounts" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
