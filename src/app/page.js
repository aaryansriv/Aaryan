'use client';

import { useState } from 'react';
import SmoothScroll from '../components/SmoothScroll';
import FloatingNav from '../components/FloatingNav';
import HeroScene from '../components/HeroScene';
import StorySection from '../components/StorySection';
import JourneySection from '../components/JourneySection';
import BrandsSection from '../components/BrandsSection';
import SkillsSection from '../components/SkillsSection';
import StackSection from '../components/StackSection';
import AboutDeskSection from '../components/AboutDeskSection';
import VisitorWallSection from '../components/VisitorWallSection';
import ContactSection from '../components/ContactSection';
import CaseStudyModal from '../components/CaseStudyModal';
import TornDivider from '../components/TornDivider';

export default function Home() {
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  return (
    <SmoothScroll>
      <FloatingNav />

      <main>
        {/* 1. Rooftop Twilight / Hero */}
        <HeroScene />

        {/* 2. Story: How I got here */}
        <StorySection />

        {/* Transition Ribbon: Story → Journey */}
        <SkillsSection />

        {/* Seam: Story → Journey — Journey sheet rises UP with shadow on top */}
        <TornDivider direction="up" fill="var(--paper-light)" className="seam-story-journey" />

        {/* 3. Journey Interactive Map */}
        <JourneySection />

        {/* Divider: Journey → Brands */}
        <TornDivider direction="up" fill="var(--paper-2)" />

        {/* 4. Brands & Interfaces CardDeal Grid */}
        <BrandsSection onOpenCaseStudy={(idx) => setActiveCaseStudy(idx)} />

        {/* Divider: Brands → Stack */}
        <TornDivider direction="up" fill="var(--paper)" />

        {/* 5. My Stack Gift Box */}
        <StackSection />

        {/* Divider: Stack → About */}
        <TornDivider direction="up" fill="var(--paper-2)" />

        {/* 7. About Desk */}
        <AboutDeskSection />

        {/* The Wall (Visitor marquee) */}
        <VisitorWallSection />

        {/* Divider: Wall → Contact */}
        <TornDivider direction="up" fill="var(--sky-edge)" />

        {/* 8. Contact & Footer */}
        <ContactSection isModalOpen={activeCaseStudy !== null} />
      </main>

      {/* Case Study Modal */}
      <CaseStudyModal
        activeIndex={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </SmoothScroll>
  );
}
