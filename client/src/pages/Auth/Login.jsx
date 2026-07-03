import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { AuthCard } from '../../components/auth/AuthCard';
import { AuthInput } from '../../components/auth/AuthInput';
import { AuthCheckbox } from '../../components/auth/AuthCheckbox';
import { AuthButton } from '../../components/auth/AuthButton';
import { AuthSocialSection } from '../../components/auth/AuthSocialSection';
import { AuthError } from '../../components/auth/AuthError';

export const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Hidden placeholder error state as requested
  const [error] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch {
      // TODO: Handle authentication error states in the UI
    }
  };

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to continue your placement readiness journey"
    >
      <AuthError message={error} />

      <form onSubmit={handleSubmit}>
        <fieldset disabled={loading} className="space-y-5 border-none p-0 m-0">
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

          <div className="flex items-center justify-between text-xs pt-1">
            <AuthCheckbox
              id="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            >
              Remember Me
            </AuthCheckbox>
            <a
              href="#forgot-password"
              onClick={(e) => e.preventDefault()}
              className="text-brand-secondary hover:text-brand-secondary/80 font-medium transition-colors hover:underline"
            >
              Forgot Password?
            </a>
          </div>

          <AuthButton type="submit" disabled={loading}>
            Sign In
          </AuthButton>
        </fieldset>
      </form>

      <AuthSocialSection provider="Google" disabled />

      <p className="text-xs text-text-secondary text-center mt-8">
        Don't have an account?{' '}
        <Link
          to="/register"
          className="text-brand-secondary hover:text-brand-secondary/80 font-bold transition-colors duration-200"
        >
          Sign Up
        </Link>
      </p>
    </AuthCard>
  );
};

export default Login;
