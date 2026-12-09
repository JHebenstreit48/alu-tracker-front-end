import TrackerToggle from '@/components/Tracking/shared/TrackerToggle';
import TrackerCard from '@/components/GarageLevels/Tracker/TrackerCard';
import LevelPicker from '@/components/GarageLevels/Sidebar/LevelPicker';
import type { GarageLevelsInterface } from '@/types/GarageLevels';

type Props = {
  levels: GarageLevelsInterface[];
  ready: boolean;
  isTrackerMode: boolean;
  onToggle: (value: boolean) => void;
};

export default function GLSidebar({ levels, ready, isTrackerMode, onToggle }: Props) {
  return (
    <aside className="glSidebar">
      <div className="glSidebar__toggle">
        <TrackerToggle isEnabled={isTrackerMode} onToggle={onToggle} />
      </div>

      {ready && isTrackerMode && <TrackerCard levels={levels} />}
      {ready && <LevelPicker levels={levels} />}
    </aside>
  );
}