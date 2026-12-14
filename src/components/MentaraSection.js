'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const HATS = [
  {
    delay: 0,
    role: 'Architect',
    desc: 'Designed the async Inngest & Supabase pipeline.',
    svg: (
      <svg viewBox="0 0 64 48" width="60">
        <ellipse cx="32" cy="36" rx="22" ry="6" fill="#13233A"/>
        <path d="M14 34 Q32 20 50 34 L48 24 Q32 14 16 24 Z" fill="#1A365D"/>
        <path d="M12 34 Q32 44 52 34 Q40 40 12 34" fill="#D4AF37"/>
        <circle cx="32" cy="25" r="4" fill="#FFD23F"/>
      </svg>
    )
  },
  {
    delay: 1,
    role: 'AI Engineer',
    desc: 'Fine-tuned prompts, LangGraph & vector embeddings.',
    svg: (
      <svg viewBox="0 0 64 48" width="60">
        <path d="M12 34 Q32 10 52 34 Z" fill="#FF6B4A" stroke="#E04F2E" strokeWidth="1.5"/>
        <rect x="8" y="32" width="48" height="6" rx="3" fill="#E04F2E"/>
        <rect x="29" y="14" width="6" height="18" rx="2" fill="#FFA08A"/>
      </svg>
    )
  },
  {
    delay: 2,
    role: 'Full-Stack Dev',
    desc: 'Next.js UI, real-time streaming & responsive CSS.',
    svg: (
      <svg viewBox="0 0 64 48" width="60">
        <ellipse cx="32" cy="24" rx="26" ry="12" fill="#B7A2FF" stroke="#9333EA" strokeWidth="1.5"/>
        <rect x="20" y="28" width="24" height="8" rx="2" fill="#9333EA"/>
        <circle cx="32" cy="12" r="3" fill="#fff"/>
      </svg>
    )
  },
  {
    delay: 3,
    role: 'Data Scientist',
    desc: 'Data profiling, benchmarks & RAG recall evaluation.',
    svg: (
      <svg viewBox="0 0 64 48" width="60">
        <path d="M14 32 Q32 14 50 32 Z" fill="#FFD23F" stroke="#D4AF37" strokeWidth="1.5"/>
        <rect x="10" y="30" width="44" height="6" rx="3" fill="#D4AF37"/>
        <circle cx="32" cy="24" r="5" fill="#fff" opacity="0.8"/>
      </svg>
    )
  },
  {
    delay: 4,
    role: 'Prompt Hacker',
    desc: 'Tested edge cases, eliminated hallucinations.',
    svg: (
      <svg viewBox="0 0 64 48" width="60">
        <polygon points="32,6 18,38 46,38" fill="#4F9E4A"/>
        <path d="M22 28 L42 28" stroke="#FFD23F" strokeWidth="3"/>
        <path d="M26 18 L38 18" stroke="#FF6B4A" strokeWidth="3"/>
        <circle cx="32" cy="6" r="4" fill="#FF6B4A"/>
        <path d="M16 38 Q10 44 14 48" stroke="#FFD23F" strokeWidth="2" fill="none"/>
      </svg>
    )
  },
  {
    delay: 5,
    role: 'Ship & Deploy',
    desc: 'Docker containers, Git CI/CD & live production.',
    svg: (
      <svg viewBox="0 0 64 48" width="60">
        <rect x="18" y="10" width="28" height="24" rx="2" fill="#13233A"/>
        <rect x="18" y="28" width="28" height="6" fill="#E1306C"/>
        <ellipse cx="32" cy="34" rx="24" ry="5" fill="#13233A"/>
      </svg>
    )
  }
];

