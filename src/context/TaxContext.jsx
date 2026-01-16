import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { calculateTax, TAX_REGIMES } from '../logic/taxEngine';

// Create Context
const TaxContext = createContext();

// Custom Hook for using the context
export const useTax = () => {
  const context = useContext(TaxContext);
  if (!context) {
    throw new Error('useTax must be used within a TaxProvider');
  }
  return context;
};

// Provider Component
export const TaxProvider = ({ children }) => {
  // --- 1. State Initialization ---
  const [data, setData] = useState({
    salary: 0,
    interest: 0,
    other: 0,
    deductions: {
      '80c': 0,
      '80d': 0,
      'hra': 0,
      'other': 0
    }
  });

  // --- 2. Action Handlers (Reducers-ish) ---
  const updateField = (field, value) => {
     if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setData(prev => ({ ...prev, [field]: value }));
    }
  };

  // --- 3. Derived State (Calculations) ---
  // Memoized so it only recalculates when 'data' changes
  const results = useMemo(() => {
    const totalIncome = (data.salary || 0) + (data.interest || 0) + (data.other || 0);
    const newRegimeTax = calculateTax(totalIncome, data.deductions, TAX_REGIMES.NEW);
    const oldRegimeTax = calculateTax(totalIncome, data.deductions, TAX_REGIMES.OLD);
    
    // Determine the optimal regime
    const betterRegime = newRegimeTax.totalTax <= oldRegimeTax.totalTax ? 'new' : 'old';
    const savings = Math.abs(newRegimeTax.totalTax - oldRegimeTax.totalTax);

    // Smart Suggestions Logic
    const suggestions = [];
    
    // 80C Suggestion (only relevant for Old Regime usually, but good to know)
    const current80C = data.deductions['80c'] || 0;
    if (betterRegime === 'old' && current80C < 150000) {
       suggestions.push({
         id: '80c',
         type: 'saving',
         message: `Invest ₹${(150000 - current80C).toLocaleString()} more in 80C (PPF, ELSS) to save tax.`
       });
    }

    // Standard Deduction Tip
    if (betterRegime === 'new') {
        suggestions.push({
            id: 'std_deduction',
            type: 'info',
            message: 'You get a flat ₹75,000 Standard Deduction in the New Regime.'
        });
    }

    return { 
      totalIncome, 
      newRegimeTax, 
      oldRegimeTax, 
      betterRegime, 
      savings,
      suggestions 
    };
  }, [data]);

  const value = {
    data,
    updateField,
    results
  };

  return (
    <TaxContext.Provider value={value}>
      {children}
    </TaxContext.Provider>
  );
};
