import Header from "@/components/Shared/header/Header";
import PageTab from "@/components/Shared/Navigation/PageTab";
import ImageCarousel from "@/components/HomePage/ImageCarousel";
import QuickStart from "@/components/HomePage/QuickStart";
import WhatsNew from "@/components/HomePage/WhatsNew";
import Carousel from "@/data/ImagesForCarousel";

import "@/scss/home/index.scss";

export default function Home() {
  return (
    <div>
      <PageTab title="Home">
        <Header className="homeHeader" />
        <main className="PageBody home-body">
          <div className="home-layout">
            <ImageCarousel project={Carousel} />
            <QuickStart />
            <WhatsNew />
          </div>

          <p className="home-note">
            <span className="home-note__label">Tip</span>
            <span className="home-note__text">
              Tracker mode works without an account. Progress saves in this browser.{" "}
              <strong>Sign in</strong> to keep it across browsers and devices.
            </span>
          </p>
        </main>
      </PageTab>
    </div>
  );
}