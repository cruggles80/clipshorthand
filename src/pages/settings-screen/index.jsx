import React, { useState, useEffect } from 'react';
import TabNavigation from '../../components/ui/TabNavigation';
import ActiveStateIndicator from '../../components/ui/ActiveStateIndicator';
import KeyboardNavigationHandler from '../../components/ui/KeyboardNavigationHandler';
import Button from '../../components/ui/Button';
import Icon from '../../components/ui/Icon';

import AccountSection from './components/AccountSection';
import NotificationsSection from './components/NotificationsSection';
import ShorthandRulesSection from './components/ShorthandRulesSection';
import ExportBackupSection from './components/ExportBackupSection';
import TextCleanupSection from './components/TextCleanupSection';
import { getCurrentUser } from '../../utils/authManager';

const SettingsScreen = () => {
  const [activeTab, setActiveTab] = useState('account');
  const [saveStatus, setSaveStatus] = useState(null);
  const currentUser = getCurrentUser();

  const tabs = [
    { id: 'account', label: 'Account Management', icon: 'User' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'rules', label: 'Shorthand Rules', icon: 'Settings' },
    { id: 'cleanup', label: 'Text Cleanup', icon: 'Filter' },
    { id: 'backup', label: 'Export & Backup', icon: 'Download' }
  ];

  const handleSave = (message) => {
    setSaveStatus({ type: 'success', message });
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleError = (message) => {
    setSaveStatus({ type: 'error', message });
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleRestartTutorial = () => {
    localStorage.removeItem('onboardingCompleted');
    window.dispatchEvent(new Event('restartOnboarding'));
    alert('Tutorial will restart. Navigate to the Dashboard to begin.');
  };

  return (
    <div className="min-h-screen bg-background">
      <TabNavigation />
      <ActiveStateIndicator />
      <KeyboardNavigationHandler />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
            Settings
          </h1>
          <p className="text-sm md:text-base text-muted-foreground">
            Manage your account, preferences, and application settings
          </p>
        </div>

        <div className="mb-6">
          <TabNavigation
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>

        <div className="bg-card rounded-lg border border-border shadow-sm">
          {activeTab === 'account' && <AccountSection />}
          {activeTab === 'notifications' && <NotificationsSection />}
          {activeTab === 'rules' && <ShorthandRulesSection />}
          {activeTab === 'cleanup' && <TextCleanupSection onSave={handleSave} onError={handleError} />}
          {activeTab === 'export' && <ExportBackupSection />}
        </div>

        {/* Tutorial Restart Section */}
        <div className="mt-6 bg-card rounded-lg border border-border shadow-sm p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                <Icon name="Lightbulb" size={20} color="var(--color-primary)" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                  Onboarding Tutorial
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Need a refresher? Restart the interactive tutorial to learn about key features and how to use the application.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="RotateCcw"
                  iconPosition="left"
                  onClick={handleRestartTutorial}
                >
                  Restart Tutorial
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsScreen;