import React from 'react';

interface SuggestionChipsProps {
  suggestions: string[];
  onChipClick: (suggestion: string) => void;
  isLoading: boolean;
}

const SuggestionChips: React.FC<SuggestionChipsProps> = ({ suggestions, onChipClick, isLoading }) => {
  if (!suggestions || suggestions.length === 0) {
    return null;
  }

  return (
    <div className="px-4 md:px-6 pb-3">
      <div className="max-w-4xl mx-auto flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onChipClick(suggestion)}
            disabled={isLoading}
            className="px-4 py-2 bg-slate-700/80 border border-slate-600 rounded-full text-sm font-medium text-blue-300 hover:bg-slate-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestionChips;
