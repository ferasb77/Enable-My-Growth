'use client';

import React from 'react';
import './technology-v2.css';
import { TechnologyNavigation } from './TechnologyNavigation';
import { TechnologyHero } from './TechnologyHero';
import { PerspectiveStory } from './PerspectiveStory';
import { TechnologySystems } from './TechnologySystems';
import { TechnologyPrinciples } from './TechnologyPrinciples';
import { EnterpriseTrust } from './EnterpriseTrust';
import { TechnologyClosing } from './TechnologyClosing';

export function TechnologyExperience() {
  return (
    <main id="main-content" className="tv2-experience">
      <TechnologyNavigation />
      <TechnologyHero />
      <PerspectiveStory />
      <TechnologySystems />
      <TechnologyPrinciples />
      <EnterpriseTrust />
      <TechnologyClosing />
    </main>
  );
}
