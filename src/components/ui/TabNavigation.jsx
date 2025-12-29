import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import { logoutUser, getCurrentUser } from 'utils/authManager';

const TabNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = getCurrentUser();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/text-capture-dashboard',
      iconName: 'LayoutDashboard',
      shortcut: 'Alt+1'
    },
    {
      label: 'Dictionary',
      path: '/shorthand-dictionary',
      iconName: 'BookOpen',
      shortcut: 'Alt+2'
    },
    {
      label: 'Settings',
      path: '/settings-screen',
      iconName: 'Settings',
      shortcut: 'Alt+3'
    }
  ];

  const isActive = (path) => {
    return location?.pathname === path;
  };

  const handleTabClick = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logoutUser();
      navigate('/login-screen');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.altKey && e?.key === '1') {
        e?.preventDefault();
        navigate('/text-capture-dashboard');
      }
      if (e?.altKey && e?.key === '2') {
        e?.preventDefault();
        navigate('/shorthand-dictionary');
      }
      if (e?.altKey && e?.key === '3') {
        e?.preventDefault();
        navigate('/settings-screen');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <nav 
      className="bg-card border-b border-border shadow-sm"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
                <Icon name="Scissors" size={24} color="var(--color-primary)" />
              </div>
              <h1 className="text-xl font-heading font-semibold text-foreground">
                ClipShorthand
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex space-x-1" role="tablist">
              {navigationItems?.map((item) => {
                const active = isActive(item?.path);
                return (
                  <button
                    key={item?.path}
                    onClick={() => handleTabClick(item?.path)}
                    className={`
                      flex items-center space-x-2 px-6 py-2.5 rounded-md
                      font-body font-medium text-sm
                      transition-base hover-lift active-press focus-ring
                      min-h-touch
                      ${active 
                        ? 'bg-primary text-primary-foreground shadow-sm' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }
                    `}
                    role="tab"
                    aria-selected={active}
                    aria-label={`${item?.label} (${item?.shortcut})`}
                    title={item?.shortcut}
                    data-onboarding={item?.path === '/shorthand-dictionary' ? 'dictionary-nav' : undefined}
                  >
                    <Icon 
                      name={item?.iconName} 
                      size={18} 
                      color="currentColor"
                    />
                    <span>{item?.label}</span>
                  </button>
                );
              })}
            </div>

            {/* User Menu */}
            {currentUser && (
              <div className="flex items-center space-x-3 pl-4 border-l border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} color="var(--color-primary)" />
                  </div>
                  <span className="text-sm font-medium text-foreground hidden sm:inline">
                    {currentUser?.displayName || 'User'}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  title="Logout"
                >
                  <Icon name="LogOut" size={16} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TabNavigation;