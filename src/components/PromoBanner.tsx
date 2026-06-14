export function PromoBanner() {
  return (
    <div className="bg-[#FFF9E6] rounded-2xl p-5 shadow-sm relative overflow-hidden">
      {/* 优惠券装饰 - 左侧内凹 */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-6 bg-[#F7F8FA] rounded-r-full" />
      {/* 优惠券装饰 - 右侧内凹 */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-6 bg-[#F7F8FA] rounded-l-full" />
      {/* 虚线分隔 */}
      <div className="absolute left-1/2 top-3 bottom-3 border-l border-dashed border-amber-200" />

      <div className="flex items-center">
        {/* 左侧 */}
        <div className="flex-1 pr-4">
          <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] rounded mb-2">
            周一限定
          </span>
          <div className="text-xl font-bold text-gray-800 leading-tight">
            9.9折
          </div>
          <div className="text-xs text-gray-500">折扣券</div>
        </div>

        {/* 右侧 */}
        <div className="flex-1 pl-4 flex flex-col items-end">
          <div className="text-[10px] text-gray-500 space-y-0.5 text-right">
            <p>电脑支付享折扣</p>
            <p>不限金额和次数</p>
            <p>2026-06-15可用</p>
          </div>
          <button className="mt-2 px-4 py-1.5 bg-amber-400 hover:bg-amber-500 text-gray-800 text-xs font-medium rounded-lg transition-colors">
            未开启
          </button>
        </div>
      </div>
    </div>
  );
}
