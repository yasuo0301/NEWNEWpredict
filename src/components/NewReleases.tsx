import { newReleases } from '../data/mockData';

export function NewReleases() {
  const dates = Object.keys(newReleases).slice(0, 3);

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold mb-4 text-gray-900">新市场上线</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {dates.map((date) => (
          <div key={date} className="bg-white rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <span className={`text-sm font-medium ${
                date === '06.14' ? 'text-blue-600' : 'text-gray-600'
              }`}>
                {date} {date === '06.14' && '(今天)'}
              </span>
              <button className="text-xs text-gray-400 hover:text-gray-600">
                共10个 &gt;
              </button>
            </div>
            <div className="space-y-3">
              {newReleases[date as keyof typeof newReleases].map((game) => (
                <div key={game.id} className="flex items-center space-x-3">
                  <div
                    className="w-8 h-8 rounded-lg flex-shrink-0"
                    style={{ backgroundColor: game.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {game.name}
                    </p>
                    <span className="text-xs text-gray-400">{game.category}</span>
                  </div>
                  <button className="text-xs text-blue-600 hover:text-blue-800">
                    参与
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
