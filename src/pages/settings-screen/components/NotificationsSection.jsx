import React, { useState, useEffect } from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const PREFERENCES_KEY = 'clipshorthand_notification_preferences';

const NotificationsSection = ({ currentUser, onSave, onError }) => {
  const [preferences, setPreferences] = useState({
    emailAlerts: true,
    conversionComplete: true,
    systemUpdates: false,
    weeklyDigest: false,
    frequency: 'immediate',
    deliveryMethod: 'email'
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(PREFERENCES_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const userPrefs = parsed?.[currentUser?.id];
        if (userPrefs) {
          setPreferences(userPrefs);
        }
      }
    } catch (error) {
      console.error('Error loading notification preferences:', error);
    }
  }, [currentUser?.id]);

  const handleSave = () => {
    try {
      const stored = localStorage.getItem(PREFERENCES_KEY);
      const allPrefs = stored ? JSON.parse(stored) : {};
      allPrefs[currentUser?.id] = preferences;
      localStorage.setItem(PREFERENCES_KEY, JSON.stringify(allPrefs));
      onSave('Notification preferences saved successfully');
    } catch (error) {
      onError('Failed to save notification preferences');
    }
  };

  const handleCheckboxChange = (key, checked) => {
    setPreferences(prev => ({ ...prev, [key]: checked }));
  };

  const frequencyOptions = [
    { value: 'immediate', label: 'Immediate' },
    { value: 'hourly', label: 'Hourly Digest' },
    { value: 'daily', label: 'Daily Digest' },
    { value: 'weekly', label: 'Weekly Digest' }
  ];

  const deliveryOptions = [
    { value: 'email', label: 'Email' },
    { value: 'browser', label: 'Browser Notification' },
    { value: 'both', label: 'Both' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Notification Preferences
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Choose what notifications you want to receive and how you want to receive them.
        </p>

        <div className="space-y-4">
          <Checkbox
            checked={preferences?.emailAlerts}
            onChange={(e) => handleCheckboxChange('emailAlerts', e?.target?.checked)}
            label="Email Alerts"
            description="Receive important alerts and updates via email"
          />
          <Checkbox
            checked={preferences?.conversionComplete}
            onChange={(e) => handleCheckboxChange('conversionComplete', e?.target?.checked)}
            label="Conversion Completion Notifications"
            description="Get notified when batch conversions are complete"
          />
          <Checkbox
            checked={preferences?.systemUpdates}
            onChange={(e) => handleCheckboxChange('systemUpdates', e?.target?.checked)}
            label="System Updates"
            description="Receive notifications about new features and improvements"
          />
          <Checkbox
            checked={preferences?.weeklyDigest}
            onChange={(e) => handleCheckboxChange('weeklyDigest', e?.target?.checked)}
            label="Weekly Activity Digest"
            description="Get a weekly summary of your conversion activity and statistics"
          />
        </div>
      </div>

      <div className="border-t border-border pt-8">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Delivery Settings
        </h2>
        <div className="space-y-4">
          <Select
            label="Notification Frequency"
            options={frequencyOptions}
            value={preferences?.frequency}
            onChange={(value) => setPreferences(prev => ({ ...prev, frequency: value }))}
            description="How often you want to receive notifications"
          />
          <Select
            label="Delivery Method"
            options={deliveryOptions}
            value={preferences?.deliveryMethod}
            onChange={(value) => setPreferences(prev => ({ ...prev, deliveryMethod: value }))}
            description="Choose how you want to receive notifications"
          />
        </div>
      </div>

      <div className="flex space-x-3 pt-4">
        <Button onClick={handleSave}>
          Save Preferences
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setPreferences({
              emailAlerts: true,
              conversionComplete: true,
              systemUpdates: false,
              weeklyDigest: false,
              frequency: 'immediate',
              deliveryMethod: 'email'
            });
          }}
        >
          Reset to Defaults
        </Button>
      </div>
    </div>
  );
};

export default NotificationsSection;