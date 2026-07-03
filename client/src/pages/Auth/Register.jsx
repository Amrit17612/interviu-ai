import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { AuthCard } from '../../components/auth/AuthCard';
import { AuthInput } from '../../components/auth/AuthInput';
import { AuthCheckbox } from '../../components/auth/AuthCheckbox';
import { AuthButton } from '../../components/auth/AuthButton';
import { AuthSocialSection } from '../../components/auth/AuthSocialSection';
import { AuthError } from '../../components/auth/AuthError';

export const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Hidden placeholder error state as requested
  const [error] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch {
      // TODO: Handle authentication error states in the UI
    }
  };

  return (
    <AuthCard
      title="Create an Account"
      subtitle="Join Interviu AI to accelerate your placement preparation"
    >
      <AuthError message={error} />

      <form onSubmit={handleSubmit}>
        <fieldset disabled={loading} className="space-y-5 border-none p-0 m-0">
          <AuthInput
            id="name"
            type="text"
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            required
            icon={User}
          />

          <AuthInput
            id="email"
            type="email"
            label="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            icon={Mail}
          />

          <AuthInput
            id="password"
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            icon={Lock}
            showPassword={showPassword}
            onTogglePassword={() => setShowPassword(!showPassword)}
          />

          <AuthInput
            id="confirmPassword"
            type="password"
            label="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            required
            icon={Lock}
            showPassword={showConfirmPassword}
            onTogglePassword={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          />

          <div className="flex items-center justify-between text-xs pt-1">
            <AuthCheckbox
              id="agreeTerms"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              required
              align="start"
            >
              I agree to the{' '}
              <a
                href="#terms"
                onClick={(e) => e.preventDefault()}
                className="text-brand-secondary hover:underline"
              >
                Terms of Service
              </a>{' '}
              &{' '}
              <a
                href="#privacy"
                onClick={(e) => e.preventDefault()}
                className="text-brand-secondary hover:underline"
              >
                Privacy Policy
              </a>
            </AuthCheckbox>
          </div>

          <AuthButton type="submit" disabled={loading}>
            Create Account
          </AuthButton>
        </fieldset>
      </form>

      <AuthSocialSection provider="Google" disabled />

      <p className="text-xs text-text-secondary text-center mt-8">
        Already have an account?{' '}
        <Link
          to="/login"
          className="text-brand-secondary hover:text-brand-secondary/80 font-bold transition-colors duration-200"
        >
          Sign In
        </Link>
      </p>
    </AuthCard>
  );
};

export default Register;
