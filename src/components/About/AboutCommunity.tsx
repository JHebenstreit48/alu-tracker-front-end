import { Link } from 'react-router-dom';

export default function AboutCommunity() {
  return (
    <section className="aboutPage">
      <div className="aboutSection">
        <h2>Community input</h2>
        <p>
          Feedback and feature ideas from the Asphalt Legends community, including Discord and other
          player spaces, help shape the direction of the project. Share yours on the{' '}
          <Link to="/feedback">Feedback</Link> page.
        </p>
      </div>

      <div className="aboutSection">
        <h2>Moderation</h2>
        <p>
          Not every suggestion becomes a feature. Changes are evaluated based on accuracy, impact,
          and long-term maintainability so the platform stays focused.
        </p>
      </div>

      <div className="aboutSection">
        <h2>Submitting car data</h2>
        <p>
          Players can send missing stats and corrections through{' '}
          <Link to="/car-data-submission">Submit Car Data</Link>. Every submission is reviewed
          before it is applied, so the dataset stays a single, consistent source of truth.
        </p>
      </div>

      <div className="aboutSection">
        <h2>Credits</h2>
        <p>
          To respect privacy, individual usernames from Reddit, Discord, or gamer tags are not
          displayed unless someone asks for credit. To be credited publicly, request it through the{' '}
          <Link to="/feedback">Feedback</Link> page.
        </p>
      </div>
    </section>
  );
}