import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';
import PrivacyBasics from '@/components/PrivacyPolicy/PrivacyBasics';
import PrivacySecurity from '@/components/PrivacyPolicy/PrivacySecurity';
import PrivacyChoices from '@/components/PrivacyPolicy/PrivacyChoices';

import '@/scss/privacyPolicy/index.scss';

export default function PrivacyPolicy() {
  return (
    <div>
      <PageTab title="Privacy Policy">
        <Header className="privacyHeader" />
        <main className="PageBody">
          <section className="privacyPage">
            <PrivacyBasics />
            <PrivacySecurity />
            <PrivacyChoices />
          </section>
        </main>
      </PageTab>
    </div>
  );
}