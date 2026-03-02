import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ComparisonSection from '../components/ComparisonSection';
import HolisticSection from '../components/HolisticSection';
import VaastuSection from '../components/VaastuSection';
import ProjectsSection from '../components/ProjectsSection';
import ContactSection from '../components/ContactSection';

const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Hero />
      <ComparisonSection />
      <HolisticSection />
      <VaastuSection />
      <ProjectsSection />
    </>
  );
};

export default Home;