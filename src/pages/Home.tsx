import { Header } from '../components/Header';
import { HeroShowcase } from '../components/HeroShowcase';
import { NewReleases } from '../components/NewReleases';
import { ActiveCommunity } from '../components/ActiveCommunity';
import { Leaderboards } from '../components/Leaderboards';
import { RecommendationRows } from '../components/RecommendationRows';
import { Sidebar } from '../components/Sidebar';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20" style={{ overflow: 'hidden' }}>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1" style={{ minWidth: 0, overflow: 'hidden' }}>
            <HeroShowcase />
            <NewReleases />
            <ActiveCommunity />
            <Leaderboards />
            <RecommendationRows />
          </div>
          
          <div className="w-full lg:w-80 flex-shrink-0">
            <Sidebar />
          </div>
        </div>
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-500">
            <p>预测市场 &copy; 2024 - 版权所有</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
