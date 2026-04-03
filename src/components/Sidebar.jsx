import { 
  LayoutDashboard, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  PieChart as PieChartIcon, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Lightbulb,
  X,
  User,
  ShieldCheck,
  Eye,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFinance } from '../context/FinanceContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const NavItem = ({ icon: Icon, label, active = false, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex items-center w-full gap-3 px-4 py-3 rounded-xl transition-all duration-300 group text-left",
      active 
        ? "bg-brand text-white shadow-lg shadow-brand/20" 
        : "text-muted-foreground hover:bg-brand-light hover:text-brand"
    )}
  >
    <Icon size={20} className={cn("transition-transform duration-300 group-hover:scale-110")} />
    <span className="font-medium">{label}</span>
  </button>
);

export const Sidebar = ({ activeTab, onSelect, isOpen, onClose }) => {
  const { state, setRole } = useFinance();
  const isAdmin = state.role === 'admin';

  const handleToggleRole = () => {
    setRole(isAdmin ? 'viewer' : 'admin');
  };

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'income', icon: ArrowUpRight, label: 'Income' },
    { id: 'expenses', icon: ArrowDownLeft, label: 'Expenses' },
    { id: 'budget', icon: PieChartIcon, label: 'Budget' },
    { id: 'insights', icon: Lightbulb, label: 'Insights' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70] lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={cn(
        "fixed left-0 top-0 h-screen w-64 glass-card border-none rounded-none flex flex-col p-6 z-[80] transition-transform duration-500 lg:translate-x-0",
        isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between mb-10 px-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white shadow-lg">
              <Wallet size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">FinVibe</h1>
          </div>
          <button onClick={onClose} className="lg:hidden p-2 text-muted-foreground hover:bg-brand-light rounded-lg">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          {menuItems.map((item) => (
            <NavItem 
              key={item.id}
              icon={item.icon} 
              label={item.label} 
              active={activeTab === item.id}
              onClick={() => onSelect(item.id)}
            />
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2 pt-6 border-t border-white/10 text-xs">
          <NavItem icon={Settings} label="Settings" onClick={() => onSelect('settings')} active={activeTab === 'settings'} />
          <NavItem icon={LogOut} label="Log Out" onClick={() => alert('Logging out...')} />
        </div>

        <div className="mt-8 p-4 bg-brand-light rounded-2xl border border-brand/20 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-brand/10 rounded-full blur-2xl group-hover:bg-brand/20 transition-all duration-500" />
          <div className="flex items-center gap-2 mb-1">
            <div className={cn(
              "w-2 h-2 rounded-full animate-pulse",
              isAdmin ? "bg-emerald-500" : "bg-amber-500"
            )} />
            <p className="text-xs font-semibold text-brand uppercase tracking-wider">
              {isAdmin ? 'Admin Viewer' : 'Standard Viewer'}
            </p>
          </div>
          <p className="text-sm font-bold text-foreground mb-3">
            {isAdmin ? 'Full Access' : 'View Only Mode'}
          </p>
          <button 
            onClick={handleToggleRole}
            className={cn(
              "w-full py-2.5 flex items-center justify-center gap-2 text-xs font-bold rounded-xl transition-all shadow-sm",
              isAdmin 
                ? "bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-500/20" 
                : "bg-amber-500 text-white hover:bg-amber-600 shadow-amber-500/20"
            )}
          >
            {isAdmin ? <ShieldCheck size={14} /> : <Eye size={14} />}
            Switch to {isAdmin ? 'Viewer' : 'Admin'}
          </button>
        </div>
      </aside>
    </>
  );
};
