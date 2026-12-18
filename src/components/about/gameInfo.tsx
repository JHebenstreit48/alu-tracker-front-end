const PLATFORMS = [
  'iOS',
  'Android',
  'Windows',
  'Steam',
  'Nintendo Switch',
  'Xbox One',
  'Xbox Series X|S',
  'PlayStation 4',
  'PlayStation 5',
  'Huawei AppGallery',
  'Galaxy Store',
];

export default function GameInfo() {
  return (
    <section className="aboutPage">
      <div className="aboutSection">
        <h2>About Asphalt Legends</h2>
        <p>
          Asphalt Legends first launched as Asphalt 9: Legends on July 25, 2018. It was renamed
          Asphalt Legends Unite on July 17, 2024, and then simplified to Asphalt Legends on July
          24, 2025 with the release of the Legacy of Speed update.
        </p>
        <p>
          The roster features cars from manufacturers around the world, from everyday brands like
          Chevrolet, Ford, Honda, and Nissan to exotic and luxury names like Ferrari, Lamborghini,
          Pagani, and many more.
        </p>
      </div>

      <div className="aboutSection">
        <h2>The garage</h2>
        <p>
          With the rebrand to Asphalt Legends Unite came a major expansion to the garage system,
          growing from 18 garage levels to 60.
        </p>
      </div>

      <div className="aboutSection">
        <h2>Where to play</h2>
        <ul className="platformList">
          {PLATFORMS.map((platform) => (
            <li key={platform}>{platform}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}