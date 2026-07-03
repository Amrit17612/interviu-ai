export const DashboardCard = ({ children, className = '' }) => {
  return (
    <div
      className={`glass-panel p-5 rounded-2xl border border-white/[0.04] bg-white/[0.01] shadow-lg shadow-black/20 ${className}`}
    >
      {children}
    </div>
  );
};

export default DashboardCard;
