import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CardData {
  id: string;
  type: 'expanded' | 'social' | 'compact';
  style?: 'light' | 'dark';
  color: string;
  tag?: string;
  title?: string;
  desc?: string;
  btnText?: string;
  btnStyle?: 'light' | 'dark';
  gameName?: string;
  friendCount?: number;
}

const cardsData: CardData[] = [
  {
    id: '1',
    type: 'expanded',
    style: 'light',
    color: '#87e8de',
    tag: '根据你关注的市场推荐',
    title: '特朗普2028大选',
    desc: '市场热度飙升，Yes份额涨至72%！',
    btnText: '立即参与',
    btnStyle: 'dark',
  },
  {
    id: '2',
    type: 'expanded',
    style: 'dark',
    color: '#40a9ff',
    tag: '高流动性',
    title: '比特币Q2价格',
    desc: '能否突破15万美元？市场分歧加大',
    btnText: '立即参与',
    btnStyle: 'light',
  },
  {
    id: '3',
    type: 'social',
    color: '#112233',
    friendCount: 42,
  },
  {
    id: '4',
    type: 'compact',
    color: '#531dab',
    gameName: '美联储3月决议',
  },
  {
    id: '5',
    type: 'compact',
    color: '#13c2c2',
    gameName: '英伟达财报',
  },
  {
    id: '6',
    type: 'compact',
    color: '#eb2f96',
    gameName: 'CPI数据预测',
  },
  {
    id: '7',
    type: 'expanded',
    style: 'light',
    color: '#ffc53d',
    tag: '热门推荐',
    title: '奥斯卡最佳影片',
    desc: '颁奖季临近，赔率剧烈波动中',
    btnText: '立即参与',
    btnStyle: 'dark',
  },
  {
    id: '8',
    type: 'social',
    color: '#112233',
    friendCount: 28,
  },
  {
    id: '9',
    type: 'compact',
    color: '#52c41a',
    gameName: '以太坊ETF',
  },
  {
    id: '10',
    type: 'compact',
    color: '#722ed1',
    gameName: '非农就业',
  },
  {
    id: '11',
    type: 'compact',
    color: '#fa541c',
    gameName: '中东局势',
  },
  {
    id: '12',
    type: 'compact',
    color: '#13c2c2',
    gameName: '科技反垄断',
  },
];

const PER_PAGE = 3;

