export const Card = ({ children, className = '' }) => {
  return (
    <div className={`rounded-xl border border-slate-800 bg-slate-900/60 shadow-lg ${className}`}>
      {children}
    </div>
  );
};

