import type { Episode } from '@/types/passes';
import { formatDate, formatReward } from '@/utils/passes';

function EpisodeCard({ episode, points }: { episode: Episode; points: string }) {
  const isLocked = episode.missions.length === 0;
  const rewards = episode.completionRewards.map((reward) => {
    const { label, title, value } = formatReward(reward);
    return `${title} ${label} ${value}`.trim();
  });

  return (
    <details className="passEpisode">
      <summary>
        Episode {episode.episode}
        {episode.name && `: ${episode.name}`}
        {isLocked && episode.unlocks && ` (unlocks ${formatDate(episode.unlocks)})`}
      </summary>
      {rewards.length > 0 && <p>Finish every mission to get: {rewards.join(', ')}</p>}
      {isLocked ? (
        <p>Missions will be added when this episode opens.</p>
      ) : (
        <ul>
          {episode.missions.map((mission) => (
            <li key={mission.objective}>
              <span>
                {mission.objective}
                {mission.rank && ` (Rank ${mission.rank.toLocaleString('en-US')})`}
              </span>
              {mission.points !== undefined && (
                <strong>
                  {mission.points} {points}
                </strong>
              )}
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}

export default function MissionList({ episodes, points }: { episodes: Episode[]; points: string }) {
  return (
    <div className="passEpisodes">
      {episodes.map((episode) => (
        <EpisodeCard key={episode.episode} episode={episode} points={points} />
      ))}
    </div>
  );
}