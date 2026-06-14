import { newsFeed } from '../data/mockData';

export function NewsFeed() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h3 className="font-bold text-gray-800 text-sm mb-4">朋友新鲜事</h3>
      <div className="space-y-0">
        {newsFeed.map((item, index) => (
          <div
            key={item.id}
            className={`flex items-start space-x-3 py-3 ${
              index < newsFeed.length - 1 ? 'border-b border-gray-50' : ''
            }`}
          >
            {/* 头像 */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="8" r="3" />
                <path d="M4 20c0-3.5 3.5-5.5 8-5.5s8 2 8 5.5" />
              </svg>
            </div>
            {/* 内容 */}
            <div className="flex-1 min-w-0 pt-0.5">
              <p className="text-xs text-gray-400 mb-0.5">{item.username}</p>
              <p className="text-sm text-gray-700 leading-snug">
                {item.gameName && (
                  <span className="font-medium text-gray-800">在 {item.gameName} </span>
                )}
                <span>{item.highlight}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-3 text-sm text-blue-500 hover:text-blue-600 flex items-center justify-center py-1">
        全部动态 <span className="ml-0.5">&gt;</span>
      </button>
    </div>
  );
}
