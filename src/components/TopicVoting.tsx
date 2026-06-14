import { useState } from 'react';
import { votingOptions } from '../data/mockData';

export function TopicVoting() {
  const [options, setOptions] = useState(votingOptions);
  const [voted, setVoted] = useState(false);

  const handleVote = (optionId: string) => {
    if (voted) return;
    
    setOptions((prev) =>
      prev.map((opt) =>
        opt.id === optionId
          ? { ...opt, percentage: opt.percentage + 1 }
          : { ...opt, percentage: Math.max(0, opt.percentage - 1) }
      )
    );
    setVoted(true);
  };

  return (
    <div className="bg-white rounded-xl p-4 mb-4">
      <h3 className="font-medium text-gray-900 mb-2">热门预测</h3>
      <p className="text-sm text-gray-600 mb-4">选出你认为最可能发生的预测事件</p>
      
      <div className="space-y-3">
        {options.map((option) => (
          <div key={option.id}>
            <button
              onClick={() => handleVote(option.id)}
              className={`w-full p-3 rounded-lg text-left transition-all ${
                voted ? 'cursor-default' : 'cursor-pointer hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">{option.label}</span>
                <span className="text-sm font-bold" style={{ color: option.color }}>
                  {option.percentage}%
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${option.percentage}%`,
                    backgroundColor: option.color,
                    boxShadow: voted ? `0 0 8px ${option.color}` : 'none',
                  }}
                />
              </div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
