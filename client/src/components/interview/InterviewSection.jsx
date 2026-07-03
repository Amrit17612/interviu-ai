export const InterviewSection = ({ title, description, children }) => {
  return (
    <section className="space-y-6 flex flex-col">
      <div className="space-y-1 px-1 select-none">
        <h3 className="text-sm font-bold text-white tracking-tight">{title}</h3>
        {description && (
          <p className="text-xs text-text-secondary leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
};

export default InterviewSection;
