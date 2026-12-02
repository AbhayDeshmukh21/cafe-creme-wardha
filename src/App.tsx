import { HeroSection } from './components/HeroSection';
import { OurStorySection } from './components/OurStorySection';
import { SignatureCollectionSection } from './components/SignatureCollectionSection';
import { AboutVisitSection } from './components/AboutVisitSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-cream text-espresso">
      <a className="skip-link" href="#main">Skip to content</a>
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <OurStorySection />
        <SignatureCollectionSection />
        <AboutVisitSection />
      </main>
      <Footer />
    </div>
  );
}
