import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import Card from '../ui/Card';

const COLORS = ['#10b981', '#f59e0b', '#6366f1', '#ec4899'];

const Visualizer = ({ income, tax, other }) => {
  const data = [
    { name: 'Take Home', value: income - tax },
    { name: 'Tax', value: tax },
  ];

  if (other > 0) {
      // Add other logic if needed, simplify for now
  }

  return (
    <Card className="flex flex-col items-center justify-center min-h-[300px]">
      <h3 className="text-lg font-semibold text-slate-300 mb-2 w-full text-left">Distribution</h3>
      <div className="w-full h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                itemStyle={{ color: '#e2e8f0' }}
                formatter={(value) => `₹${value.toLocaleString()}`}
            />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default Visualizer;
