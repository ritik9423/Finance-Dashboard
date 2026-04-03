import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const SummaryCard = ({ title, amount, percentage, trend, icon: Icon, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-6 flex flex-col gap-4 relative overflow-hidden group"
    >
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-brand/5 rounded-full blur-3xl group-hover:bg-brand/10 transition-all duration-500" />
      
      <div className="flex items-center justify-between">
        <div className="p-3 bg-brand-light rounded-2xl text-brand group-hover:scale-110 transition-transform duration-300">
          <Icon size={24} />
        </div>
        <div className={cn(
          "flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold",
          trend === 'up' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400"
        )}>
          {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          {percentage}%
        </div>
      </div>

      <div>
        <p className="text-muted-foreground font-semibold text-sm mb-1 uppercase tracking-wider">{title}</p>
        <h2 className="text-3xl font-black tracking-tight text-foreground">{amount}</h2>
      </div>
      
      <div className="h-1 bg-brand-light rounded-full mt-4 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "65%" }}
          transition={{ duration: 1, delay: delay + 0.5 }}
          className="h-full bg-brand"
        />
      </div>
    </motion.div>
  );
};
