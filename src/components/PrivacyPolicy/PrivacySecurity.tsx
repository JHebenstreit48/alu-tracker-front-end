export default function PrivacySecurity() {
  return (
    <>
      <div className="privacySection">
        <h2>How your account is protected</h2>
        <ul>
          <li>Passwords are stored hashed, never in plain text</li>
          <li>Account data is kept in a secured database, not in the site&apos;s code</li>
          <li>
            Optional two-factor authentication works with an authenticator app, with recovery codes
            in case you lose your phone
          </li>
        </ul>
        <p>More security options may be added over time, and this page will be updated when they are.</p>
      </div>

      <div className="privacySection">
        <h2>Comments, feedback and submissions</h2>
        <p>
          Comments on car pages and posts on the Feedback page are public and may show your
          username. Only the author can edit or delete their own post, though posts that break the
          rules may be removed. Please do not share personal information in public posts.
        </p>
        <p>
          The email field on the Feedback form is optional. If you fill it in, it is only used to
          reply to you and is never shown publicly. Car data submissions are reviewed by the site
          owner before anything is added.
        </p>
      </div>

      <div className="privacySection">
        <h2>Services the site uses</h2>
        <p>These services help run the site and may process basic technical data, such as your IP address:</p>
        <ul>
          <li>
            <a href="https://www.netlify.com/privacy/" target="_blank" rel="noopener noreferrer">
              Netlify
            </a>{' '}
            hosts the site and keeps short-term server logs
          </li>
          <li>
            <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">
              Firebase
            </a>{' '}
            stores car data and accounts and runs the site&apos;s API
          </li>
          <li>
            <a href="https://www.mapbox.com/legal/privacy" target="_blank" rel="noopener noreferrer">
              Mapbox
            </a>{' '}
            provides the map on the Brands page
          </li>
          <li>An email service sends password resets and other account emails</li>
        </ul>
      </div>
    </>
  );
}