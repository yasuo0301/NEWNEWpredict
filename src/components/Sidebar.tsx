import { useStickySidebar } from '../hooks/useStickySidebar';
import { UserProfileCard } from './UserProfileCard';
import { NewsFeed } from './NewsFeed';
import { WelfarePerks } from './WelfarePerks';
import { PromoBanner } from './PromoBanner';
import { QuickLaunch } from './QuickLaunch';
import { Leaderboards } from './Leaderboards';
import { MyRecord } from './MyRecord';

export function Sidebar() {
  const { sidebarRef, isSticky } = useStickySidebar(800);

  return (
    <aside
      ref={sidebarRef}
      className={`space-y-4 ${
        isSticky ? 'sticky top-20 self-start' : ''
      }`}
    >
      <UserProfileCard />
      <NewsFeed />
      <WelfarePerks />
      <PromoBanner />
      <Leaderboards />
      <QuickLaunch />
      <MyRecord />
    </aside>
  );
}
