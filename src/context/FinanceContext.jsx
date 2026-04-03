import React, { createContext, useContext, useReducer, useEffect } from 'react';

// --- Initial Data ---
const initialTransactions = [
  { id: 1, name: 'Apple Store', category: 'Technology', amount: -999, date: '2026-03-28', type: 'expense', status: 'completed', icon: '' },
  { id: 2, name: 'Salary Deposit', category: 'Income', amount: 5000, date: '2026-03-27', type: 'income', status: 'completed', icon: '💰' },
  { id: 3, name: 'Netflix Subscription', category: 'Entertainment', amount: -15.99, date: '2026-03-26', type: 'expense', status: 'pending', icon: '🍿' },
  { id: 4, name: 'Starbucks Coffee', category: 'Food', amount: -5.50, date: '2026-03-25', type: 'expense', status: 'completed', icon: '☕' },
  { id: 5, name: 'Rent Payment', category: 'Housing', amount: -1200, date: '2026-03-20', type: 'expense', status: 'completed', icon: '🏠' },
  { id: 6, name: 'Amazon Purchase', category: 'Shopping', amount: -89.99, date: '2026-03-18', type: 'expense', status: 'failed', icon: '📦' },
  { id: 7, name: 'Freelance Design', category: 'Income', amount: 1200, date: '2026-03-15', type: 'income', status: 'completed', icon: '🎨' },
  { id: 8, name: 'Gym Membership', category: 'Health', amount: -45, date: '2026-03-10', type: 'expense', status: 'completed', icon: '🏋️' },
  { id: 9, name: 'Grocery Market', category: 'Food', amount: -125.40, date: '2026-03-05', type: 'expense', status: 'completed', icon: '🛒' },
  { id: 10, name: 'Dividend Payout', category: 'Investments', amount: 350, date: '2026-03-02', type: 'income', status: 'completed', icon: '📈' },
];

const initialState = {
  transactions: JSON.parse(localStorage.getItem('transactions_v2_2026')) || initialTransactions,
  role: localStorage.getItem('userRole') || 'admin',
  isDarkMode: JSON.parse(localStorage.getItem('isDarkMode')) || false,
  isLoading: false,
  notification: { isOpen: false, message: '', type: 'success' },
  security: { twoFactor: true, timeout: '30 Mins' },
  user: {
    name: 'Ritik Kumar',
    email: 'ritik@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ritik',
    phone: '+91 9876543210',
    location: 'Delhi, India',
    bio: 'Financial enthusiast and software developer.'
  }
};

// --- Reducer ---
const financeReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_NOTIFICATION':
      return { ...state, notification: action.payload };
    case 'CLOSE_NOTIFICATION':
      return { ...state, notification: { ...state.notification, isOpen: false } };
    case 'UPDATE_PROFILE':
      return { ...state, user: { ...state.user, ...action.payload } };
    case 'UPDATE_SECURITY':
      return { ...state, security: { ...state.security, ...action.payload } };
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
        isLoading: false,
        notification: { isOpen: true, message: 'Transaction added successfully!', type: 'success' },
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
        isLoading: false,
        notification: { isOpen: true, message: 'Transaction removed.', type: 'info' },
      };
    case 'SET_ROLE':
      return { 
        ...state, 
        role: action.payload,
      };
    case 'TOGGLE_THEME':
      return { ...state, isDarkMode: !state.isDarkMode };
    default:
      return state;
  }
};

// --- Context ---
const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [state, dispatch] = useReducer(financeReducer, initialState);

  // --- Mock API Helpers ---
  const addTransaction = async (transaction) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
  };

  const deleteTransaction = async (id) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  };

  const setRole = (role) => dispatch({ type: 'SET_ROLE', payload: role });
  const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME', payload: null });
  const closeNotification = () => dispatch({ type: 'CLOSE_NOTIFICATION' });
  const updateProfile = (userData) => dispatch({ type: 'UPDATE_PROFILE', payload: userData });
  const updateSecurity = (securityData) => dispatch({ type: 'UPDATE_SECURITY', payload: securityData });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('transactions_v2_2026', JSON.stringify(state.transactions));
  }, [state.transactions]);

  useEffect(() => {
    localStorage.setItem('userRole', state.role);
  }, [state.role]);

  useEffect(() => {
    localStorage.setItem('isDarkMode', JSON.stringify(state.isDarkMode));
  }, [state.isDarkMode]);

  return (
    <FinanceContext.Provider value={{ 
      state, 
      dispatch, 
      addTransaction, 
      deleteTransaction, 
      setRole, 
      toggleTheme, 
      closeNotification, 
      updateProfile,
      updateSecurity
    }}>
      {children}
    </FinanceContext.Provider>
  );
};


export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
