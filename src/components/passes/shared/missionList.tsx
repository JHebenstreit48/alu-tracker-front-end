import { Link } from 'react-router-dom';
import type { Episode, Pass } from '@/types/passes';
import { formatDate, formatReward, getCarName } from '@/utils/passes';

function EpisodeCard({ episode, pass }: { episode: Episode; pass: Pass }) {
  const isLocked = episode.missions.length === 0;
  const rewards = episode.completionRewards.map((reward) => {
    const { label, title, value } = formatReward(reward);
    return reward.type === 'currency' ? `${value} ${title}` : `${title} ${label} ${value}`;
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
            <li key={`${mission.car ?? ''}-${mission.objective}`}>
              <span>
                {mission.car && (
                  <>
                    <Link to={`/cars/${mission.car}`}>{getCarName(pass, mission.car)}</Link>:{' '}
                  </>
                )}
                {mission.objective}
                {mission.rank && ` (Rank ${mission.rank.toLocaleString('en-US')})`}
              </span>
              {mission.points !== undefined && (
                <strong>
                  {mission.points} {pass.missionPoints}
                </strong>
              )}
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}

export default function MissionList({ pass }: { pass: Pass }) {
  return (
    <div className="passEpisodes">
      {(pass.missions ?? []).map((episode) => (
        <EpisodeCard key={episode.episode} episode={episode} pass={pass} />
      ))}
    </div>
  );
}