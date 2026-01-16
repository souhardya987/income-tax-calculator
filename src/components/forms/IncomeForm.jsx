import React from 'react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import { IndianRupee } from 'lucide-react';

const IncomeForm = ({ values, onChange }) => {
  const handleChange = (field) => (e) => {
    // Parse to number, allow empty string
    const val = e.target.value;
    const numVal = val === '' ? 0 : parseFloat(val);
    onChange(field, isNaN(numVal) ? 0 : numVal);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      <Card className="md:col-span-2">
        <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
          <IndianRupee className="w-5 h-5 text-emerald-400" />
          Income Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            label="Gross Annual Salary" 
            id="salary" 
            type="number"
            value={values.salary || ''} 
            onChange={handleChange('salary')}
            prefix="₹"
            placeholder="e.g. 1200000"
          />
          <Input 
            label="Interest Income" 
            id="interest" 
            type="number"
            value={values.interest || ''} 
            onChange={handleChange('interest')}
            prefix="₹"
            placeholder="Savings account interest"
          />
          <Input 
            label="Other Income" 
            id="other" 
            type="number"
            value={values.other || ''} 
            onChange={handleChange('other')}
            prefix="₹"
            placeholder="Freelance, Capital Gains etc."
          />
        </div>
      </Card>
      
      <Card className="md:col-span-2">
        <h2 className="text-xl font-semibold text-slate-100 mb-6">Deductions (Old Regime)</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input 
            label="Section 80C" 
            id="80c" 
            type="number"
            value={values.deductions['80c'] || ''} 
            onChange={(val) => onChange('deductions.80c', parseFloat(val.target.value) || 0)}
            prefix="₹"
            placeholder="Max 1.5L"
          />
           <Input 
            label="HRA Exemption" 
            id="hra" 
            type="number"
            value={values.deductions['hra'] || ''} 
            onChange={(val) => onChange('deductions.hra', parseFloat(val.target.value) || 0)}
            prefix="₹"
            placeholder="Calculated HRA"
          />
           <Input 
            label="Section 80D (Health)" 
            id="80d" 
            type="number"
            value={values.deductions['80d'] || ''} 
            onChange={(val) => onChange('deductions.80d', parseFloat(val.target.value) || 0)}
            prefix="₹"
            placeholder="Medical Insurance"
          />
        </div>
      </Card>
    </div>
  );
};

export default IncomeForm;
