import React from 'react';
import { Lightbulb, Info } from 'lucide-react';

const SmartSuggestions = ({ suggestions }) => {
  return (
    <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-2xl p-6 backdrop-blur-md">
      <h3 className="text-lg font-semibold text-amber-200 mb-4 flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-amber-400" />
        Smart Insights
      </h3>
      <div className="space-y-3">
        {suggestions.map((suggestion, index) => (
          <div key={index} className="flex items-start gap-3 bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
             <Info className="w-4 h-4 text-slate-400 mt-1 flex-shrink-0" />
             <p className="text-slate-300 text-sm leading-relaxed">
               {suggestion.message}
             </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SmartSuggestions;
