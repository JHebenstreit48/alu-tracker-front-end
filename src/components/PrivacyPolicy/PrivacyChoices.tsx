import { Link } from 'react-router-dom';

export default function PrivacyChoices() {
  return (
    <>
      <div className="privacySection">
        <h2>Cookies and browser storage</h2>
        <p>
          The site has no ads, no analytics and no tracking cookies. Your browser&apos;s storage is
          only used for things the site needs to work, such as saving guest progress and keeping you
          signed in.
        </p>
      </div>

      <div className="privacySection">
        <h2>Your choices</h2>
        <p>
          You can change your email, password and two-factor settings on your{' '}
          <Link to="/account">Account</Link> page. To delete your account and its data, send a
          request through the <Link to="/feedback">Feedback</Link> page until a delete option is
          added to the Account page.
        </p>
      </div>

      <div className="privacySection">
        <h2>Children&apos;s privacy</h2>
        <p>
          The site is not directed at children under 13, and we do not knowingly collect their
          information. If you believe a child has created an account, let us know through the
          Feedback page and it will be removed.
        </p>
      </div>

      <div className="privacySection">
        <h2>Changes and contact</h2>
        <p>
          If this policy changes, the date at the top of this page will be updated. For any privacy
          questions, reach out through the <Link to="/feedback">Feedback</Link> page.
        </p>
      </div>
    </>
  );
}