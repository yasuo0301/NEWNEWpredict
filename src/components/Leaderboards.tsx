import { leaderboardsData } from '../data/mockData';

export function Leaderboards() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className="space-y-4">
        {leaderboardsData.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            {/* 左侧标题 */}
            <div>
              <h4 className="font-medium text-gray-800 text-sm">{item.title}</h4>
              <p className="text-xs text-gray-400 mt-0.5">{item.subtitle}</p>
            </div>

            {/* 右侧重叠头像组 */}
            <div className="flex items-center">
              {item.gameIcons.map((icon, index) => (
                <div
                  key={index}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold text-gray-500/50 border-2 border-white"
                  style={{
                    backgroundColor: icon.color,
                    marginLeft: index > 0 ? '-10px' : '0',
                    zIndex: item.gameIcons.length - index,
                    position: 'relative',
                  }}
                >
                  {icon.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 text-sm text-blue-500 hover:text-blue-600 flex items-center justify-center py-1">
        全部榜单 <span className="ml-0.5">&gt;</span>
      </button>
    </div>
  );
}
