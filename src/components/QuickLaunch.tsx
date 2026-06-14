import { categoryGrid } from '../data/mockData';

function CategoryIcon({ type, color }: { type: string; color: string }) {
  const renderShape = () => {
    switch (type) {
      case 'tank':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500/40" fill="currentColor">
            <rect x="4" y="10" width="16" height="6" rx="2" />
            <rect x="14" y="7" width="6" height="3" rx="1" />
            <circle cx="8" cy="17" r="2" />
            <circle cx="16" cy="17" r="2" />
          </svg>
        );
      case 'mmo':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500/40" fill="currentColor">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-3 3-5 8-5s8 2 8 5" />
            <circle cx="18" cy="6" r="2" />
          </svg>
        );
      case 'mahjong':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500/40" fill="currentColor">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        );
      case 'chess':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500/40" fill="currentColor">
            <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        );
      case 'card':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500/40" fill="currentColor">
            <rect x="3" y="5" width="7" height="10" rx="1" />
            <rect x="10" y="7" width="7" height="10" rx="1" transform="rotate(8 13.5 12)" />
          </svg>
        );
      case 'casual':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500/40" fill="currentColor">
            <circle cx="12" cy="12" r="8" />
            <circle cx="10" cy="10" r="1.5" />
            <circle cx="14" cy="10" r="1.5" />
            <path d="M9 15c1 1.5 4 1.5 5 0" stroke="currentColor" strokeWidth="1" fill="none" />
          </svg>
        );
      case 'rpg':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500/40" fill="currentColor">
            <path d="M12 2l3 7h7l-5.5 4 2 7-6.5-4-6.5 4 2-7L2 9h7l3-7z" />
          </svg>
        );
      case 'racing':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500/40" fill="currentColor">
            <path d="M4 13h16v4H4z" />
            <path d="M6 13l2-4h8l2 4" />
            <circle cx="7" cy="17" r="2" />
            <circle cx="17" cy="17" r="2" />
          </svg>
        );
      case 'puzzle':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500/40" fill="currentColor">
            <path d="M12 2v6h6v4h-6v6H8v-6H2v-4h6V2h4z" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500/40" fill="currentColor">
            <circle cx="12" cy="12" r="6" />
          </svg>
        );
    }
  };

  return (
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center"
      style={{ backgroundColor: color }}
    >
      {renderShape()}
    </div>
  );
}

export function QuickLaunch() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className="grid grid-cols-3 gap-y-5 gap-x-2">
        {categoryGrid.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center cursor-pointer group"
          >
            <div className="transition-transform group-hover:scale-110">
              <CategoryIcon type={item.iconType} color={item.color} />
            </div>
            <span className="text-xs text-gray-600 mt-2 text-center">{item.name}</span>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 text-sm text-blue-500 hover:text-blue-600 flex items-center justify-center py-1">
        全部分类 <span className="ml-0.5">&gt;</span>
      </button>
    </div>
  );
}
