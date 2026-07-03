import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import {
  MOCK_STATS,
  MOCK_ACTIONS,
  MOCK_ACTIVITIES,
  MOCK_PROGRESS,
} from '../../constants/dashboardData';
import { StatCard } from '../../components/dashboard/StatCard';
import { ActionCard } from '../../components/dashboard/ActionCard';
import { ProgressCard } from '../../components/dashboard/ProgressCard';
import { ActivityItem } from '../../components/dashboard/ActivityItem';
import { DashboardSection } from '../../components/dashboard/DashboardSection';
import { DashboardCard } from '../../components/dashboard/DashboardCard';

export const Dashboard = () => {
  const { user } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-7xl mx-auto p-6 md:p-8 space-y-8"
    >
      {/* Welcome Header Section */}
      <div className="space-y-1.5 select-none">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
          Hello, {user?.name || 'Candidate'}
        </h2>
        <p className="text-xs text-text-secondary">
          Ready to accelerate your placement preparation today?
        </p>
      </div>

      {/* Metrics Row Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {MOCK_STATS.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            trend={stat.trend}
            trendType={stat.trendType}
            icon={stat.icon}
          />
        ))}
      </div>

      {/* Split Columns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Columns (Left) */}
        <div className="lg:col-span-2 space-y-8 flex flex-col">
          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MOCK_ACTIONS.map((action) => (
              <ActionCard
                key={action.title}
                title={action.title}
                description={action.description}
                actionText={action.actionText}
                icon={action.icon}
                path={action.path}
                primary={action.primary}
              />
            ))}
          </div>

          {/* Recent Activity List */}
          <DashboardSection
            title="Recent Activity"
            actionLink={{
              label: 'View All Reports',
              path: '/dashboard/reports',
            }}
          >
            <DashboardCard className="p-5 flex flex-col gap-1.5">
              {MOCK_ACTIVITIES.map((activity) => (
                <ActivityItem
                  key={activity.id}
                  role={activity.role}
                  category={activity.category}
                  date={activity.date}
                  score={activity.score}
                  status={activity.status}
                />
              ))}
            </DashboardCard>
          </DashboardSection>
        </div>

        {/* Sidebar Column (Right) */}
        <div className="space-y-8 flex flex-col">
          {/* Learning Progress Cards List */}
          <section className="space-y-3.5 flex flex-col">
            <h3 className="text-sm font-bold text-white tracking-tight px-1 select-none">
              Learning Progress
            </h3>
            <div className="flex flex-col gap-4">
              {MOCK_PROGRESS.map((progress) => (
                <ProgressCard
                  key={progress.name}
                  name={progress.name}
                  percentage={progress.percentage}
                  theme={progress.theme}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
