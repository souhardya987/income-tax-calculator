import React from 'react';
import Card from '../ui/Card';
import { Check, X } from 'lucide-react';

const regimeLabel = {
  new: 'New Regime (Default)',
  old: 'Old Regime'
};

const TaxBreakdown = ({ resultsNew, resultsOld }) => {
  const diff = resultsOld.totalTax - resultsNew.totalTax;
  const savings = Math.abs(diff);
  const betterRegime = diff > 0 ? 'new' : 'old';
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
       <Card className={`relative overflow-hidden ${betterRegime === 'new' ? 'ring-2 ring-emerald-500/50' : ''}`}>
          {betterRegime === 'new' && (
             <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl shadow-lg">
                Recommended
             </div>
          )}
          <h3 className="text-lg font-semibold text-slate-300 mb-4">{regimeLabel.new}</h3>
          <div className="space-y-3">
             <div className="flex justify-between text-sm">
                <span className="text-slate-400">Taxable Income</span>
                <span className="text-slate-200 font-mono">₹{resultsNew.taxableIncome.toLocaleString()}</span>
             </div>
             <div className="flex justify-between text-sm">
                <span className="text-slate-400">Base Tax</span>
                <span className="text-slate-200 font-mono">₹{resultsNew.baseTax.toLocaleString()}</span>
             </div>
             <div className="flex justify-between text-sm">
                <span className="text-slate-400">Cess (4%)</span>
                <span className="text-slate-200 font-mono">₹{resultsNew.cess.toLocaleString()}</span>
             </div>
             <div className="h-px bg-slate-700/50 my-2"></div>
             <div className="flex justify-between items-center">
                <span className="text-slate-300 font-medium">Total Tax</span>
                <span className="text-2xl font-bold text-emerald-400">₹{resultsNew.totalTax.toLocaleString()}</span>
             </div>
          </div>
       </Card>

       <Card className={`relative overflow-hidden ${betterRegime === 'old' ? 'ring-2 ring-emerald-500/50' : ''}`}>
          {betterRegime === 'old' && (
             <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl shadow-lg">
                Recommended
             </div>
          )}
          <h3 className="text-lg font-semibold text-slate-300 mb-4">{regimeLabel.old}</h3>
           <div className="space-y-3">
             <div className="flex justify-between text-sm">
                <span className="text-slate-400">Taxable Income</span>
                <span className="text-slate-200 font-mono">₹{resultsOld.taxableIncome.toLocaleString()}</span>
             </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Base Tax</span>
                <span className="text-slate-200 font-mono">₹{resultsOld.baseTax.toLocaleString()}</span>
             </div>
             <div className="flex justify-between text-sm">
                <span className="text-slate-400">Cess (4%)</span>
                <span className="text-slate-200 font-mono">₹{resultsOld.cess.toLocaleString()}</span>
             </div>
             <div className="h-px bg-slate-700/50 my-2"></div>
             <div className="flex justify-between items-center">
                <span className="text-slate-300 font-medium">Total Tax</span>
                <span className="text-2xl font-bold text-amber-400">₹{resultsOld.totalTax.toLocaleString()}</span>
             </div>
          </div>
       </Card>
        
       <div className="md:col-span-2">
           <div className="bg-gradient-to-r from-emerald-900/40 to-teal-900/40 border border-emerald-500/20 rounded-xl p-4 flex items-center justify-center gap-3 text-emerald-200">
              <Check className="w-5 h-5 text-emerald-400" />
              <span>
                 You save <span className="font-bold text-emerald-300">₹{savings.toLocaleString()}</span> with the <span className="font-bold uppercase">{betterRegime} Regime</span>.
              </span>
           </div>
       </div>
    </div>
  );
};

export default TaxBreakdown;
