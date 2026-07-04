import { Routes, Route, Link } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { Home } from '../pages/Home';
import { PublicLayout } from '../layouts/PublicLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ProtectedRoute } from '../components/auth/ProtectedRoute';

// Import newly created modular view components
import { Login } from '../pages/Auth/Login';
import { Register } from '../pages/Auth/Register';
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { Interviews } from '../pages/Dashboard/Interviews';
import { InterviewSetup } from '../pages/Dashboard/InterviewSetup';
import { InterviewSession } from '../pages/Dashboard/InterviewSession';
import { Reports } from '../pages/Dashboard/Reports';
import { Profile } from '../pages/Dashboard/Profile';
import { Settings } from '../pages/Dashboard/Settings';

const NotFound = () => (
  <div className="text-center py-20 bg-bg-dark min-h-screen flex flex-col justify-center items-center">
    <h2 className="text-4xl font-extrabold text-white mb-2">404</h2>
    <p className="text-neutral-400 mb-6">Page not found.</p>
    <Link
      to="/"
      className="gradient-brand text-white text-xs font-semibold py-2.5 px-5 rounded-xl"
    >
      Go Home
    </Link>
  </div>
);

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public layout route (landing page, auth pages, fallback 404) */}
      <Route element={<MainLayout />}>
        {/* Landing Page */}
        <Route path="/" element={<Home />} />

        {/* Public auth pages wrapped in PublicLayout */}
        <Route element={<PublicLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Protected Dashboard layout route (independent of landing page components/scrolling) */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/interviews" element={<Interviews />} />
        <Route
          path="/dashboard/interviews/:templateId/setup"
          element={<InterviewSetup />}
        />
        <Route
          path="/dashboard/interviews/:templateId/session"
          element={<InterviewSession />}
        />
        <Route path="/dashboard/reports" element={<Reports />} />
        <Route path="/dashboard/profile" element={<Profile />} />
        <Route path="/dashboard/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
};
