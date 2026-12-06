import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Scene01TempleHero } from './components/scenes/Scene01TempleHero';
import { Scene02ScrollReveal } from './components/scenes/Scene02ScrollReveal';
import { Scene03CoupleReveal } from './components/scenes/Scene03CoupleReveal';
import { Scene04DateReveal } from './components/scenes/Scene04DateReveal';
import { Scene05VenueReveal } from './components/scenes/Scene05VenueReveal';
import { Scene06FinalBlessing } from './components/scenes/Scene06FinalBlessing';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Scene01TempleHero />
        <Scene02ScrollReveal />
        <Scene03CoupleReveal />
        <Scene04DateReveal />
        <Scene05VenueReveal />
      </main>
      <Scene06FinalBlessing />
    </MotionConfig>
  );
};

export default App;
