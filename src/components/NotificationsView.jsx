import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  CheckCircle2, 
  Info, 
  AlertTriangle,
  Clock
} from 'lucide-react';

export const NotificationsView = () => {
  const notifications = [
    { id: 1, title: 'Salary Received', message: 'Your monthly salary has been credited.', type: 'success', time: '2 hours ago' },
    { id: 2, title: 'Budget Alert', message: 'You have reached 80% of your Food budget.', type: 'warning', time: '5 hours ago' },
    { id: 3, title: 'New Device Login', message: 'A new login was detected from Mumbai, India.', type: 'info', time: '1 day ago' },
    { id: 4, title: 'Payment Successful', message: 'Netflix subscription renewed successfully.', type: 'success', time: '2 days ago' },
  ];

  const icons = {
    success: <CheckCircle2 className="text-emerald-500" size={20} />,
    warning: <AlertTriangle className="text-amber-500" size={20} />,
    info: <Info className="text-blue-500" size={20} />,
  };

  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-10">
        <h2 className="text-3xl font-black tracking-tight flex items-center gap-3">
          <Bell className="text-brand" /> Notifications
        </h2>
        <p className="text-muted-foreground font-medium">Stay updated with your latest financial activities.</p>
      </header>

      <div className="space-y-4">
        {notifications.map((n, idx) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={n.id}
            className="glass-card p-6 flex items-start gap-4 hover:border-brand/30 transition-all cursor-pointer group"
          >
            <div className={`p-3 rounded-2xl ${
              n.type === 'success' ? 'bg-emerald-500/10' : 
              n.type === 'warning' ? 'bg-amber-500/10' : 'bg-blue-500/10'
            }`}>
              {icons[n.type]}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-black text-lg group-hover:text-brand transition-colors">{n.title}</h4>
                <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
                  <Clock size={12} /> {n.time}
                </span>
              </div>
              <p className="text-sm text-muted-foreground font-medium">{n.message}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <button className="text-brand font-black text-xs uppercase tracking-widest hover:underline">
          Mark all as read
        </button>
      </div>
    </div>
  );
};
