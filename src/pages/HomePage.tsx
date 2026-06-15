import CTASection from '../components/CTASection';
import FeaturesGrid from '../components/FeaturesGrid';
import Footer from '../components/Footer';
import GithubSection from '../components/GithubSection';
import HeroSection from '../components/HeroSection';
import Navbar from '../components/Navbar';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#090b10] text-[#f2f5fb]">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesGrid />
        <GithubSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
