import React from 'react';
import Hero from '../components/home/Hero.jsx';
import ProcessSection from '../components/home/ProcessSection.jsx';
import SpecializationGrid from '../components/home/SpecializationGrid.jsx';
import WhyChooseUs from '../components/home/WhyChooseUs.jsx';
import CtaBand from '../components/home/CtaBand.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <SpecializationGrid />
      <ProcessSection />
      <WhyChooseUs />
      <CtaBand />
    </>
  );
}
