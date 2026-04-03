import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { useFinance } from '../context/FinanceContext';

const COLORS = ['#aa3bff', '#7c3aed', '#6366f1', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export const CategoryChart = () => {
  const { state } = useFinance();
  const transactions = state.transactions;

  const data = useMemo(() => {
    const expenseMap = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
        return acc;
      }, {});

    return Object.entries(expenseMap).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card p-8 min-h-[415px] flex flex-col items-center justify-center relative overflow-hidden"
    >
      <div className="absolute top-8 left-8">
        <h3 className="text-xl font-black tracking-tight text-foreground">Spending</h3>
        <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">Breakdown</p>
      </div>

      {data.length > 0 ? (
        <>
          <div className="w-full h-[250px] mt-8">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={1500}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={8} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                    fontWeight: 'bold'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-4 max-w-full">
            {data.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="text-[10px] font-bold text-muted-foreground whitespace-nowrap">{entry.name}</span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center opacity-40 py-20 flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-2xl">
            ∅
          </div>
          <p className="font-bold text-lg">No expense data</p>
        </div>
      )}
    </motion.div>
  );
};
