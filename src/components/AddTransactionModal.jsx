import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, CreditCard, Calendar, Tag, DollarSign } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const categories = ['Technology', 'Food', 'Entertainment', 'Housing', 'Shopping', 'Income', 'Health', 'Investments', 'Transportation', 'Utilities'];

export const AddTransactionModal = ({ isOpen, onClose }) => {
  const { state, addTransaction } = useFinance();
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
    type: 'expense'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.amount) return;

    const newTransaction = {
      id: Date.now(),
      ...formData,
      amount: formData.type === 'expense' ? -Math.abs(formData.amount) : Math.abs(formData.amount),
      status: 'completed',
      icon: formData.type === 'income' ? '💰' : '💸'
    };

    await addTransaction(newTransaction);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="glass-card w-full max-w-lg overflow-hidden relative z-10 p-0"
          >
            <div className="premium-gradient p-6 text-white flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black tracking-tight">New Transaction</h2>
                <p className="text-white/70 text-sm font-medium italic">Track your financial journey</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'expense' })}
                  className={`py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                    formData.type === 'expense' 
                      ? "bg-rose-500 text-white shadow-lg shadow-rose-500/25" 
                      : "bg-slate-100 dark:bg-slate-800 text-muted-foreground"
                  }`}
                >
                  <DollarSign size={18} /> Expense
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'income' })}
                  className={`py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                    formData.type === 'income' 
                      ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25" 
                      : "bg-slate-100 dark:bg-slate-800 text-muted-foreground"
                  }`}
                >
                  <Plus size={18} /> Income
                </button>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <CreditCard size={18} />
                  </div>
                  <input
                    required
                    type="text"
                    placeholder="Transaction Name"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-border focus:ring-2 focus:ring-brand/30 focus:border-brand/50 outline-none font-bold"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-black text-lg">
                    $
                  </div>
                  <input
                    required
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-border focus:ring-2 focus:ring-brand/30 focus:border-brand/50 outline-none font-black text-xl"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                      <Tag size={18} />
                    </div>
                    <select
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-border focus:ring-2 focus:ring-brand/30 focus:border-brand/50 outline-none font-bold appearance-none cursor-pointer"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                      <Calendar size={18} />
                    </div>
                    <input
                      type="date"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-border focus:ring-2 focus:ring-brand/30 focus:border-brand/50 outline-none font-bold"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 premium-gradient text-white rounded-2xl font-black text-lg shadow-xl shadow-brand/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Create Transaction
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
