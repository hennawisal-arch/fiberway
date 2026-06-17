import React from 'react';
import ServicesBanner from '../components/services/ServicesBanner.jsx';
import ServiceList from '../components/services/ServiceList.jsx';
import CtaBand from '../components/home/CtaBand.jsx';

export default function ServicesPage() {
  return (
    <>
      <ServicesBanner />
      <ServiceList />
      <CtaBand />
    </>
  );
}
