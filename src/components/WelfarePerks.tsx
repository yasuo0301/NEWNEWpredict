import { welfareGames } from '../data/mockData';

export function WelfarePerks() {
  const welfare = welfareGames[0];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      {/* 顶部标题 */}
      <button className="flex items-center justify-between w-full mb-4">
        <h3 className="font-bold text-gray-800 text-sm">福利 · {welfare?.giftCount || 0}个市场可领</h3>
        <span className="text-sm text-blue-500">&gt;</span>
      </button>

      {/* 内层嵌套区域 */}
      <div className="bg-[#F5F7FA] rounded-xl p-4">
        <p className="text-xs text-gray-500 mb-3">
          {welfare?.gameName}·{welfare?.giftCount}个礼包可领取
        </p>

        {/* 礼包列表 */}
        <div className="space-y-3">
          {welfare?.gifts.map((gift) => (
            <div key={gift.id} className="flex items-center space-x-3">
              {/* 菱形图标 */}
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: gift.iconColor }}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-600/40" fill="currentColor">
                  <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
                </svg>
              </div>

              {/* 内容 */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{gift.title}</p>
                <p className="text-xs text-gray-400 truncate">{gift.subtitle}</p>
              </div>

              {/* 领取按钮 */}
              <button className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded-full transition-colors flex-shrink-0">
                领取
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 底部链接 */}
      <button className="w-full mt-3 text-sm text-blue-500 hover:text-blue-600 flex items-center justify-center py-1">
        全部礼包 <span className="ml-0.5">&gt;</span>
      </button>
    </div>
  );
}
