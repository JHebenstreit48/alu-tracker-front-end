import { Link } from 'react-router-dom';

export default function AboutContent() {
  return (
    <section className="aboutPage">
      <div className="aboutSection">
        <h2>About Asphalt Legends Tracker</h2>
        <p>
          <strong>Asphalt Legends Tracker</strong> is an unofficial fan-made database and progress
          tracking platform for players of <strong>Asphalt Legends</strong>, a multi-platform
          racing game by Gameloft.
        </p>
        <p>
          The goal is to turn information that is often scattered across screenshots, spreadsheets,
          patch notes, and community posts into a clean, searchable, consistently structured dataset
          and pair it with tools that help players track and plan their garage progress.
        </p>
        <p>
          Every value is cross-checked before it is added. See{' '}
          <Link to="/about/sources">Sources</Link> for where the data comes from and how it is
          reviewed.
        </p>
      </div>

      <div className="aboutSection">
        <h2>What the platform focuses on</h2>
        <p>
          A structured car database with consistent stats and metadata. Player progress tracking and
          collection insights. Clear presentation that reduces confusion and guesswork. A dataset
          designed to scale as the game continues to update.
        </p>
      </div>

      <div className="aboutSection">
        <h2>Technology</h2>
        <p>
          The site is built with React and TypeScript and hosted on Netlify. Car data and accounts
          are stored in Firebase, with a Node.js API running on Firebase Cloud Functions. Accounts
          use the site&apos;s own sign-in system with optional two-factor authentication.
        </p>
      </div>

      <div className="aboutSection disclaimer">
        <h2>Disclaimer</h2>
        <p>
          Asphalt Legends Tracker is an unofficial fan project and is not affiliated with or
          endorsed by Gameloft. All trademarks and game content belong to their respective owners.
        </p>
      </div>
    </section>
  );
}