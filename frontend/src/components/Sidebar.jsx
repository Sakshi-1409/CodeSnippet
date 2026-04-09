import { NavLink } from 'react-router-dom';
import { Home, LayoutDashboard, Bookmark, Code, Settings } from 'lucide-react';

const Sidebar = () => {
  const navLinks = [
    { name: 'Discover', icon: Home, path: '/' },
    { name: 'My Snippets', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Saved Snippets', icon: Bookmark, path: '/saved' },
    { name: 'Create New', icon: Code, path: '/create' },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 pt-20 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden lg:flex flex-col transition-colors duration-300 z-40">
      <div className="px-4 py-6 flex-grow flex flex-col gap-2">
        <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 px-3">Menu</div>
        
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) => 
              `flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold transition-all ${
                isActive 
                  ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
              }`
            }
          >
            <link.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            {link.name}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 transition-all">
          <Settings size={20} />
          Settings
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
