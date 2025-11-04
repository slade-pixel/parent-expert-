
import React from 'react';
import { AIMentorIcon } from './icons';

const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex items-start gap-3">
       <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center shadow-md">
            <AIMentorIcon className="w-5 h-5 text-white" />
        </div>
      <div className="max-w-md px-5 py-3 bg-slate-700 rounded-2xl rounded-bl-md shadow-lg flex items-center space-x-2">
        <span className="w-2 h-2 bg-blue-300 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></span>
        <span className="w-2 h-2 bg-blue-300 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
        <span className="w-2 h-2 bg-blue-300 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
      </div>
    </div>
  );
};

export default LoadingIndicator;
