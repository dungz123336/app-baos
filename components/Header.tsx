
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 py-4 px-6 sticky top-0 z-50 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="bg-red-600 text-white p-2 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">EstatePress</h1>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">News Banner Builder</p>
        </div>
      </div>
      <div className="text-sm font-medium text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
        v1.0.0
      </div>
    </header>
  );
};

export default Header;
