import { useState } from 'react';
import { KITS, Kit } from './kits';
import BottomNav, { Tab } from './components/BottomNav';
import HomeScreen from './components/HomeScreen';
import WorkshopScreen from './components/WorkshopScreen';
import DeployScreen from './components/DeployScreen';
import RunKit from './components/RunKit';
import Onboarding from './components/Onboarding';
import ProfilePage from './components/ProfilePage';
import { hasProfile } from './profile';

type Screen =
  | { view: 'tabs'; tab: Tab }
  | { view: 'onboarding' }
  | { view: 'run'; kit: Kit }
  | { view: 'profile' };

export default function App() {
  const [screen, setScreen] = useState<Screen>(
    hasProfile() ? { view: 'tabs', tab: 'home' } : { view: 'onboarding' }
  );

  function goHome() { setScreen({ view: 'tabs', tab: 'home' }); }
  function goTab(tab: Tab) { setScreen({ view: 'tabs', tab }); }
  function openKit(kit: Kit) { setScreen({ view: 'run', kit }); }
  function editProfile() { setScreen({ view: 'profile' }); }

  if (screen.view === 'onboarding') {
    return <Onboarding onDone={goHome} />;
  }

  if (screen.view === 'profile') {
    return <ProfilePage onBack={() => setScreen({ view: 'tabs', tab: 'home' })} />;
  }

  if (screen.view === 'run') {
    return (
      <RunKit
        kit={screen.kit}
        onBack={() => setScreen({ view: 'tabs', tab: 'workshop' })}
        onEditProfile={editProfile}
      />
    );
  }

  const tab = screen.tab;

  return (
    <div className="flex flex-col h-screen bg-[#F6F5F2] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        {tab === 'home' && (
          <HomeScreen
            kits={KITS}
            onOpenKit={openKit}
            onEditProfile={editProfile}
            onGoTab={goTab}
          />
        )}
        {tab === 'workshop' && (
          <WorkshopScreen kits={KITS} onOpenKit={openKit} />
        )}
        {tab === 'deploy' && (
          <DeployScreen onOpenKit={openKit} />
        )}
        {tab === 'profile' && (
          <ProfilePage onBack={() => goTab('home')} />
        )}
      </div>
      <BottomNav active={tab} onChange={goTab} />
    </div>
  );
}
