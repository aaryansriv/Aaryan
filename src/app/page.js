'use client';

import { useState } from 'react';
import SmoothScroll from '../components/SmoothScroll';
import Header from '../components/Header';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import StorySection from '../components/StorySection';
import JourneySection from '../components/JourneySection';
import WorkSection from '../components/WorkSection';
import BrandsSection from '../components/BrandsSection';
import ProcessSection from '../components/ProcessSection';
import MentaraSection from '../components/MentaraSection';
import StackSection from '../components/StackSection';
import AboutDeskSection from '../components/AboutDeskSection';
import VisitorWallSection from '../components/VisitorWallSection';
import ContactSection from '../components/ContactSection';
import CaseStudyModal from '../components/CaseStudyModal';

export default function Home() {
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  return (
    <SmoothScroll>
      <Header />
      <Navigation />

      <main>
        {/* 1. Valley / Hero */}
        <HeroSection />

        {/* 2. Story: How I got here */}
        <StorySection />

        {/* Seam: Story → Journey — paper colour drapes DOWN */}
        <div className="seam-story-journey" aria-hidden="true">
          <svg viewBox="0 0 1440 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0,0 L0,8 Q10,13 20,7 Q30,4 40,9 Q50,12 60,7 Q70,4 80,10 Q90,13 100,7 Q110,4 120,9 Q130,12 140,7 Q150,4 160,9 Q170,13 180,7 Q190,4 200,9 Q210,12 220,7 Q230,4 240,9 Q250,12 260,7 Q270,5 280,9 Q290,13 300,7 Q310,4 320,9 Q330,12 340,7 Q350,4 360,9 Q370,12 380,7 Q390,5 400,10 Q410,13 420,7 Q430,4 440,9 Q450,12 460,7 Q470,4 480,9 Q490,12 500,7 Q510,4 520,9 Q530,13 540,7 Q550,4 560,9 Q570,12 580,7 Q590,5 600,9 Q610,13 620,7 Q630,4 640,9 Q650,12 660,7 Q670,4 680,9 Q690,13 700,7 Q710,4 720,9 Q730,12 740,7 Q750,5 760,9 Q770,13 780,7 Q790,4 800,9 Q810,12 820,7 Q830,4 840,9 Q850,13 860,7 Q870,4 880,9 Q890,12 900,7 Q910,5 920,9 Q930,13 940,7 Q950,4 960,9 Q970,12 980,7 Q990,4 1000,9 Q1010,13 1020,7 Q1030,4 1040,9 Q1050,12 1060,7 Q1070,5 1080,9 Q1090,13 1100,7 Q1110,4 1120,9 Q1130,12 1140,7 Q1150,4 1160,9 Q1170,13 1180,7 Q1190,4 1200,9 Q1210,12 1220,7 Q1230,5 1240,9 Q1250,13 1260,7 Q1270,4 1280,9 Q1290,12 1300,7 Q1310,4 1320,9 Q1330,13 1340,7 Q1350,4 1360,9 Q1370,12 1380,7 Q1390,5 1400,9 Q1410,13 1420,7 Q1430,4 1440,9 L1440,0 Z"
              fill="var(--paper)"
            />
          </svg>
        </div>

        {/* 3. Journey Interactive Map */}
        <JourneySection />

        {/* Divider: Journey → Work */}
        <div className="torn-divider">
          <svg viewBox="0 0 1440 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,20 L0,11 Q10,7 20,12 Q30,15 40,9 Q50,6 60,11 Q70,15 80,9 Q90,6 100,12 Q110,15 120,9 Q130,6 140,12 Q150,15 160,9 Q170,6 180,12 Q190,15 200,9 Q210,6 220,12 Q230,14 240,9 Q250,6 260,12 Q270,15 280,9 Q290,7 300,12 Q310,15 320,10 Q330,7 340,12 Q350,15 360,9 Q370,6 380,12 Q390,14 400,9 Q410,6 420,12 Q430,15 440,9 Q450,7 460,12 Q470,15 480,9 Q490,6 500,12 Q510,15 520,9 Q530,6 540,12 Q550,14 560,9 Q570,6 580,12 Q590,15 600,9 Q610,7 620,12 Q630,15 640,9 Q650,6 660,12 Q670,14 680,9 Q690,6 700,12 Q710,15 720,10 Q730,7 740,12 Q750,15 760,9 Q770,6 780,12 Q790,14 800,9 Q810,6 820,12 Q830,15 840,9 Q850,7 860,12 Q870,15 880,9 Q890,6 900,12 Q910,14 920,9 Q930,7 940,12 Q950,15 960,9 Q970,6 980,12 Q990,14 1000,9 Q1010,6 1020,12 Q1030,15 1040,9 Q1050,7 1060,12 Q1070,15 1080,9 Q1090,6 1100,12 Q1110,14 1120,9 Q1130,6 1140,12 Q1150,15 1160,9 Q1170,7 1180,12 Q1190,15 1200,9 Q1210,6 1220,12 Q1230,14 1240,9 Q1250,6 1260,12 Q1270,15 1280,9 Q1290,7 1300,12 Q1310,15 1320,9 Q1330,6 1340,12 Q1350,14 1360,9 Q1370,6 1380,12 Q1390,15 1400,9 Q1410,7 1420,12 Q1430,15 1440,10 L1440,20 Z" fill="var(--paper)"/>
          </svg>
        </div>

        {/* 4. Selected Work 3D Box */}
        <WorkSection onOpenCaseStudy={(idx) => setActiveCaseStudy(idx)} />

        {/* 4B. Brands & Interfaces Carousel */}
        <BrandsSection />

        {/* Divider: Brands → Process */}
        <div className="torn-divider">
          <svg viewBox="0 0 1440 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,20 L0,12 Q10,8 20,13 Q30,16 40,10 Q50,7 60,13 Q70,16 80,10 Q90,7 100,13 Q110,16 120,10 Q130,7 140,13 Q150,15 160,10 Q170,7 180,13 Q190,16 200,10 Q210,7 220,13 Q230,15 240,10 Q250,7 260,13 Q270,16 280,10 Q290,8 300,13 Q310,16 320,11 Q330,8 340,13 Q350,16 360,10 Q370,7 380,13 Q390,15 400,10 Q410,7 420,13 Q430,16 440,10 Q450,8 460,13 Q470,16 480,10 Q490,7 500,13 Q510,15 520,10 Q530,7 540,13 Q550,16 560,10 Q570,8 580,13 Q590,16 600,10 Q610,8 620,13 Q630,16 640,10 Q650,7 660,13 Q670,15 680,10 Q690,7 700,13 Q710,16 720,11 Q730,8 740,13 Q750,16 760,10 Q770,7 780,13 Q790,15 800,10 Q810,7 820,13 Q830,16 840,10 Q850,8 860,13 Q870,16 880,10 Q890,7 900,13 Q910,15 920,10 Q930,8 940,13 Q950,16 960,10 Q970,7 980,13 Q990,15 1000,10 Q1010,7 1020,13 Q1030,16 1040,10 Q1050,8 1060,13 Q1070,15 1080,10 Q1090,7 1100,13 Q1110,16 1120,10 Q1130,8 1140,13 Q1150,16 1160,10 Q1170,7 1180,13 Q1190,15 1200,10 Q1210,8 1220,13 Q1230,16 1240,10 Q1250,7 1260,13 Q1270,15 1280,10 Q1290,8 1300,13 Q1310,16 1320,10 Q1330,7 1340,13 Q1350,15 1360,10 Q1370,8 1380,13 Q1390,16 1400,10 Q1410,8 1420,13 Q1430,16 1440,11 L1440,20 Z" fill="var(--paper)"/>
          </svg>
        </div>

        {/* 5. Process Wave */}
        <ProcessSection />

        {/* 6. Mentara & Hats */}
        <MentaraSection />

        {/* 6B. My Stack Gift Box */}
        <StackSection />

        {/* Divider: Stack → About */}
        <div className="torn-divider">
          <svg viewBox="0 0 1440 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,20 L0,11 Q10,7 20,12 Q30,16 40,10 Q50,7 60,13 Q70,16 80,10 Q90,6 100,12 Q110,15 120,9 Q130,6 140,12 Q150,15 160,10 Q170,7 180,12 Q190,16 200,10 Q210,7 220,12 Q230,15 240,9 Q250,7 260,12 Q270,15 280,10 Q290,7 300,12 Q310,16 320,10 Q330,7 340,13 Q350,15 360,9 Q370,7 380,12 Q390,15 400,10 Q410,7 420,13 Q430,16 440,10 Q450,8 460,12 Q470,15 480,9 Q490,6 500,12 Q510,15 520,10 Q530,7 540,13 Q550,16 560,10 Q570,7 580,12 Q590,15 600,9 Q610,7 620,12 Q630,15 640,10 Q650,7 660,13 Q670,16 680,10 Q690,7 700,12 Q710,15 720,9 Q730,7 740,12 Q750,16 760,10 Q770,7 780,13 Q790,15 800,9 Q810,7 820,12 Q830,15 840,10 Q850,7 860,13 Q870,16 880,10 Q890,7 900,12 Q910,15 920,9 Q930,7 940,12 Q950,16 960,10 Q970,7 980,13 Q990,15 1000,9 Q1010,6 1020,12 Q1030,15 1040,10 Q1050,7 1060,13 Q1070,15 1080,9 Q1090,7 1100,12 Q1110,15 1120,10 Q1130,7 1140,13 Q1150,16 1160,10 Q1170,7 1180,12 Q1190,15 1200,9 Q1210,7 1220,12 Q1230,16 1240,10 Q1250,7 1260,13 Q1270,15 1280,9 Q1290,7 1300,12 Q1310,15 1320,10 Q1330,7 1340,13 Q1350,16 1360,10 Q1370,7 1380,12 Q1390,15 1400,9 Q1410,7 1420,13 Q1430,16 1440,10 L1440,20 Z" fill="var(--paper-2)"/>
          </svg>
        </div>

        {/* 7. About Desk */}
        <AboutDeskSection />

        {/* The Wall (Visitor marquee) */}
        <VisitorWallSection />

        {/* Divider: Wall → Contact */}
        <div className="torn-divider">
          <svg viewBox="0 0 1440 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,20 L0,12 Q10,8 20,13 Q30,16 40,10 Q50,7 60,12 Q70,15 80,9 Q90,6 100,12 Q110,15 120,10 Q130,7 140,13 Q150,16 160,10 Q170,8 180,13 Q190,15 200,9 Q210,7 220,13 Q230,16 240,10 Q250,7 260,12 Q270,15 280,9 Q290,6 300,12 Q310,15 320,10 Q330,7 340,13 Q350,16 360,10 Q370,8 380,13 Q390,15 400,9 Q410,6 420,12 Q430,15 440,10 Q450,7 460,13 Q470,16 480,10 Q490,8 500,13 Q510,15 520,9 Q530,6 540,12 Q550,15 560,10 Q570,8 580,13 Q590,16 600,10 Q610,7 620,13 Q630,15 640,9 Q650,6 660,12 Q670,15 680,10 Q690,8 700,13 Q710,16 720,10 Q730,7 740,13 Q750,15 760,9 Q770,6 780,12 Q790,15 800,10 Q810,8 820,13 Q830,16 840,10 Q850,7 860,13 Q870,15 880,9 Q890,6 900,12 Q910,15 920,10 Q930,8 940,13 Q950,16 960,10 Q970,7 980,13 Q990,15 1000,9 Q1010,6 1020,12 Q1030,15 1040,10 Q1050,8 1060,13 Q1070,16 1080,10 Q1090,7 1100,12 Q1110,15 1120,9 Q1130,6 1140,12 Q1150,15 1160,10 Q1170,8 1180,13 Q1190,16 1200,10 Q1210,7 1220,13 Q1230,15 1240,9 Q1250,6 1260,12 Q1270,15 1280,10 Q1290,8 1300,13 Q1310,16 1320,10 Q1330,7 1340,12 Q1350,15 1360,9 Q1370,6 1380,12 Q1390,15 1400,10 Q1410,8 1420,13 Q1430,16 1440,10 L1440,20 Z" fill="var(--sky-edge)"/>
          </svg>
        </div>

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