export default function MentaraSection() {
  const tellRef = useRef(null);
  const rolesRef = useRef(null);
  const countersRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const llTell = tellRef.current;
    let tl;
    if (llTell) {
      const words = llTell.querySelectorAll('.w');
      tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.ll-rev-track',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
        },
      });

      words.forEach((w, i) => {
        tl.to(w, { opacity: 1, duration: 1, ease: 'none' }, i * 0.6);
        if (w.classList.contains('hl')) {
          tl.call(() => w.classList.add('on'), null, i * 0.6 + 0.5);
        }
      });
    }

    const roles = rolesRef.current;
    let stRoles;
    if (roles) {
      stRoles = ScrollTrigger.create({
        trigger: roles,
        start: 'top 75%',
        onEnter: () => roles.classList.add('in'),
        onLeaveBack: () => roles.classList.remove('in'),
      });
    }

    // Counter animations
    const countTriggers = countersRef.current.map(el => {
      if (!el) return null;
      const target = parseInt(el.dataset.target) || 0;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function () {
              const current = Math.round(this.targets()[0].val);
              if (target === 500) {
                el.textContent = `<${current}ms`;
              } else if (target === 45 || target === 100) {
                el.textContent = `${current}%`;
              } else {
                el.textContent = current;
              }
            },
          });
        },
      });
    }).filter(Boolean);

    return () => {
      if (tl) tl.kill();
      if (stRoles) stRoles.kill();
      countTriggers.forEach(t => t.kill());
    };
  }, []);

  return (
    <section className="ll" id="mentara">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker">My project</p>
          <h2>I built my own AI engine.</h2>
        </div>
        <div className="ll-rev-track">
          <div className="ll-rev-pin">
            <div className="wrap">
              <p className="tell ll-tell" id="llTell" ref={tellRef}>
                <span className="w">I</span> <span className="w">got</span> <span className="w">tired</span> <span className="w">of</span>{' '}
                <span className="w hl b-sun">slow, hallucinating search.</span>{' '}
                <span className="w">So</span> <span className="w">I</span> <span className="w">built</span>{' '}
                <span className="w">
                  <span className="ll-ic fm">
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#2F7FD8"/><path d="M12 6v12M6 12h12" stroke="#fff" strokeWidth="2.5"/></svg>
                  </span>
                </span>{' '}
                <span className="w hl b-lilac">Mentara.</span>{' '}
                <span className="w">It's</span> <span className="w">like</span>{' '}
                <span className="w">
                  <span className="ll-ic" style={{ '--rc': '#34C759' }}>
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><circle cx="12" cy="12" r="5" fill="#fff"/></svg>
                  </span>
                </span>{' '}
                <span className="w">Perplexity,</span> <span className="w">but</span>{' '}
                <span className="w">for</span>{' '}
                <span className="w hl b-coral">autonomous workflows:</span>{' '}
                <span className="w">
                  <span className="ll-ic ll-loc" style={{ '--rc': '#FF6B4A' }}>
                    <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#FF6B4A"/></svg>
                  </span>
                </span>{' '}
                <span className="w">sub-500ms</span>{' '}
                <span className="w">latency,</span>{' '}
                <span className="w">live</span> <span className="w">web</span> <span className="w">augmentation</span>{' '}
                <span className="w">via</span> <span className="w">Brave</span> <span className="w">Search,</span>{' '}
                <span className="w">and</span> <span className="w">deep</span>{' '}
                <span className="w">multi-turn</span>{' '}
                <span className="w">RAG</span> <span className="w">reasoning.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Hats Timeline */}
        <div className="ll-roles" id="llRoles" ref={rolesRef}>
          <p className="ll-roles-k">EVERY HAT I WORE TO SHIP IT</p>
          <ol>
            {HATS.map(hat => (
              <li key={hat.role} style={{ '--d': hat.delay }}>
                <i className="hat">{hat.svg}</i>
                <b>{hat.role}</b>
                <span>{hat.desc}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Stats */}
        <div className="ll-end">
          <ul className="ll-stats" id="llStats">
            <li>
              <b className="counter" data-target="500" ref={el => (countersRef.current[0] = el)}>&lt;500ms</b>
              <span>Query Latency</span>
            </li>
            <li>
              <b className="counter" data-target="45" ref={el => (countersRef.current[1] = el)}>45%</b>
              <span>Accuracy Boost</span>
            </li>
            <li>
              <b className="counter" data-target="100" ref={el => (countersRef.current[2] = el)}>100%</b>
              <span>Production Ready</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
