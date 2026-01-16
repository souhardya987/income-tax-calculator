import React, { useRef } from 'react';
import AppLayout from './components/layout/AppLayout';
import IncomeForm from './components/forms/IncomeForm';
import TaxBreakdown from './components/results/TaxBreakdown';
import Visualizer from './components/results/Visualizer';
import SmartSuggestions from './components/results/SmartSuggestions';
import { TaxProvider, useTax } from './context/TaxContext';
import { Printer } from 'lucide-react';
import Button from './components/ui/Button';

// Inner component to consume Context
const TaxCalculatorApp = () => {
  const { data, updateField, results } = useTax();
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <AppLayout>
      <div className="space-y-8 print:space-y-4">
        {/* Header Actions */}
        <div className="flex justify-end print:hidden">
            <Button variant="outline" onClick={handlePrint} className="gap-2">
                <Printer className="w-4 h-4" />
                Export / Print
            </Button>
        </div>

        {/* Input Section */}
        <div className="print:break-inside-avoid">
             <IncomeForm values={data} onChange={updateField} />
        </div>
        
        {/* Results Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:block print:space-y-6">
          <div className="md:col-span-2 space-y-6">
             {/* Smart Suggestions */}
             {results.suggestions.length > 0 && (
                <div className="print:hidden">
                    <SmartSuggestions suggestions={results.suggestions} />
                </div>
             )}
            
            <div className="print:break-inside-avoid">
                <TaxBreakdown 
                resultsNew={results.newRegimeTax} 
                resultsOld={results.oldRegimeTax} 
                />
            </div>
          </div>
          
          <div className="md:col-span-1 print:break-inside-avoid">
             <Visualizer 
                income={results.totalIncome} 
                tax={results.betterRegime === 'new' ? results.newRegimeTax.totalTax : results.oldRegimeTax.totalTax} 
                other={0}
             />
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

// Root App wrapping with Provider
function App() {
  return (
    <TaxProvider>
      <TaxCalculatorApp />
    </TaxProvider>
  );
}

export default App;
