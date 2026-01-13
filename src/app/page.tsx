import Header from '@/components/Header';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import MeetPartner from '@/components/MeetPartner';
import Activities from '@/components/Activities';
import CreateActivity from '@/components/CreateActivity';
import Footer from '@/components/Footer';

/**
 * Dreamshare homepage
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <MeetPartner />
        <Activities />
        <CreateActivity />
      </main>
      <Footer />
    </>
  );
}
