'use client';

import { useState } from 'react';
import GiftReveal from './GiftReveal';
import FlowButton from './FlowButton';

const STACK_ICONS = [
  {
    name: 'Python',
    src: '/images/logos/python.svg',
    bg: 'linear-gradient(145deg, #FFFFFF, #F1F5F9)',
  },
  {
    name: 'TypeScript',
    src: '/images/logos/typescript.svg',
    bg: '#3178C6',
    fullBleed: true,
  },
  {
    name: 'Next.js',
    src: '/images/logos/nextjs.svg',
    bg: 'linear-gradient(145deg, #FFFFFF, #E5E7EB)',
  },
  {
    name: 'FastAPI',
    src: '/images/logos/fastapi.svg',
    bg: 'linear-gradient(145deg, #FFFFFF, #ECFDF5)',
  },
  {
    name: 'PyTorch',
    src: '/images/logos/pytorch.svg',
    bg: 'linear-gradient(145deg, #FFFFFF, #FFF1EE)',
  },
  {
    name: 'LangChain',
    src: '/images/logos/langchain.svg',
    bg: 'linear-gradient(145deg, #0D9488, #0F514A)',
  },
  {
    name: 'LangGraph',
    src: '/images/logos/langgraph.svg',
    bg: 'linear-gradient(145deg, #4F46E5, #312E81)',
  },
  {
    name: 'OpenRouter',
    src: '/images/logos/openrouter.svg',
    bg: 'linear-gradient(145deg, #2563EB, #1E3A8A)',
  },
  {
    name: 'Supabase',
    src: '/images/logos/supabase.svg',
    bg: 'linear-gradient(145deg, #171A1F, #0B0D10)',
  },
  {
    name: 'PostgreSQL',
    src: '/images/logos/postgresql.svg',
    bg: 'linear-gradient(145deg, #FFFFFF, #EFF6FF)',
  },
  {
    name: 'Kafka',
    src: '/images/logos/kafka.svg',
    bg: 'linear-gradient(145deg, #27272A, #121215)',
  },
  {
    name: 'Spark',
    src: '/images/logos/spark.svg',
    bg: 'linear-gradient(145deg, #FFFFFF, #FFF7ED)',
  },
  {
    name: 'Docker',
    src: '/images/logos/docker.svg',
    bg: 'linear-gradient(145deg, #FFFFFF, #F0F9FF)',
  },
  {
    name: 'AWS',
    src: '/images/logos/aws.svg',
    bg: 'linear-gradient(145deg, #FFFFFF, #F8FAFC)',
    pad: '10px',
  },
  {
    name: 'Databricks',
    src: '/images/logos/databricks.svg',
    bg: 'linear-gradient(145deg, #FF3621, #B91C1C)',
  },
  {
    name: 'Power BI',
    src: '/images/logos/powerbi.svg',
    bg: 'linear-gradient(145deg, #24211A, #14120E)',
  },
];

export default function StackSection() {
  const [isUnwrapped, setIsUnwrapped] = useState(false);

  return (
    <section className="stack-section" id="stack">
      <div className="wrap">
        <div className="sec-head" style={{ textAlign: 'center', justifyItems: 'center' }}>
          <p className="kicker">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            My stack
          </p>
          <h2>Everything I build with, unwrapped.</h2>
          <p>Sixteen core tools across AI, backend, data pipelines &amp; cloud. Tap the box to unpack.</p>
        </div>

        <div className={`gift-reveal-stage ${isUnwrapped ? 'is-open' : ''}`}>
          <div className="gr-light-beam" aria-hidden="true" />
          <GiftReveal
            open={isUnwrapped}
            onOpenChange={setIsUnwrapped}
            color="#162447"
            ribbonColor="#5C85FF"
            glowColor="#5C85FF"
            size={155}
            speed={1}
            label={isUnwrapped ? 'Close stack gift box' : 'Unwrap tech stack gift box'}
          >
            <div className="gr-app-grid" role="list" aria-label="Tech stack tools">
              {STACK_ICONS.map((tool, idx) => (
                <div
                  key={tool.name}
                  className="gr-app-item"
                  role="listitem"
                  style={{ '--icon-i': idx }}
                >
                  <div
                    className="gr-app-tile"
                    style={{
                      background: tool.bg,
                      padding: tool.fullBleed ? 0 : tool.pad || '11px',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={tool.src}
                      alt={tool.name}
                      className="gr-app-img"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <span className="gr-app-label">{tool.name}</span>
                </div>
              ))}
            </div>
          </GiftReveal>

          <FlowButton
            id="unwrapBtn"
            text={isUnwrapped ? 'Close box' : 'Tap to unwrap'}
            variant="accent"
            onClick={() => setIsUnwrapped((prev) => !prev)}
          />
        </div>
      </div>
    </section>
  );
}
