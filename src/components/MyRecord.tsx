export function MyRecord() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h3 className="font-bold text-gray-800 text-sm mb-2">我的仓位</h3>
      <div className="flex flex-col items-center justify-center py-6">
        {/* 文档/写字台风格 SVG 插画 */}
        <svg
          viewBox="0 0 64 64"
          className="w-16 h-16 text-gray-300 mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* 桌面 */}
          <rect x="8" y="28" width="48" height="28" rx="3" />
          {/* 桌面线条 */}
          <line x1="8" y1="36" x2="56" y2="36" />
          {/* 显示器 */}
          <rect x="20" y="12" width="24" height="16" rx="2" />
          {/* 显示器支架 */}
          <line x1="32" y1="28" x2="32" y2="32" />
          <line x1="28" y1="32" x2="36" y2="32" />
          {/* 键盘 */}
          <rect x="18" y="40" width="28" height="8" rx="1" />
          <line x1="22" y1="44" x2="42" y2="44" />
          {/* 杯子 */}
          <rect x="50" y="38" width="5" height="7" rx="1" />
          <line x1="55" y1="40" x2="57" y2="40" />
          {/* 笔筒 */}
          <rect x="10" y="38" width="6" height="9" rx="1" />
          <line x1="12" y1="34" x2="12" y2="38" />
          <line x1="14" y1="35" x2="14" y2="38" />
        </svg>
        <span className="text-sm text-gray-400">暂无记录</span>
      </div>
    </div>
  );
}
