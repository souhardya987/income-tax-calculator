import React from 'react';

const AppLayout = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col items-center py-10 px-4 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900 rounded-full blur-[120px] opacity-30"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-900 rounded-full blur-[120px] opacity-20"></div>
      
      {/* Content Container */}
      <div className="relative z-10 w-full max-w-5xl">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Tax Calculator
          </h1>
          <p className="text-slate-400 mt-2">Simplify your taxes for FY 2024-25</p>
        </header>
        
        <main>
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
