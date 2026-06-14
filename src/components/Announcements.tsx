export function Announcements() {
  return (
    <div className="bg-white rounded-xl p-4 mb-4">
      <h3 className="font-medium text-gray-900 mb-4">公告</h3>
      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: '🎮', text: '新功能上线' },
          { icon: '🔔', text: '系统维护通知' },
          { icon: '🎁', text: '限时福利' },
          { icon: '📢', text: '版本更新' },
        ].map((item, index) => (
          <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
            <span className="text-xl">{item.icon}</span>
            <span className="text-sm text-gray-600">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
