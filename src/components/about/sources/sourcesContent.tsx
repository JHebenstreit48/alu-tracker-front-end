import SourcesIntro from "@/components/About/Sources/SourcesIntro";
import SourcesList from "@/components/About/Sources/SourcesList";
import SourcesDetected from "@/components/About/Sources/SourcesDetected";

export default function SourcesContent() {
  return (
    <section className="aboutPage">
      <SourcesIntro />
      <SourcesList />
      <SourcesDetected />
    </section>
  );
}