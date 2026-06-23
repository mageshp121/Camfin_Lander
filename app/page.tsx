import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatsBar from '@/components/StatsBar';
import CoursesSection from '@/components/CoursesSection';
import VideoTestimonials from '@/components/VideoTestimonials';
import SuccessStories from '@/components/SuccessStories';
import BranchesFAQ from '@/components/BranchesFAQ';
import FinalCTA from '@/components/FinalCTA';
import StickyWhatsApp from '@/components/StickyWhatsApp';
import StickyMobileBar from '@/components/StickyMobileBar';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <StatsBar />
          </div>
        </div>
        <CoursesSection />
        <VideoTestimonials />
        <SuccessStories />
        <BranchesFAQ />
        <FinalCTA />
      </main>

      <footer className="bg-blue-950 text-blue-300 py-8 pb-24 sm:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="font-semibold text-white">CAMFiN Global Academy</div>
          <div className="text-center">
            Calicut · Kochi · Manjeri · Kondotty
          </div>
          <div className="text-blue-400 text-xs">
            © {new Date().getFullYear()} CAMFiN Global Academy. All rights reserved.
          </div>
        </div>
      </footer>

      <StickyWhatsApp />
      <StickyMobileBar />
    </>
  );
}
