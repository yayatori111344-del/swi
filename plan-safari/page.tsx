
'use client';

import Navigation from '../components/Navigation';
import TeamCommunicationHero from './TeamCommunicationHero';
import FeedbackCategories from './FeedbackCategories';
import CommunicationForm from './CommunicationForm';
import Footer from '../components/Footer';
import Cursor from '../components/Cursor';

export default function TeamCommunicationPage() {
  return (
    <div className="relative">
      <Navigation />
      <Cursor />
      <TeamCommunicationHero />
      <FeedbackCategories />
      <CommunicationForm />
      <Footer />
    </div>
  );
}
