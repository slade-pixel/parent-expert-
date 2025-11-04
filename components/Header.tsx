
import React from 'react';
import { IdreamSoccerLogo } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-blue-900/50 p-4 shadow-lg flex items-center space-x-4">
        <IdreamSoccerLogo className="h-10 w-10" />
        <div>
            <h1 className="text-xl font-bold tracking-tight text-white">iDreamSoccer</h1>
            <h2 className="text-sm font-medium text-blue-300">Parent Expert</h2>
        </div>
    </header>
  );
};

export default Header;
