import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';
import { registerUser, isAuthenticated, validateEmail, validatePassword } from 'utils/authManager';
import PasswordStrengthIndicator from './components/PasswordStrengthIndicator';

const RegistrationScreen = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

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

    // Update password strength on password change
    if (name === 'password') {
      const validation = validatePassword(value);
      setPasswordStrength(validation);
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
    } else {
      const passwordValidation = validatePassword(formData?.password);
      if (!passwordValidation?.isValid) {
        newErrors.password = passwordValidation?.errors?.[0];
      }
    }

    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreedToTerms) {
      newErrors.terms = 'You must agree to the terms and conditions';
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
      const result = registerUser(
        formData?.email,
        formData?.password,
        formData?.displayName
      );

      if (result?.success) {
        // Show success message
        alert('Account created successfully! Welcome to ClipShorthand.');
        
        // Navigate to dashboard
        navigate('/text-capture-dashboard');
      } else {
        setErrors({ submit: result?.error });
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Scissors" size={32} color="var(--color-primary)" />
            </div>
          </div>
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Create Account
          </h1>
          <p className="text-muted-foreground">
            Join ClipShorthand to start converting text
          </p>
        </div>

        {/* Registration Card */}
        <div className="bg-card rounded-lg shadow-md p-8 border border-border">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Display Name Input (Optional) */}
            <Input
              type="text"
              name="displayName"
              label="Display Name"
              placeholder="Enter your name (optional)"
              value={formData?.displayName}
              onChange={handleChange}
              description="This will be shown in your profile"
              disabled={loading}
            />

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
                placeholder="Create a strong password"
                value={formData?.password}
                onChange={handleChange}
                error={errors?.password}
                required
                autoComplete="new-password"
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

            {/* Password Strength Indicator */}
            {formData?.password && passwordStrength && (
              <PasswordStrengthIndicator strength={passwordStrength?.strength} />
            )}

            {/* Confirm Password Input */}
            <div className="relative">
              <Input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                label="Confirm Password"
                placeholder="Re-enter your password"
                value={formData?.confirmPassword}
                onChange={handleChange}
                error={errors?.confirmPassword}
                required
                autoComplete="new-password"
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-colors"
                tabIndex={-1}
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                <Icon name={showConfirmPassword ? 'EyeOff' : 'Eye'} size={18} />
              </button>
            </div>

            {/* Terms and Conditions */}
            <div className="space-y-2">
              <label className="flex items-start space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => {
                    setAgreedToTerms(e?.target?.checked);
                    if (errors?.terms) {
                      setErrors(prev => ({ ...prev, terms: '' }));
                    }
                  }}
                  className="h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-ring focus:ring-offset-2 mt-0.5"
                  disabled={loading}
                />
                <span className="text-sm text-foreground">
                  I agree to the{' '}
                  <Link
                    to="#"
                    className="text-primary hover:underline"
                    onClick={(e) => {
                      e?.preventDefault();
                      alert('Terms of Service will be displayed here.');
                    }}
                  >
                    Terms of Service
                  </Link>
                  {' '}and{' '}
                  <Link
                    to="#"
                    className="text-primary hover:underline"
                    onClick={(e) => {
                      e?.preventDefault();
                      alert('Privacy Policy will be displayed here.');
                    }}
                  >
                    Privacy Policy
                  </Link>
                </span>
              </label>
              {errors?.terms && (
                <p className="text-sm text-destructive ml-6">{errors?.terms}</p>
              )}
            </div>

            {/* Submit Error */}
            {errors?.submit && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-md p-3 flex items-start space-x-2">
                <Icon name="AlertCircle" size={18} className="text-destructive mt-0.5" />
                <p className="text-sm text-destructive">{errors?.submit}</p>
              </div>
            )}

            {/* Create Account Button */}
            <Button
              type="submit"
              fullWidth
              loading={loading}
              disabled={loading}
              iconName="UserPlus"
              iconPosition="left"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>
        </div>

        {/* Sign In Link */}
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link
              to="/login-screen"
              className="text-primary font-medium hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegistrationScreen;