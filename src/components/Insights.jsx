import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Lightbulb, Target, ArrowRight, Star, AlertCircle } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const Insights = () => {
  const { state } = useFinance();
  const transactions = state.transactions;

  // 1. Calculate Highest Spending Category
  const categoryTotals = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {});

  const highestCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0] || ['None', 0];

  // 2. Metrics Calculation
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + Math.abs(t.amount), 0);
  
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;
  const budgetUsed = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : (totalExpenses > 0 ? 100 : 0);

  // 3. Dynamic AI Prediction/Observation
  let aiMessage = "";
  if (budgetUsed > 90) {
    aiMessage = `Critical Alert: Your expenses have reached ${budgetUsed.toFixed(0)}% of your income. We strongly suggest reducing discretionary spending immediately.`;
  } else if (highestCategory[1] > (totalExpenses * 0.4)) {
    aiMessage = `High Category Alert: Your spending on ${highestCategory[0]} ($${highestCategory[1].toLocaleString()}) accounts for over 40% of your total monthly expenses.`;
  } else if (savingsRate > 20) {
    aiMessage = `Financial Excellence: Your current savings rate is ${savingsRate.toFixed(1)}%. You're performing significantly better than the average user in your bracket.`;
  } else {
    aiMessage = `Observational Insight: Your finances are stable. Reducing spending in ${highestCategory[0]} by just 10% could boost your monthly savings by $${(highestCategory[1] * 0.1).toFixed(0)}.`;
  }

  // 4. Generate Insight Cards
  const insights = [
    {
      title: "Top Expense",
      value: highestCategory[0],
      description: `You spent $${highestCategory[1].toLocaleString()} on ${highestCategory[0]} this month.`,
      icon: TrendingDown,
      color: "text-rose-500",
      bg: "bg-rose-500/10"
    },
    {
      title: "Savings Rate",
      value: `${savingsRate.toFixed(1)}%`,
      description: "Portion of your income saved after all expenses.",
      icon: TrendingUp,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10"
    },
    {
      title: "Monthly Budget",
      value: `$${totalIncome.toLocaleString()}`,
      description: "Total incoming funds tracked for this period.",
      icon: Target,
      color: "text-brand",
      bg: "bg-brand/10"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={insight.title}
            className="glass-card p-6 flex flex-col gap-4 relative overflow-hidden group"
          >
            <div className={`w-12 h-12 ${insight.bg} ${insight.color} rounded-2xl flex items-center justify-center`}>
              <insight.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{insight.title}</p>
              <h4 className="text-2xl font-black">{insight.value}</h4>
              <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{insight.description}</p>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <insight.icon size={80} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8 bg-brand/5 border-brand/20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-brand text-white rounded-xl flex items-center justify-center">
              <Star size={20} />
            </div>
            <h3 className="text-xl font-black">AI Observational Insight</h3>
          </div>
          <p className="text-foreground/80 leading-relaxed mb-6 font-medium">
            "{aiMessage}"
          </p>
          <button className="flex items-center gap-2 text-brand font-bold hover:gap-3 transition-all">
            Set Alert Now <ArrowRight size={18} />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8 border-dashed"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl flex items-center justify-center">
              <AlertCircle size={20} />
            </div>
            <h3 className="text-xl font-black">Budget Tracking</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span>Income vs Expense</span>
                <span>{budgetUsed.toFixed(0)}%</span>
              </div>
              <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(budgetUsed, 100)}%` }}
                  className={`h-full ${budgetUsed > 90 ? 'bg-rose-500' : 'premium-gradient'}`}
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {totalIncome > totalExpenses 
                ? `You have $${(totalIncome - totalExpenses).toLocaleString()} remaining this month.`
                : `You have exceeded your income by $${(totalExpenses - totalIncome).toLocaleString()}.`
              }
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
