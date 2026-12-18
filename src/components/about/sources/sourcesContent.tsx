import SourcesIntro from "@/components/about/sources/sourcesIntro";
import SourcesList from "@/components/about/sources/sourcesList";
import SourcesDetected from "@/components/about/sources/sourcesDetected";

export default function SourcesContent() {
  return (
    <section className="aboutPage">
      <SourcesIntro />
      <SourcesList />
      <SourcesDetected />
    </section>
  );
}