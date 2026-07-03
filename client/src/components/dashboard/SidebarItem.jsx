import { NavLink } from 'react-router-dom';

export const SidebarItem = ({
  name,
  path,
  icon: Icon,
  end = false,
  onClick,
}) => {
  return (
    <NavLink
      to={path}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-secondary/50 outline-none select-none border-l-2 ${
          isActive
            ? 'bg-white/[0.04] text-white border-brand-secondary shadow-md shadow-brand-secondary/5'
            : 'text-text-secondary border-transparent hover:text-white hover:bg-white/[0.02]'
        }`
      }
    >
      <Icon className="w-4 h-4 shrink-0" />
      <span>{name}</span>
    </NavLink>
  );
};

export default SidebarItem;
