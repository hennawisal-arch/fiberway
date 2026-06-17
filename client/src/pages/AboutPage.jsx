import React from 'react';
import AboutIntro from '../components/about/AboutIntro.jsx';
import ValuesSection from '../components/about/ValuesSection.jsx';
import TeamSection from '../components/about/TeamSection.jsx';

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <ValuesSection />
      <TeamSection />
    </>
  );
}