export function HeroShowcase() {
  const [page, setPage] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>('1');
  const [isContainerHovered, setIsContainerHovered] = useState(false);

  const totalPages = Math.ceil(cardsData.length / PER_PAGE);
  const currentCards = cardsData.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  const handlePrev = () => {
    const newPage = (page - 1 + totalPages) % totalPages;
    const newCards = cardsData.slice(newPage * PER_PAGE, newPage * PER_PAGE + PER_PAGE);
    setPage(newPage);
    setHoveredId(newCards[0]?.id || null);
  };

  const handleNext = () => {
    const newPage = (page + 1) % totalPages;
    const newCards = cardsData.slice(newPage * PER_PAGE, newPage * PER_PAGE + PER_PAGE);
    setPage(newPage);
    setHoveredId(newCards[0]?.id || null);
  };

  // 所有卡片都可以展开：悬浮时展开到340px，其他收起到240px
  // 默认第一张卡片展开。340+240+240+32=852px，适应约888px的容器宽度
  const getCardWidth = (card: CardData) => {
    if (isContainerHovered) {
      return hoveredId === card.id ? 340 : 240;
    }
    // 默认：第一张卡片展开
    return card.id === currentCards[0]?.id ? 340 : 240;
  };

  return (
    <div
      className="mb-8 hero-wrapper"
      onMouseEnter={() => setIsContainerHovered(true)}
      onMouseLeave={() => {
        setIsContainerHovered(false);
        setHoveredId('1');
      }}
    >
      <div className="hero-track">
        {currentCards.map((card) => {
          const width = getCardWidth(card);
          const isActive = width === 340;

          if (card.type === 'expanded') {
            return (
              <div
                key={card.id}
                className={`hero-card expanded-card card-${card.style} ${isActive ? 'is-active' : ''}`}
                style={{ width: `${width}px` }}
                onMouseEnter={() => setHoveredId(card.id)}
              >
                <div className="cover-box">
                  <div className="cover-img" style={{ backgroundColor: card.color }}></div>
                </div>
                <div className="details-box">
                  {isActive && (
                    <div className="details-content">
                      <div className="details-top">
                        {card.tag && <span className="rec-tag">{card.tag}</span>}
                        <h3 className="game-title">{card.title}</h3>
                      </div>
                      {card.desc && <p className="game-desc">{card.desc}</p>}
                      {card.btnText && (
                        <button className={`action-btn btn-${card.btnStyle}`}>
                          {card.btnText}
                        </button>
                      )}
                    </div>
                  )}
                  {!isActive && (
                    <div className="collapsed-label">
                      <div className="preview-cover" style={{ backgroundColor: card.color }}></div>
                      <span className="preview-title">{card.title}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          }

          if (card.type === 'social') {
            return (
              <div
                key={card.id}
                className={`hero-card social-card ${isActive ? 'is-active' : ''}`}
                style={{ width: `${width}px` }}
                onMouseEnter={() => setHoveredId(card.id)}
              >
                {/* 左侧封面区 */}
                <div className="social-cover-box">
                  <div className="bubble-group">
                    <div className="avatar-bubble b1" style={{ backgroundColor: '#ff9c6e' }}></div>
                    <div className="avatar-bubble b2" style={{ backgroundColor: '#ffc069' }}></div>
                    <div className="avatar-bubble b3" style={{ backgroundColor: '#95de64' }}></div>
                    <div className="avatar-bubble b4" style={{ backgroundColor: '#b37feb' }}></div>
                    <div className="avatar-bubble b5" style={{ backgroundColor: '#ff85c0' }}></div>
                  </div>
                  <div className="social-footer">
                    <span className="social-text">{card.friendCount} 位朋友持仓中</span>
                  </div>
                </div>
                {/* 右侧详情区（仅展开时显示） */}
                {isActive && (
                  <div className="social-details-box">
                    <div className="social-details-content">
                      <h3 className="social-title">持仓动态</h3>
                      <p className="social-desc">{card.friendCount} 位朋友正在持有该市场仓位，快来看看！</p>
                      <button className="action-btn btn-light">查看更多</button>
                    </div>
                  </div>
                )}
              </div>
            );
          }

          return (
            <div
              key={card.id}
              className={`hero-card compact-card ${isActive ? 'is-active' : ''}`}
              style={{ width: `${width}px` }}
              onMouseEnter={() => setHoveredId(card.id)}
            >
              {/* 左侧封面区 */}
              <div className="compact-cover-box">
                <div className="cover-img" style={{ backgroundColor: card.color }}></div>
                <div className="card-overlay">
                  <span className="game-name">{card.gameName}</span>
                </div>
              </div>
              {/* 右侧详情区（仅展开时显示） */}
              {isActive && (
                <div className="compact-details-box">
                  <div className="compact-details-content">
                    <h3 className="compact-title">{card.gameName}</h3>
                    <p className="compact-desc">高流动性预测市场，点击参与交易</p>
                    <button className="action-btn btn-dark">立即参与</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="hero-controls">
        <button
          className="nav-btn"
          onClick={handlePrev}
          aria-label="上一组"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="page-indicator">
          {page + 1} / {totalPages}
        </span>
        <button
          className="nav-btn"
          onClick={handleNext}
          aria-label="下一组"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <style>{`
        .hero-wrapper {
          width: 100%;
          max-width: 100%;
          overflow: hidden;
          min-width: 0;
        }
        .hero-track {
          display: flex;
          gap: 16px;
          align-items: stretch;
          height: 320px;
          width: 100%;
          max-width: 100%;
          min-width: 0;
          padding: 0;
          box-sizing: border-box;
        }
        .hero-card {
          flex-shrink: 0;
          border-radius: 16px;
          overflow: hidden;
          position: relative;
          cursor: pointer;
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1),
                      transform 0.3s ease,
                      box-shadow 0.3s ease;
          height: 100%;
        }
        .hero-card:hover {
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
        }

        /* 双栏复合宽卡：横向展开 400×320，收起 240×320 */
        .expanded-card {
          display: flex;
        }
        .cover-box {
          width: 100%;
          height: 100%;
          flex-shrink: 0;
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .expanded-card.is-active .cover-box {
          width: 170px;
        }
        .cover-img {
          width: 100%;
          height: 100%;
        }
        .details-box {
          flex: 1;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px;
          box-sizing: border-box;
          overflow: hidden;
          min-width: 0;
        }
        .card-light .details-box {
          background-color: #f5f7fa;
        }
        .card-dark .details-box {
          background-color: #0c2340;
        }
        .details-content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .details-top {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .rec-tag {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 500;
          align-self: flex-start;
        }
        .card-light .rec-tag {
          background-color: #e6f7ff;
          color: #1890ff;
        }
        .card-dark .rec-tag {
          background-color: rgba(64, 169, 255, 0.3);
          color: #40a9ff;
        }
        .game-title {
          font-size: 18px;
          font-weight: bold;
          margin: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .card-light .game-title {
          color: #333333;
        }
        .card-dark .game-title {
          color: #ffffff;
        }
        .game-desc {
          font-size: 14px;
          opacity: 0.8;
          margin: 0;
          line-height: 1.5;
        }
        .card-light .game-desc {
          color: #333333;
        }
        .card-dark .game-desc {
          color: #ffffff;
        }
        .action-btn {
          padding: 8px 24px;
          border-radius: 20px;
          border: none;
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          transition: opacity 0.2s ease;
          align-self: center;
        }
        .action-btn:hover {
          opacity: 0.85;
        }
        .btn-dark {
          background-color: #333333;
          color: #ffffff;
        }
        .btn-light {
          background-color: #ffffff;
          color: #333333;
        }
        .collapsed-label {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          padding: 16px;
          text-align: center;
          animation: fadeIn 0.3s ease;
          gap: 8px;
        }
        .collapsed-label .preview-cover {
          width: 80px;
          height: 80px;
          border-radius: 8px;
        }
        .collapsed-label .preview-title {
          font-size: 13px;
          font-weight: 500;
          writing-mode: horizontal-tb;
        }
        .card-light .collapsed-label .preview-title {
          color: #333333;
        }
        .card-dark .collapsed-label .preview-title {
          color: #ffffff;
        }

        /* 社交卡片：240×320，展开时 340×320 */
        .social-card {
          background: linear-gradient(to bottom, #112233, #050b11);
          position: relative;
          display: flex;
        }
        .social-cover-box {
          width: 100%;
          height: 100%;
          flex-shrink: 0;
          position: relative;
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .social-card.is-active .social-cover-box {
          width: 170px;
        }
        .social-details-box {
          flex: 1;
          height: 100%;
          background-color: #0c2340;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 20px;
          box-sizing: border-box;
          animation: fadeIn 0.3s ease;
        }
        .social-details-content {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .social-title {
          color: #ffffff;
          font-size: 16px;
          font-weight: bold;
          margin: 0;
        }
        .social-desc {
          color: rgba(255, 255, 255, 0.8);
          font-size: 13px;
          margin: 0;
          line-height: 1.5;
        }
        .bubble-group {
          position: absolute;
          inset: 0;
        }
        .avatar-bubble {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.5);
          position: absolute;
          animation: bobbing 2.5s ease-in-out infinite;
        }
        .avatar-bubble.b1 {
          top: 30%;
          left: 25%;
          animation-delay: 0s;
          animation-duration: 2.1s;
        }
        .avatar-bubble.b2 {
          top: 45%;
          right: 28%;
          animation-delay: 0.3s;
          animation-duration: 2.4s;
        }
        .avatar-bubble.b3 {
          top: 25%;
          right: 35%;
          animation-delay: 0.6s;
          animation-duration: 1.9s;
        }
        .avatar-bubble.b4 {
          bottom: 35%;
          left: 30%;
          animation-delay: 0.9s;
          animation-duration: 2.3s;
        }
        .avatar-bubble.b5 {
          bottom: 28%;
          right: 25%;
          animation-delay: 1.2s;
          animation-duration: 2.0s;
        }
        .avatar-bubble.b6 {
          top: 18%;
          left: 55%;
          animation-delay: 1.5s;
          animation-duration: 2.6s;
        }
        .avatar-bubble.b7 {
          bottom: 20%;
          left: 10%;
          animation-delay: 0.4s;
          animation-duration: 2.2s;
        }
        .avatar-bubble.b8 {
          top: 55%;
          left: 40%;
          animation-delay: 0.7s;
          animation-duration: 2.3s;
        }
        .avatar-bubble.b9 {
          bottom: 40%;
          right: 10%;
          animation-delay: 1.0s;
          animation-duration: 2.1s;
        }
        @keyframes bobbing {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .social-footer {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
        }
        .social-text {
          color: #ffffff;
          font-size: 13px;
        }
        .refresh-btn {
          color: rgba(255, 255, 255, 0.6);
          font-size: 12px;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .refresh-btn:hover {
          color: rgba(255, 255, 255, 0.9);
        }

        /* 常规聚合窄卡：240×320，展开时 340×320 */
        .compact-card {
          position: relative;
          display: flex;
        }
        .compact-cover-box {
          width: 100%;
          height: 100%;
          flex-shrink: 0;
          position: relative;
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .compact-card.is-active .compact-cover-box {
          width: 170px;
        }
        .compact-details-box {
          flex: 1;
          height: 100%;
          background-color: #f5f7fa;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 20px;
          box-sizing: border-box;
          animation: fadeIn 0.3s ease;
        }
        .compact-details-content {
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: center;
          text-align: center;
        }
        .compact-title {
          color: #333333;
          font-size: 16px;
          font-weight: bold;
          margin: 0;
        }
        .compact-desc {
          color: #666666;
          font-size: 13px;
          margin: 0;
          line-height: 1.5;
        }
        .compact-card .cover-img {
          width: 100%;
          height: 100%;
        }
        .card-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 16px;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
          display: flex;
          justify-content: center;
        }
        .game-name {
          color: #ffffff;
          font-size: 14px;
          font-weight: 500;
        }

        .hero-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 16px;
        }
        .nav-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid #e5e7eb;
          background-color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #4b5563;
          transition: all 0.2s ease;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
        .nav-btn:hover {
          background-color: #f3f4f6;
          color: #1890ff;
          border-color: #1890ff;
          transform: scale(1.05);
        }
        .nav-btn:active {
          transform: scale(0.95);
        }
        .page-indicator {
          font-size: 13px;
          color: #6b7280;
          font-weight: 500;
          min-width: 36px;
          text-align: center;
          user-select: none;
        }

        @media (max-width: 1024px) {
          .expanded-card.is-active {
            width: 300px !important;
          }
          .expanded-card.is-active .cover-box {
            width: 150px;
          }
          .expanded-card:not(.is-active) {
            width: 180px !important;
          }
          .social-card.is-active {
            width: 300px !important;
          }
          .social-card.is-active .social-cover-box {
            width: 150px;
          }
          .compact-card.is-active {
            width: 300px !important;
          }
          .compact-card.is-active .compact-cover-box {
            width: 150px;
          }
          .compact-card:not(.is-active),
          .social-card:not(.is-active) {
            width: 180px !important;
          }
          .game-title {
            font-size: 16px;
          }
          .game-desc {
            font-size: 12px;
          }
        }
        @media (max-width: 768px) {
          .hero-track {
            height: 280px;
          }
          .expanded-card.is-active {
            width: 240px !important;
            flex-direction: column;
          }
          .expanded-card.is-active .cover-box {
            width: 100%;
            height: 60%;
          }
          .expanded-card .cover-box {
            height: 100%;
          }
          .social-card.is-active {
            width: 240px !important;
            flex-direction: column;
          }
          .social-card.is-active .social-cover-box {
            width: 100%;
            height: 60%;
          }
          .social-card .social-cover-box {
            height: 100%;
          }
          .compact-card.is-active {
            width: 240px !important;
            flex-direction: column;
          }
          .compact-card.is-active .compact-cover-box {
            width: 100%;
            height: 60%;
          }
          .compact-card .compact-cover-box {
            height: 100%;
          }
          .compact-card:not(.is-active),
          .social-card:not(.is-active) {
            width: 140px !important;
          }
          .game-desc {
            display: none;
          }
          .action-btn {
            padding: 6px 16px;
            font-size: 12px;
          }
          .avatar-bubble {
            width: 35px;
            height: 35px;
          }
        }
      `}</style>
    </div>
  );
}
