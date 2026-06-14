import { userProfile, recentGames } from '../data/mockData';

export function UserProfileCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      {/* 上半部分：头像 + 昵称 */}
      <div className="flex items-center space-x-3 mb-5">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-gray-600 text-lg font-bold overflow-hidden relative">
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-gray-800 text-base">{userProfile.name}</h3>
        </div>
      </div>

      {/* 统计网格 */}
      <div className="grid grid-cols-3 divide-x divide-gray-100">
        {userProfile.stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center justify-center py-1">
            <span className="text-base font-bold text-gray-800">{stat.value}</span>
            <span className="text-xs text-gray-400 mt-0.5">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* 最近参与 */}
      <div className="mt-5 pt-4 border-t border-gray-50">
        <div className="flex items-center justify-between mb-3">
          <span className="font-bold text-gray-800 text-sm">最近参与</span>
          <button className="text-xs text-blue-500 hover:text-blue-600 flex items-center">
            查看全部 <span className="ml-0.5">&gt;</span>
          </button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {recentGames.map((game) => (
            <div key={game.id} className="flex flex-col items-center cursor-pointer group">
              <div
                className="w-11 h-11 rounded-xl mb-1.5 flex-shrink-0 flex items-center justify-center transition-transform group-hover:scale-105"
                style={{ backgroundColor: game.color }}
              >
                <span className="text-xs font-bold text-gray-600/50">{game.name.charAt(0)}</span>
              </div>
              <span className="text-[10px] text-gray-500 truncate max-w-full text-center leading-tight">{game.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
