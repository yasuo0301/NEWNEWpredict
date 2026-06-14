import { Clock } from 'lucide-react';
import { useState } from 'react';
import { communityCards } from '../data/mockData';

const avatarColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];

function MiniAvatar({ index }: { index: number }) {
  return (
    <div
      className="w-4 h-4 rounded-full border border-white/60 flex items-center justify-center text-[7px] text-white font-bold"
      style={{ backgroundColor: avatarColors[index % avatarColors.length] }}
    >
      {String.fromCharCode(65 + index)}
    </div>
  );
}

function AvatarStack({ count }: { count: number }) {
  return (
    <div className="flex items-center">
      {Array.from({ length: Math.min(count, 4) }).map((_, i) => (
        <div
          key={i}
          className="w-5 h-5 rounded-full border border-white flex items-center justify-center text-[8px] text-white font-bold"
          style={{
            backgroundColor: avatarColors[i % avatarColors.length],
            marginLeft: i > 0 ? '-6px' : '0',
            zIndex: 4 - i,
          }}
        >
          {String.fromCharCode(65 + i)}
        </div>
      ))}
    </div>
  );
}

function UnifiedCard({
  coverCard,
  socialCard,
  isHovered,
}: {
  coverCard: typeof communityCards[0];
  socialCard: typeof communityCards[0];
  isHovered: boolean;
}) {
  return (
    <div className="unified-card">
      {/* 左侧：市场封面 */}
      <div
        className="unified-left"
        style={{
          background: `linear-gradient(180deg, ${coverCard.themeColor}e6 0%, ${coverCard.themeColor} 50%, ${coverCard.themeColor}cc 100%)`,
        }}
      >
        {/* 顶部好友状态 */}
        {coverCard.statusText && (
          <div className="absolute top-3 left-3 right-3 z-10 flex items-center gap-1.5">
            <div className="flex -space-x-1">
              <MiniAvatar index={0} />
              <MiniAvatar index={1} />
            </div>
            <span className="text-[10px] text-white/80">{coverCard.statusText}</span>
          </div>
        )}

        {/* 中部大字首字母 */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white/20 text-6xl font-bold select-none">{coverCard.title?.charAt(0)}</span>
        </div>

        {/* 底部信息栏 */}
        <div className="card-cover-footer">
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-bold text-sm truncate">{coverCard.title}</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              {coverCard.tags?.map((tag, i) => (
                <span key={i} className="text-[10px] text-white/60">{tag}</span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1 text-white/40">
            <Clock className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* 右侧：社交内容 */}
      <div className={`unified-right ${isHovered ? 'is-visible' : ''}`}>
        <div className="social-inner">
          {/* 头部 */}
          <div className="flex items-center justify-between mb-3">
            <AvatarStack count={socialCard.friendCount || 0} />
            <span className="text-[10px] text-gray-400">{socialCard.friendCount}个朋友持仓中</span>
          </div>

          {/* 发言人 */}
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ backgroundColor: avatarColors[parseInt(socialCard.id) % avatarColors.length] }}
            >
              {socialCard.author?.charAt(0) || '?'}
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-semibold text-gray-800 truncate block">
                {socialCard.author}
              </span>
              <span className="text-[9px] text-amber-600 bg-amber-50 px-1 rounded">
                已玩{socialCard.playTime}
              </span>
            </div>
          </div>

          {/* 引言 */}
          <div className="flex-1 min-h-0">
            <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
              {socialCard.quote}
              {socialCard.tag && <span className="text-amber-600 font-medium">{socialCard.tag}</span>}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ActiveCommunity() {
  const [hoveredGroup, setHoveredGroup] = useState<number | null>(null);

  const coverCards = communityCards.filter(c => c.type === 'cover');
  const socialCards = communityCards.filter(c => c.type === 'social');

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold mb-4 text-gray-900">活跃市场</h2>

      <div className="community-row">
        {coverCards.map((card, index) => {
          const isHovered = hoveredGroup === index;
          const socialCard = socialCards[index];
          return (
            <div
              key={card.id}
              className={`community-slot ${isHovered ? 'is-hovered' : ''}`}
              onMouseEnter={() => setHoveredGroup(index)}
              onMouseLeave={() => setHoveredGroup(null)}
            >
              {socialCard && (
                <UnifiedCard coverCard={card} socialCard={socialCard} isHovered={isHovered} />
              )}
            </div>
          );
        })}
      </div>

      <style>{`
        .community-row {
          display: flex;
          gap: 12px;
          width: 100%;
          min-width: 0;
          padding: 16px 4px;
        }
        .community-slot {
          flex: 1 1 0;
          min-width: 0;
          position: relative;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          height: 220px;
        }
        .community-slot::before {
          content: '';
          position: absolute;
          inset: -8px;
          background: rgba(243, 244, 246, 0);
          border-radius: 32px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: -1;
        }
        .community-slot.is-hovered {
          z-index: 100;
          flex: 1.8 1 0;
        }
        .community-slot.is-hovered::before {
          background: rgba(243, 244, 246, 0.6);
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
        }
        .unified-card {
          display: flex;
          height: 220px;
          border-radius: 24px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }
        .community-slot.is-hovered .unified-card {
          box-shadow: 0 20px 48px rgba(0, 0, 0, 0.25);
          transform: scale(1.05);
        }
        .unified-left {
          flex: 1 1 0;
          min-width: 0;
          position: relative;
          overflow: hidden;
          transition: flex 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .community-slot.is-hovered .unified-left {
          flex: 0 0 55%;
        }
        .unified-right {
          flex: 0 0 0;
          min-width: 0;
          background: #ffffff;
          overflow: hidden;
          opacity: 0;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .unified-right.is-visible {
          flex: 0 0 45%;
          opacity: 1;
        }
        .social-inner {
          padding: 16px;
          height: 100%;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
        }
        .card-cover-footer {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 14px;
          padding-top: 32px;
          background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 55%, transparent 100%);
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 6px;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
