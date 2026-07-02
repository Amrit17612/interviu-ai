import { useState, useEffect } from 'react';
import api from '../services/api';

// Import newly created landing page section components
import { Navbar } from '../components/landing/Navbar';
import { Hero } from '../components/landing/Hero';
import { TrustSection } from '../components/landing/TrustSection';
import { WhoIsItFor } from '../components/landing/WhoIsItFor';
import { WhyUs } from '../components/landing/WhyUs';
import { Features } from '../components/landing/Features';
import { HowItWorks } from '../components/landing/HowItWorks';
import { DomainGrid } from '../components/landing/DomainGrid';
import { FeedbackReportPreview } from '../components/landing/FeedbackReportPreview';
import { FAQ } from '../components/landing/FAQ';
import { Footer } from '../components/landing/Footer';

export const Home = () => {
  const [serverStatus, setServerStatus] = useState('checking');
  const [dbStatus, setDbStatus] = useState('checking');

  // Verify node server connectivity on mount
  useEffect(() => {
    const checkServer = async () => {
      try {
        const response = await api.get('/health');
        if (response.data?.status === 'OK') {
          setServerStatus('online');
          setDbStatus(
            response.data.database === 'connected'
              ? 'connected'
              : 'disconnected'
          );
        } else {
          setServerStatus('error');
          setDbStatus('unknown');
        }
      } catch (err) {
        console.warn(
          'Backend server unreachable during landing verification:',
          err.message
        );
        setServerStatus('offline');
        setDbStatus('offline');
      }
    };

    checkServer();
  }, []);

  return (
    <div className="w-full min-h-screen bg-bg-dark text-text-primary selection:bg-brand-primary/30 flex flex-col">
      {/* 1. Header Navigation */}
      <Navbar />

      {/* 2. Hero and simulator dashboard */}
      <Hero serverStatus={serverStatus} dbStatus={dbStatus} />

      {/* 3. Outcome-focused Neutral trust indicators */}
      <TrustSection />

      {/* 4. Target audience showcase */}
      <WhoIsItFor />

      {/* 5. Traditional prep vs. Interviu AI comparison */}
      <WhyUs />

      {/* 6. Spotlight feature cards */}
      <Features />

      {/* 7. Timeline workflow steps */}
      <HowItWorks />

      {/* 8. Active mock category directory */}
      <DomainGrid />

      {/* 9. Interactive AI Feedback Report Preview */}
      <FeedbackReportPreview />

      {/* 10. Expanding Accordion FAQs */}
      <FAQ />

      {/* 11. Custom newsletter Footer */}
      <Footer />
    </div>
  );
};
