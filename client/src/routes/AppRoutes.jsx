import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { Home } from '../pages/Home';

// Scaffold pages for setup routing verification
const LoginScaffold = () => (
  <div className="glass-panel max-w-md mx-auto p-8 rounded-2xl border border-white/5 mt-12 text-center">
    <h2 className="text-2xl font-bold text-white mb-2">Sign In Scaffold</h2>
    <p className="text-sm text-text-secondary mb-6">
      Setup complete! Authenticate to access dashboard.
    </p>
    <a href="/" className="text-xs text-brand-secondary hover:underline">
      Return to Home
    </a>
  </div>
);

const RegisterScaffold = () => (
  <div className="glass-panel max-w-md mx-auto p-8 rounded-2xl border border-white/5 mt-12 text-center">
    <h2 className="text-2xl font-bold text-white mb-2">Register Scaffold</h2>
    <p className="text-sm text-text-secondary mb-6">
      Setup complete! Register your account.
    </p>
    <a href="/" className="text-xs text-brand-secondary hover:underline">
      Return to Home
    </a>
  </div>
);

const NotFound = () => (
  <div className="text-center py-20">
    <h2 className="text-4xl font-extrabold text-white mb-2">404</h2>
    <p className="text-text-secondary mb-6">Page not found.</p>
    <a
      href="/"
      className="gradient-brand text-white text-xs font-semibold py-2 px-4 rounded-xl"
    >
      Go Home
    </a>
  </div>
);

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginScaffold />} />
        <Route path="/register" element={<RegisterScaffold />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};
