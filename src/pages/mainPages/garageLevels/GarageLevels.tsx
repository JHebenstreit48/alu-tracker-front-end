import { useState } from 'react';

import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';
import GLSidebar from '@/components/GarageLevels/Sidebar/GLSidebar';
import LevelList from '@/components/GarageLevels/Levels/LevelList';
import { useGarageLevels } from '@/hooks/GarageLevels/useGarageLevels';

import '@/scss/garageLevels/index.scss';

export default function GarageLevels() {
  const { levels, loading, error } = useGarageLevels();
  const [isTrackerMode, setIsTrackerMode] = useState(
    () => localStorage.getItem('garageLevelTrackerMode') === 'true'
  );

  const handleToggle = (value: boolean) => {
    setIsTrackerMode(value);
    localStorage.setItem('garageLevelTrackerMode', String(value));
  };

  const ready = !loading && !error;

  return (
    <div className="garageLevelsPage">
      <PageTab title="Garage Levels">
        <Header className="garageLevelsHeader" />

        <main className="glLayout">
          <GLSidebar
            levels={levels}
            ready={ready}
            isTrackerMode={isTrackerMode}
            onToggle={handleToggle}
          />

          <div className="glMain">
            {error && <p className="error">{error}</p>}
            {ready && <LevelList levels={levels} />}
          </div>
        </main>
      </PageTab>
    </div>
  );
}