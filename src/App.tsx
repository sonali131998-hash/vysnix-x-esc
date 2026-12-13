/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoffeePourDivider } from './components/CoffeeMotionVisuals';
import { OpportunityAndEngine } from './components/OpportunityAndEngine';
import { CorporateSection } from './components/CorporateSection';
import { NewOpportunitiesSection } from './components/NewOpportunitiesSection';
import { ChristmasSection } from './components/ChristmasSection';
import { BudgetRoadmapKpiSection } from './components/BudgetRoadmapKpiSection';
import { ClosingSection } from './components/ClosingSection';

export default function App() {
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF8F3] text-[#1A110C]">
        <Navbar onOpenConnect={() => setIsConnectOpen(true)} />

        <main>
          <HeroSection />
          <CoffeePourDivider label="Strategic Architecture · Bandra Mumbai" />
          <OpportunityAndEngine />
          <CoffeePourDivider dark label="Expanding Beyond Four Walls" />
          <CorporateSection />
          <CoffeePourDivider label="Experiential & Retention Initiatives" />
          <NewOpportunitiesSection />
          <CoffeePourDivider dark label="Holiday Capsule · December 15–25" />
          <ChristmasSection />
          <CoffeePourDivider label="Media Allocation, Rollout & Commercial Governance" />
          <BudgetRoadmapKpiSection />
          <ClosingSection
            isModalOpen={isConnectOpen}
            onOpenModal={() => setIsConnectOpen(true)}
            onCloseModal={() => setIsConnectOpen(false)}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
