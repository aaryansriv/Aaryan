'use client';

import CurvedLoop from './CurvedLoop';

const MARQUEE_STRING =
  'PYTHON · TYPESCRIPT · NEXT.JS · FASTAPI · LANGCHAIN · LANGGRAPH · PYTORCH · RAG · APACHE KAFKA · APACHE SPARK · DATABRICKS · POSTGRESQL · SUPABASE · DOCKER · AWS · AZURE · POWER BI · ';

export default function SkillsSection() {
  return (
    <div className="story-journey-ribbon" id="skills" aria-label="Technical skills marquee">
      <CurvedLoop
        marqueeText={MARQUEE_STRING}
        speed={1.5}
        curveAmount={145}
        direction="left"
        interactive={true}
      />
    </div>
  );
}
