import React from 'react';
import { MotionConfig } from 'framer-motion';
import { TempleDoors } from './components/TempleDoors';
import { Navbar } from './components/Navbar';
import { BackgroundMusic } from './components/BackgroundMusic';
import { Scene01TempleHero } from './components/scenes/Scene01TempleHero';
import { Scene02ScrollReveal } from './components/scenes/Scene02ScrollReveal';
import { Scene03CoupleReveal } from './components/scenes/Scene03CoupleReveal';
import { Scene04DateReveal } from './components/scenes/Scene04DateReveal';
import { Scene05VenueReveal } from './components/scenes/Scene05VenueReveal';
import { Scene06FinalBlessing } from './components/scenes/Scene06FinalBlessing';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="app-shell">
        <TempleDoors />
        <Navbar />
        <BackgroundMusic />
        <main>
          <Scene01TempleHero />
          <Scene02ScrollReveal />
          <Scene03CoupleReveal />
          <Scene04DateReveal />
          <Scene05VenueReveal />
        </main>
        <Scene06FinalBlessing />
      </div>
    </MotionConfig>
  );
};

export default App;
