import { recommendations, flatThemes, footerStreams, morandiColors } from '../data/mockData';
import { useLazyLoad } from '../hooks/useLazyLoad';

function GameCard({ color, name, dark }: { color: string; name: string; dark?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl h-48 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        dark ? 'opacity-80' : ''
      }`}
      style={{ backgroundColor: color }}
    >
      <div className="absolute inset-0 flex items-end p-3">
        <span className="text-white text-sm font-medium">{name}</span>
      </div>
    </div>
  );
}

function FlatColorBlock({ color, title, highlight, large }: { color: string; title: string; highlight?: boolean; large?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        highlight ? 'ring-2 ring-yellow-400' : ''
      } ${large ? 'col-span-2' : ''}`}
      style={{ backgroundColor: color }}
    >
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <span className="text-white text-center font-medium">{title}</span>
      </div>
    </div>
  );
}

export function RecommendationRows() {
  const { ref, isVisible } = useLazyLoad(0.1);

  return (
    <div ref={ref} className="space-y-8 mb-8">
      {isVisible || true ? (<>
          {Object.entries(recommendations).map(([title, config], index) => (
            <div key={title} className="mb-6">
              <h2 className="text-xl font-bold mb-4 text-gray-900">{title}</h2>
              <div className={`grid gap-4 ${config.count === 5 ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5' : 'grid-cols-2 md:grid-cols-4'}`}>
                {[...Array(config.count)].map((_, i) => (
                  <GameCard
                    key={i}
                    color={morandiColors[(index * config.count + i) % morandiColors.length]}
                    name={`市场${i + 1}`}
                    dark={config.dark || false}
                  />
                ))}
              </div>
            </div>
          ))}

          {flatThemes.map((theme, index) => (
            <div key={theme.title} className="mb-6">
              <h2 className="text-xl font-bold mb-4 text-gray-900">{theme.title}</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {theme.items.map((item, i) => (
                  <FlatColorBlock
                    key={i}
                    color={morandiColors[(index * 3 + i) % morandiColors.length]}
                    title={item}
                    highlight={theme.highlight}
                    large={theme.large}
                  />
                ))}
              </div>
            </div>
          ))}

          {footerStreams.map((stream, index) => (
            <div key={stream.title} className="mb-6">
              <h2 className="text-xl font-bold mb-4 text-gray-900">{stream.title}</h2>
              {stream.type === 'card' && (
                <div className={`grid gap-4 ${stream.count === 5 ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5' : 'grid-cols-2 md:grid-cols-4'}`}>
                  {[...Array(stream.count)].map((_, i) => (
                    <GameCard
                      key={i}
                      color={morandiColors[(index * stream.count + i) % morandiColors.length]}
                      name={stream.special ? ['美联储决议', '比特币ETF', '大选民调', 'CPI数据', '科技财报'][i] || `市场${i + 1}` : `市场${i + 1}`}
                    />
                  ))}
                </div>
              )}
              {stream.type === 'special' && (
                <div className="relative overflow-hidden rounded-xl h-32 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" style={{ backgroundColor: stream.color }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-xl font-bold">{stream.title}</span>
                  </div>
                </div>
              )}
              {stream.type === 'flat' && stream.items && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {stream.items.map((item, i) => (
                    <FlatColorBlock
                      key={i}
                      color={morandiColors[(index * 3 + i) % morandiColors.length]}
                      title={item}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </>) : null}
    </div>
  );
}
