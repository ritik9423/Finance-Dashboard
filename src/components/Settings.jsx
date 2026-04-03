import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Bell, 
  Lock, 
  Globe, 
  CreditCard, 
  Trash2, 
  Save,
  CheckCircle2
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const Settings = () => {
  const { state, updateProfile, updateSecurity } = useFinance();
  const [success, setSuccess] = useState(false);

  const handleSave = () => {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const sections = [
    {
      title: "Profile Settings",
      icon: User,
      fields: [
        { label: "Full Name", value: state.user.name, type: "text", name: "name" },
        { label: "Email Address", value: state.user.email, type: "email", name: "email" },
      ]
    },
    {
      title: "Preferences",
      icon: Globe,
      fields: [
        { label: "Currency", value: "USD ($)", type: "select", options: ["USD ($)", "INR (₹)", "EUR (€)"] },
        { label: "Language", value: "English", type: "select", options: ["English", "Hindi", "Spanish"] },
      ]
    },
    {
      title: "Security",
      icon: Lock,
      fields: [
        { label: "Two-Factor Auth", value: state.security?.twoFactor ? "Enabled" : "Disabled", type: "toggle", name: "twoFactor" },
        { label: "Session Timeout", value: state.security?.timeout || "30 Mins", type: "select", options: ["15 Mins", "30 Mins", "1 Hour"], name: "timeout" },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <motion.header 
        className="mb-8">
        <h2 className="text-3xl font-black tracking-tight">Settings</h2>
        <p className="text-muted-foreground">Manage your account preferences and security.</p>
      </motion.header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Sidebar for Settings (Internal) */}
        <div className="md:col-span-1 space-y-2">
          {sections.map((section) => (
            <button 
              key={section.title}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-brand-light hover:text-brand transition-all text-left font-bold text-sm text-muted-foreground"
            >
              <section.icon size={18} />
              {section.title}
            </button>
          ))}
        </div>

        {/* Right Content Area */}
        <div className="md:col-span-2 space-y-6">
          {sections.map((section, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={section.title} 
              className="glass-card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-brand/10 text-brand rounded-xl flex items-center justify-center">
                  <section.icon size={20} />
                </div>
                <h3 className="text-xl font-bold">{section.title}</h3>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {section.fields.map((field) => (
                  <div key={field.label} className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                      {field.label}
                    </label>
                    {field.type === "toggle" ? (
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-6 bg-brand rounded-full relative p-1 cursor-pointer">
                          <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
                        </div>
                        <span className="text-sm font-bold">{field.value}</span>
                      </div>
                    ) : field.type === "select" ? (
                      <select className="w-full px-4 py-2.5 bg-brand-light rounded-xl border border-brand/10 font-bold text-sm outline-none focus:ring-2 focus:ring-brand/30">
                        {field.options.map(opt => <option key={opt}>{opt}</option>)}
                      </select>
                    ) : (
                      <input 
                        type={field.type} 
                        defaultValue={field.value}
                        name={field.name}
                        onChange={(e) => {
                          const val = e.target.value;
                          const name = e.target.name;
                          if (name === 'name' || name === 'email') updateProfile({ [name]: val });
                          else updateSecurity({ [name]: val });
                        }}
                        className="w-full px-4 py-2.5 bg-brand-light rounded-xl border border-brand/10 font-bold text-sm outline-none focus:ring-2 focus:ring-brand/30"
                      />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Danger Zone */}
          <div className="glass-card p-8 border-rose-500/20 bg-rose-500/5">
            <h3 className="text-xl font-bold text-rose-500 mb-4 flex items-center gap-2">
              <Trash2 size={20} /> Danger Zone
            </h3>
            <p className="text-sm text-muted-foreground mb-6">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="px-6 py-3 bg-rose-500 text-white rounded-xl font-black text-sm hover:bg-rose-600 transition-all">
              Delete Account
            </button>
          </div>

          {/* Save Button Floating/Bottom */}
          <div className="flex items-center justify-end gap-4 pt-6">
            <button className="px-8 py-3 font-bold text-muted-foreground hover:text-foreground">Cancel</button>
            <button 
              onClick={handleSave}
              className="px-10 py-3 premium-gradient text-white rounded-xl font-black shadow-lg shadow-brand/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              {success ? <CheckCircle2 size={18} /> : <Save size={18} />}
              {success ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
