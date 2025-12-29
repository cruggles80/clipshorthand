import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';
import { loginUser, isAuthenticated, validateEmail } from 'utils/authManager';

const LoginScreen = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/text-capture-dashboard');
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const result = loginUser(formData?.email, formData?.password);

      if (result?.success) {
        // Store remember me preference
        if (rememberMe) {
          localStorage.setItem('clipshorthand_remember_email', formData?.email);
        } else {
          localStorage.removeItem('clipshorthand_remember_email');
        }

        // Navigate to dashboard
        navigate('/text-capture-dashboard');
      } else {
        setErrors({ submit: result?.error });
        setLoading(false);
      }
    }, 800);
  };

  // Load remembered email
  useEffect(() => {
    const rememberedEmail = localStorage.getItem('clipshorthand_remember_email');
    if (rememberedEmail) {
      setFormData(prev => ({ ...prev, email: rememberedEmail }));
      setRememberMe(true);
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Scissors" size={32} color="var(--color-primary)" />
            </div>
          </div>
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Welcome Back
          </h1>
          <p className="text-muted-foreground">
            Sign in to continue to ClipShorthand
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-card rounded-lg shadow-md p-8 border border-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <Input
              type="email"
              name="email"
              label="Email Address"
              placeholder="Enter your email"
              value={formData?.email}
              onChange={handleChange}
              error={errors?.email}
              required
              autoComplete="email"
              disabled={loading}
            />

            {/* Password Input */}
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                name="password"
                label="Password"
                placeholder="Enter your password"
                value={formData?.password}
                onChange={handleChange}
                error={errors?.password}
                required
                autoComplete="current-password"
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-colors"
                tabIndex={-1}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={18} />
              </button>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e?.target?.checked)}
                  className="h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  disabled={loading}
                />
                <span className="text-sm text-foreground">Remember me</span>
              </label>
              <Link
                to="#"
                className="text-sm text-primary hover:underline"
                onClick={(e) => {
                  e?.preventDefault();
                  alert('Password recovery feature coming soon!');
                }}
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit Error */}
            {errors?.submit && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-md p-3 flex items-start space-x-2">
                <Icon name="AlertCircle" size={18} className="text-destructive mt-0.5" />
                <p className="text-sm text-destructive">{errors?.submit}</p>
              </div>
            )}

            {/* Sign In Button */}
            <Button
              type="submit"
              fullWidth
              loading={loading}
              disabled={loading}
              iconName="LogIn"
              iconPosition="left"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>
        </div>

        {/* Sign Up Link */}
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link
              to="/registration-screen"
              className="text-primary font-medium hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;