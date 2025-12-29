import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { getAllUsers } from '../../../utils/authManager';

const AccountSection = ({ currentUser, onSave, onError }) => {
  const [displayName, setDisplayName] = useState(currentUser?.displayName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdateProfile = () => {
    if (!displayName?.trim()) {
      onError('Display name cannot be empty');
      return;
    }

    try {
      const users = getAllUsers();
      const updatedUsers = users?.map(user => 
        user?.id === currentUser?.id 
          ? { ...user, displayName: displayName?.trim(), email: email?.trim() }
          : user
      );
      localStorage.setItem('clipshorthand_users', JSON.stringify(updatedUsers));
      
      const updatedCurrentUser = { ...currentUser, displayName: displayName?.trim(), email: email?.trim() };
      localStorage.setItem('clipshorthand_current_user', JSON.stringify(updatedCurrentUser));
      
      setIsEditing(false);
      onSave('Profile updated successfully');
      window.dispatchEvent(new Event('userUpdated'));
    } catch (error) {
      onError('Failed to update profile');
    }
  };

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      onError('All password fields are required');
      return;
    }

    if (newPassword !== confirmPassword) {
      onError('New passwords do not match');
      return;
    }

    if (newPassword?.length < 8) {
      onError('Password must be at least 8 characters long');
      return;
    }

    try {
      const users = getAllUsers();
      const user = users?.find(u => u?.id === currentUser?.id);
      
      if (user?.password !== currentPassword) {
        onError('Current password is incorrect');
        return;
      }

      const updatedUsers = users?.map(u => 
        u?.id === currentUser?.id ? { ...u, password: newPassword } : u
      );
      localStorage.setItem('clipshorthand_users', JSON.stringify(updatedUsers));
      
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onSave('Password changed successfully');
    } catch (error) {
      onError('Failed to change password');
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently deleted.')) {
      if (window.confirm('This is your final warning. Delete account and all data?')) {
        try {
          const users = getAllUsers();
          const updatedUsers = users?.filter(u => u?.id !== currentUser?.id);
          localStorage.setItem('clipshorthand_users', JSON.stringify(updatedUsers));
          localStorage.removeItem('clipshorthand_current_user');
          localStorage.removeItem('shorthand_rules');
          onSave('Account deleted successfully');
          setTimeout(() => {
            window.location.href = '/login-screen';
          }, 1500);
        } catch (error) {
          onError('Failed to delete account');
        }
      }
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Account Information
        </h2>
        <div className="space-y-4">
          <Input
            label="Display Name"
            value={displayName}
            onChange={(e) => {
              setDisplayName(e?.target?.value);
              setIsEditing(true);
            }}
            placeholder="Enter your display name"
          />
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e?.target?.value);
              setIsEditing(true);
            }}
            placeholder="Enter your email"
          />
          <div className="text-sm text-muted-foreground">
            Account created: {new Date(currentUser?.createdAt)?.toLocaleDateString()}
          </div>
          {isEditing && (
            <div className="flex space-x-3">
              <Button onClick={handleUpdateProfile}>
                Save Changes
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setDisplayName(currentUser?.displayName || '');
                  setEmail(currentUser?.email || '');
                  setIsEditing(false);
                }}
              >
                Cancel
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-border pt-8">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Change Password
        </h2>
        <div className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e?.target?.value)}
            placeholder="Enter current password"
          />
          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e?.target?.value)}
            placeholder="Enter new password"
            description="Must be at least 8 characters long"
          />
          <Input
            label="Confirm New Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e?.target?.value)}
            placeholder="Confirm new password"
          />
          <Button onClick={handleChangePassword}>
            Change Password
          </Button>
        </div>
      </div>

      <div className="border-t border-border pt-8">
        <h2 className="text-xl font-heading font-semibold text-destructive mb-4">
          Danger Zone
        </h2>
        <div className="bg-destructive/10 border border-destructive rounded-lg p-4">
          <p className="text-sm text-foreground mb-4">
            Once you delete your account, there is no going back. This will permanently delete your account, all shorthand rules, conversion history, and preferences.
          </p>
          <Button variant="destructive" onClick={handleDeleteAccount}>
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AccountSection;