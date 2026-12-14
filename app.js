/* ================================================================
   AARYAN SRIVASTAVA PORTFOLIO — APP.JS
   Lenis · GSAP ScrollTrigger · Physics & Interactions
   ================================================================ */

;(function () {
  'use strict';

  /* ──────── helpers ──────── */
  const $ = (s, p) => (p || document).querySelector(s);
  const $$ = (s, p) => [...(p || document).querySelectorAll(s)];
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  /* ──────── wait for GSAP + Lenis to load ──────── */
  function boot() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || typeof Lenis === 'undefined') {
      return setTimeout(boot, 60);
    }
    gsap.registerPlugin(ScrollTrigger);
    init();
  }
  boot();

  /* ================================================================
     INIT
     ================================================================ */
  function init() {

    /* ──── 0 · Lenis smooth scroll ──── */
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    /* ──── 1 · Hero / Valley ──── */
    initHero();

    /* ──── 2 · Story word reveal & annotations ──── */
    initStory();

    /* ──── 3 · Journey map ──── */
    initJourney();

    /* ──── 4 · Selected Work (3D Box & Case Study Modal) ──── */
    initWork();
    initCaseStudyModal();

    /* ──── 4B · Brands & Websites Horizontal Carousel ──── */
    initCarousel();

    /* ──── 5 · Process wave ──── */
    initProcess();

    /* ──── 6 · Mentara & Roles ──── */
    initLastLook();

    /* ──── 6B · My Stack Gift Box Explosion ──── */
    initGiftBox();

    /* ──── 7 · Corkboard desk ──── */
    initDesk();

    /* ──── 8 · Contact & Footer ──── */
    initContact();

    /* ──── Global: Navigation spy ──── */
    initNavSpy();

    /* ──── Global: Theme toggle ──── */
    initTheme();

    /* ──── Global: Keyboard shortcuts (1-5 and M,G,L,P,R) ──── */
    initKeyboard();

    /* ──── Global: Generic scroll reveals ──── */
    initReveals();
  }

  /* ================================================================
     1 · HERO / VALLEY
     ================================================================ */
  function initHero() {
    const stage = $('#stage');
    const scene = stage && $('.scene', stage);
    const bgp   = stage && $('.bgp', stage);
    const heroCopy = $('#heroCopy');
    const shade = stage && $('.shade', stage);
    if (!stage || !scene) return;

    /* Load reveal — simple opacity fade, no scale/translate */
    if (bgp) {
      gsap.fromTo(bgp, { opacity: 0 }, {
        opacity: 1,
        duration: 1.6,
        ease: 'power2.out',
      });
    }

    /* Hero Typography Staggered Fade-Up */
    if (heroCopy) {
      gsap.fromTo($$('.ln', heroCopy), {
        opacity: 0,
        y: 28,
      }, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        delay: 0.2,
        ease: 'power3.out',
      });
    }

    /* NOTE: No scroll transform on bgp — .stage is position:sticky so the
       image is already fixed to the viewport. Any translateY on scroll
       just breaks the illusion. Shade + copy fade-out handle scroll feel. */

    /* Fade shade in during scroll */
    if (shade) {
      gsap.to(shade, {
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.valley',
          start: '80vh top',
          end: '200vh top',
          scrub: 0.6,
        },
      });
    }

    /* Hero copy fades out */
    if (heroCopy) {
      gsap.to(heroCopy, {
        opacity: 0,
        y: -60,
        ease: 'power2.in',
        scrollTrigger: {
          trigger: '.valley',
          start: '50vh top',
          end: '160vh top',
          scrub: 0.5,
        },
      });
    }

    /* Interactive Hotspot Pin clicks */
    $$('.pin').forEach(pin => {
      pin.addEventListener('click', () => {
        const place = pin.dataset.place;
        const info = {
          muj: 'MUJ Jaipur — Manipal University Jaipur, B.Tech in Data Science (2022–2026). 7.25 CGPA.',
          deepija: 'Deepija Telecom — Software Developer Intern, Hyderabad (2026). GenAI CRM workflow automation.',
          mentara: 'Mentara AI — Autonomous AI Search Engine with <500ms latency, RAG & live web search.',
          invu: 'Invu.ai — Voice AI Interview Preparation platform with Vapi.ai acoustic streaming.',
        };
        if (info[place]) {
          pin.style.transform = 'translate(-50%, -100%) scale(1.15)';
          setTimeout(() => pin.style.transform = '', 350);
        }
      });
    });

  }

  /* ================================================================
     2 · STORY WORD SCRUBBING & ANNOTATIONS
     ================================================================ */
  function initStory() {
    const tell = $('#storyTell');
    if (!tell) return;

    const words = $$('.w', tell);
    if (!words.length) return;

    /* Sticky section scroll scrubbing */
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.story',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
      },
    });

    /* Stagger word opacity reveals */
    words.forEach((w, i) => {
      tl.to(w, {
        opacity: 1,
        duration: 1,
        ease: 'none',
        onStart: () => w.classList.add('lit'),
        onReverseComplete: () => w.classList.remove('lit'),
      }, i * 0.6);

      /* Activate highlighter brushes when word becomes visible */
      if (w.classList.contains('hl')) {
        tl.call(() => w.classList.add('on'), null, i * 0.6 + 0.4);
      }

      /* Trigger animated red oval SVG */
      if (w.classList.contains('annot-oval')) {
        tl.call(() => w.classList.add('on'), null, i * 0.6 + 0.3);
      }
    });

    /* Sticky notes entrance */
    const stickies = $$('.sticky');
    stickies.forEach((s, i) => {
      ScrollTrigger.create({
        trigger: '.story',
        start: `${15 + i * 12}% top`,
        onEnter: () => s.classList.add('in'),
        onLeaveBack: () => s.classList.remove('in'),
      });
    });

    /* Move hint */
    const moveHint = $('.move-hint');
    if (moveHint) {
      ScrollTrigger.create({
        trigger: '.story',
        start: '50% top',
        onEnter: () => moveHint.classList.add('in'),
        onLeaveBack: () => moveHint.classList.remove('in'),
      });
    }

    /* "Shake notes more :)" interactive button */
    const shakeBtn = $('#shakeNotesBtn');
    if (shakeBtn) {
      shakeBtn.addEventListener('click', () => {
        stickies.forEach(s => s.classList.add('shaking'));
        setTimeout(() => {
          stickies.forEach(s => s.classList.remove('shaking'));
        }, 1200);
      });
    }

    /* Make sticky notes draggable */
    stickies.forEach(initDraggable);
  }

  /* ================================================================
     3 · JOURNEY MAP
     ================================================================ */
  function initJourney() {
    const section = $('.journey');
    const jtrack = section && $('.j-track', section);
    if (!section || !jtrack) return;

    const markers = $$('.mk', section);
    const jcard = $('#jcard');
    const compass = $('#compass');
    const jtl = $('#jtl');
    const journeyPath = $('#journeyPath');

    /* Journey data for Aaryan Srivastava */
    const stops = [
      { name: 'Lucknow Public School', date: '2021', idx: '01 / 08', title: 'The starting spark.', txt: 'Senior Secondary CBSE examination. Discovered Python, algorithmic thinking, and computer science fundamentals.', stats: [{ v: 'CBSE', l: 'Board' }, { v: '2021', l: 'Foundation' }], color: '#FF6B4A' },
      { name: 'Manipal Univ Jaipur', date: '2022', idx: '02 / 08', title: 'B.Tech in Data Science.', txt: 'Began deep dive into neural networks, statistical modeling, probability, and modern software architectures. 7.25/10 CGPA.', stats: [{ v: '4 Years', l: 'B.Tech' }, { v: '7.25', l: 'CGPA' }], color: '#2F7FD8' },
      { name: 'IDEA2IPR Innovation', date: '2023', idx: '03 / 08', title: 'Top 20 Finalist.', txt: 'Ranked among the Top 20 teams nationwide in the prestigious IDEA2IPR Innovation Competition for novel intellectual property solutions.', stats: [{ v: 'Top 20', l: 'National' }, { v: '2023', l: 'Innovation' }], color: '#FFD23F' },
      { name: 'Oracle Cloud OCI', date: '2024', idx: '04 / 08', title: 'Oracle GenAI Certified.', txt: 'Earned the official Oracle Cloud Certified Generative AI Professional certification. Specialized in enterprise LLM deployment, OCI AI, and prompt pipelines.', stats: [{ v: 'Oracle', l: 'Certified' }, { v: 'GenAI', l: 'Professional' }], color: '#E2231A' },
      { name: 'Mentara Engine', date: '2025', idx: '05 / 08', title: 'Autonomous AI Search.', txt: 'Engineered an AI-driven conversational search engine with Next.js, Inngest, Supabase, Brave Search API, and RAG. Sub-500ms latency, +45% query accuracy.', stats: [{ v: '<500ms', l: 'Latency' }, { v: '+45%', l: 'Accuracy ↑' }], color: '#4F9E4A' },
      { name: 'Invu.ai Platform', date: '2025', idx: '06 / 08', title: 'Fluent Voice Interviewer.', txt: 'Integrated Vapi.ai acoustic streaming voice model for real-time interview simulations with OpenRouter LLMs. Increased candidate readiness scores by 40%.', stats: [{ v: '+60%', l: 'Realism ↑' }, { v: '+40%', l: 'Readiness ↑' }], color: '#B7A2FF' },
      { name: 'EnerSight Pipeline', date: '2025', idx: '07 / 08', title: 'Energy & Anomaly ML.', txt: 'End-to-end ML & ETL pipeline for large-scale energy time-series. XGBoost/LightGBM forecasting, Isolation Forest anomaly detection, and SHAP explainability.', stats: [{ v: '99.2%', l: 'Forecasting' }, { v: 'SHAP', l: 'Explainable' }], color: '#3B82F6' },
      { name: 'Deepija Telecom', date: '2026', idx: '08 / 08', title: 'Software Developer Intern.', txt: 'Hyderabad, India. Developed GenAI CRM automation to reduce manual queries by 30%. Architected automated reporting pipelines with 45% delivery efficiency.', stats: [{ v: '30%', l: 'Query ↓' }, { v: '+45%', l: 'Reports ↑' }], color: '#FF6B4A' },
    ];

    /* SVG path animation */
    let pathLength = 0;
    if (journeyPath) {
      pathLength = journeyPath.getTotalLength();
      journeyPath.style.strokeDasharray = pathLength;
      journeyPath.style.strokeDashoffset = pathLength;
    }

    let activeIdx = -1;

    ScrollTrigger.create({
      trigger: jtrack,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.4,
      onUpdate: (self) => {
        const p = self.progress;
        const idx = Math.min(stops.length - 1, Math.floor(p * stops.length));

        /* Draw path */
        if (journeyPath) {
          journeyPath.style.strokeDashoffset = pathLength * (1 - p);
        }

        /* Show/reveal markers */
        markers.forEach((mk, i) => {
          if (i <= idx) {
            mk.classList.add('seen');
          } else {
            mk.classList.remove('seen');
          }
          mk.classList.toggle('on', i === idx);
        });

        /* Update journey card */
        if (idx !== activeIdx && stops[idx]) {
          activeIdx = idx;
          updateJourneyCard(stops[idx]);
          if (jcard) jcard.classList.add('in');
        }

        /* Timeline dots */
        if (jtl) {
          $$('.dot-btn', jtl).forEach((btn, i) => {
            btn.classList.toggle('done', i < idx);
            btn.classList.toggle('on', i === idx);
          });
        }

        /* Compass show */
        if (compass) {
          compass.classList.toggle('in', p > 0.05);
        }
      },
    });

    /* Timeline dot clicks */
    if (jtl) {
      $$('.dot-btn', jtl).forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.idx);
          if (!isNaN(idx) && idx < stops.length) {
            const progress = idx / stops.length;
            const scrollTo = jtrack.offsetTop + (jtrack.offsetHeight * progress);
            gsap.to(window, { scrollTo: scrollTo, duration: 1.2, ease: 'power2.inOut' });
          }
        });
      });
    }

    function updateJourneyCard(stop) {
      const jcName = $('#jcName');
      const jcDate = $('#jcDate');
      const jcIdx = $('#jcIdx');
      const jcTitle = $('#jcTitle');
      const jcTxt = $('#jcTxt');
      const jcStats = $('#jcStats');
      const jcTop = jcard && $('.jc-top', jcard);

      if (jcName) jcName.textContent = stop.name;
      if (jcDate) jcDate.textContent = stop.date;
      if (jcIdx) jcIdx.textContent = stop.idx;
      if (jcTitle) jcTitle.textContent = stop.title;
      if (jcTxt) jcTxt.textContent = stop.txt;
      if (jcTop) jcTop.style.setProperty('--c', stop.color);
      if (jcStats) {
        jcStats.innerHTML = stop.stats.map(s =>
          `<li><b style="color:${stop.color}">${s.v}</b><span>${s.l}</span></li>`
        ).join('');
      }
    }
  }

  /* ================================================================
     4 · SELECTED WORK (3D BOX & TABS)
     ================================================================ */
  function initWork() {
    const boxTrack = $('.box-track');
    const boxFit = $('#boxFit');
    const workCards = $('#workCards');
    const boxInfo = $('#boxInfo');
    const boxStage = $('.box-stage');
    if (!boxTrack || !workCards) return;

    const cards = $$('.wk', workCards);
    const tabs = $$('.tab-btn', $('#wkTabs'));

    /* Scroll-driven card fan out */
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: boxTrack,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onEnter: () => boxStage && boxStage.classList.add('open'),
        onLeaveBack: () => boxStage && boxStage.classList.remove('open'),
      },
    });

    tl.fromTo(workCards, {
      rotateX: 35,
      rotateZ: -8,
      scale: 0.8,
      y: 120,
    }, {
      rotateX: 0,
      rotateZ: 0,
      scale: 1,
      y: 0,
      duration: 1,
      ease: 'none',
    });

    if (boxInfo) {
      tl.call(() => boxInfo.classList.add('in'), null, 0.4);
    }

    cards.forEach((card, i) => {
      tl.fromTo(card, {
        y: 60 + i * 20,
        opacity: 0.5,
        rotateZ: -5 + i * 3,
      }, {
        y: 0,
        opacity: 1,
        rotateZ: 0,
        duration: 0.6,
        ease: 'power2.out',
      }, 0.15 + i * 0.12);

      /* Clicking card opens case study */
      card.addEventListener('click', () => {
        if (window.openCaseStudy) window.openCaseStudy(i);
      });
    });

    /* Tab switcher sync */
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('on'));
        tab.classList.add('on');
        cards.forEach((c, i) => {
          c.classList.toggle('focused', i === idx);
        });
      });
      tab.addEventListener('mouseenter', () => {
        cards.forEach((c, i) => {
          c.classList.toggle('focused', i === idx);
        });
      });
    });
  }

  /* ================================================================
     4B · BRANDS & WEBSITES CAROUSEL
     ================================================================ */
  function initCarousel() {
    const track = $('#caroTrack');
    const prev = $('#caroPrev');
    const next = $('#caroNext');
    if (!track) return;

    if (prev) {
      prev.addEventListener('click', () => {
        track.scrollBy({ left: -380, behavior: 'smooth' });
      });
    }
    if (next) {
      next.addEventListener('click', () => {
        track.scrollBy({ left: 380, behavior: 'smooth' });
      });
    }

    let isDown = false;
    let startX, scrollLeft;

    track.addEventListener('mousedown', (e) => {
      isDown = true;
      track.classList.add('grabbing');
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    track.addEventListener('mouseleave', () => {
      isDown = false;
      track.classList.remove('grabbing');
    });
    track.addEventListener('mouseup', () => {
      isDown = false;
      track.classList.remove('grabbing');
    });
    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk;
    });
  }

  /* ================================================================
     5 · PROCESS WAVE
     ================================================================ */
  function initProcess() {
    const procFill = $('#procFill');
    const pnodes = $$('.pnode');
    if (!procFill) return;

    const pathLen = procFill.getTotalLength();
    procFill.style.strokeDasharray = pathLen;
    procFill.style.strokeDashoffset = pathLen;

    gsap.to(procFill, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '.process',
        start: 'top 60%',
        end: 'bottom 70%',
        scrub: 0.3,
      },
    });

    pnodes.forEach((node, i) => {
      ScrollTrigger.create({
        trigger: '.process',
        start: `${25 + i * 10}% 70%`,
        onEnter: () => node.classList.add('in'),
        onLeaveBack: () => node.classList.remove('in'),
      });
    });
  }

  /* ================================================================
     6 · MENTARA & ROLES
     ================================================================ */
  function initLastLook() {
    const llTell = $('#llTell');
    if (llTell) {
      const words = $$('.w', llTell);
      const tl = gsap.timeline({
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

    const roles = $('#llRoles');
    if (roles) {
      ScrollTrigger.create({
        trigger: roles,
        start: 'top 75%',
        onEnter: () => roles.classList.add('in'),
        onLeaveBack: () => roles.classList.remove('in'),
      });
    }

    /* Counter animation */
    const counters = $$('.counter');
    counters.forEach(el => {
      const target = parseInt(el.dataset.target) || 0;
      ScrollTrigger.create({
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
    });
  }

  /* ================================================================
     6B · MY STACK GIFT BOX EXPLOSION
     ================================================================ */
  function initGiftBox() {
    const arena = $('#giftArena');
    const btn = $('#unwrapBtn');
    const box = $('#giftBox');
    if (!arena || !btn) return;

    function unwrap() {
      if (arena.classList.contains('unwrapped')) return;

      box.classList.add('anticipate');

      setTimeout(() => {
        box.classList.remove('anticipate');
        arena.classList.add('unwrapped');
        btn.innerHTML = '<span>✨</span> Unwrapped!';
        btn.style.pointerEvents = 'none';

        const chips = $$('.tech-chip', arena);
        gsap.fromTo(chips, {
          scale: 0.1,
          y: 40,
          opacity: 0,
        }, {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.04,
          ease: 'back.out(1.8)',
        });
      }, 550);
    }

    btn.addEventListener('click', unwrap);
    box.addEventListener('click', unwrap);
  }

  /* ================================================================
     CASE STUDY EXPANSION MODAL
     ================================================================ */
  function initCaseStudyModal() {
    const modal = $('#caseStudyModal');
    const backBtn = $('#modalBackBtn');
    const titleEl = $('#modalTypewriterTitle');
    const metaEl = $('#modalMeta');
    const bodyEl = $('#modalBody');
    if (!modal) return;

    const caseData = [
      {
        tag: 'CASE STUDY',
        title: 'Mentara: The Autonomous RAG Engine',
        meta: 'Next.js · Inngest · Supabase · Brave Search API · RAG · May 2025',
        body: `
          <h4>The Problem & Architecture</h4>
          <p>Traditional search engines present users with pages of links, requiring manual filtering and reading. Conventional LLM wrappers either hallucinate or suffer from 3-5s response latency. Mentara was built to deliver verified, autonomous search answers in under 500 milliseconds.</p>
          <h4>Engineering Decisions</h4>
          <ul>
            <li><b>Streaming UI:</b> Next.js App Router streaming with edge functions for instantaneous first-token response.</li>
            <li><b>Asynchronous Background Pipelines:</b> Inngest workflow queues handling domain-specific knowledge ingestion and index updates.</li>
            <li><b>Real-Time Live Web Search:</b> Integrated Brave Search API for live web augmentation, preventing factual drift and increasing user session length by 25%.</li>
            <li><b>Accuracy:</b> Multi-turn contextual Q&A workflows achieving a 45% uplift in query resolution accuracy.</li>
          </ul>
        `
      },
      {
        tag: 'CASE STUDY',
        title: 'Invu.ai: Fluent Voice AI Interviewer',
        meta: 'Vapi.ai · OpenRouter · Next.js · Supabase · RAG · Feb 2025',
        body: `
          <h4>Simulating High-Stakes Technical Interviews</h4>
          <p>Mock interviews are expensive, stressful, and rarely accessible. Invu.ai conducts realistic, voice-based technical and behavioral interviews in real-time.</p>
          <h4>Key Breakthroughs</h4>
          <ul>
            <li><b>Fluent Voice Model:</b> Integrated Vapi.ai acoustic streaming with sub-second turnaround, elevating interview simulation realism by 60%.</li>
            <li><b>Contextual Q&A:</b> Dynamically adapts questions based on candidate responses using OpenRouter LLMs.</li>
            <li><b>Candidate Readiness:</b> Raised candidate performance and readiness scores by 40% in user testing cohorts.</li>
            <li><b>Cold Email RAG Outreach:</b> Generates personalized outreach tailored to CV and job requirements, improving recruiter response rates by 25%.</li>
          </ul>
        `
      },
      {
        tag: 'CASE STUDY',
        title: 'Deepija Telecom: Enterprise CRM Automation',
        meta: 'Software Developer Intern · Hyderabad, India · Jan 2026 – Jun 2026',
        body: `
          <h4>Streamlining Telecom Support Operations</h4>
          <p>Customer support teams faced backlogs of manual query classifications, delays in generating daily management reports, and repetitive tasks.</p>
          <h4>Impact & Metrics</h4>
          <ul>
            <li><b>30% Manual Query Reduction:</b> Developed GenAI-enabled CRM workflow automation that autonomously parses, tags, and resolves tier-1 tickets.</li>
            <li><b>45% Report Delivery Uplift:</b> Built a secure automated reporting pipeline with HTML-rich templates and Gmail App Password SMTP delivering AI insights with metadata.</li>
            <li><b>Production CI/CD:</b> Implemented Git-based CI/CD pipelines, container monitoring, and log analysis to eliminate manual operational overhead.</li>
          </ul>
        `
      },
      {
        tag: 'CASE STUDY',
        title: 'EnerSight: Energy Forecasting & Anomaly ML',
        meta: 'Python · SQL · XGBoost · LightGBM · Isolation Forest · SHAP · Power BI',
        body: `
          <h4>Predicting Energy Demands & Detecting Anomalies</h4>
          <p>Large-scale electrical grids require precise consumption forecasts and immediate outlier detection to prevent over-generation and equipment stress.</p>
          <h4>Methodology</h4>
          <ul>
            <li><b>Data Engineering:</b> Built an end-to-end ML & ETL pipeline with SQL data profiling, missing-value imputation, and statistical outlier filters.</li>
            <li><b>Dual-Model Forecasting:</b> Trained XGBoost and LightGBM models with lag and rolling-window feature engineering for 99.2% forecast fidelity.</li>
            <li><b>SHAP Explainability:</b> Paired Isolation Forest anomaly detection with SHAP force plots to explain exact anomaly drivers to grid engineers.</li>
            <li><b>Power BI Dashboard:</b> Integrated live forecasts, anomalies, and data health scores into operational Power BI views.</li>
          </ul>
        `
      },
      {
        tag: 'CREDENTIALS',
        title: 'Technical Mastery & Achievements',
        meta: 'Oracle Certified GenAI Professional · Top 20 IDEA2IPR Finalist · Coursera Advanced ML',
        body: `
          <h4>Credentials & Core Stack</h4>
          <p>Passionate about bridging modern GenAI frameworks with production software engineering.</p>
          <ul>
            <li><b>Oracle Cloud 2025 Certified Generative AI Professional:</b> Specialized in OCI Generative AI Service, LLM fine-tuning, vector databases, and enterprise deployments.</li>
            <li><b>Top 20 IDEA2IPR Innovation Competition:</b> Selected among top 20 teams nationwide for intellectual property and algorithm innovation.</li>
            <li><b>Full-Stack AI Toolkit:</b> LangChain, LangGraph, PyTorch, FastAPI, Next.js, Docker, Apache Kafka, Spark, and PostgreSQL.</li>
          </ul>
        `
      }
    ];

    window.openCaseStudy = function (idx) {
      const data = caseData[idx] || caseData[0];
      $('#modalTag').textContent = data.tag;
      metaEl.textContent = data.meta;
      bodyEl.innerHTML = data.body;
      modal.classList.add('open');

      titleEl.textContent = '';
      let charIdx = 0;
      const textToType = data.title;
      const typeInterval = setInterval(() => {
        if (charIdx < textToType.length) {
          titleEl.textContent += textToType[charIdx];
          charIdx++;
        } else {
          clearInterval(typeInterval);
        }
      }, 35);
    };

    backBtn.addEventListener('click', () => {
      modal.classList.remove('open');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        modal.classList.remove('open');
      }
    });
  }

  /* ================================================================
     7 · CORKBOARD DESK — DRAG
     ================================================================ */
  function initDesk() {
    const desk = $('#desk');
    if (!desk) return;

    const items = $$('.item', desk);
    items.forEach(initDraggable);

    items.forEach((item, i) => {
      gsap.fromTo(item, {
        opacity: 0,
        y: 30 + Math.random() * 20,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: i * 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: desk,
          start: 'top 80%',
          once: true,
        },
      });
    });
  }

  /* ================================================================
     8 · CONTACT & FOOTER
     ================================================================ */
  function initContact() {
    const contactTitle = $('.contact-title');
    if (contactTitle) {
      const lines = $$('.ln > span', contactTitle);
      lines.forEach((ln, i) => {
        gsap.fromTo(ln, {
          y: '110%',
        }, {
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact',
            start: 'top 70%',
            once: true,
          },
          delay: i * 0.12,
        });
      });
    }
  }

  /* ================================================================
     NAVIGATION SPY
     ================================================================ */
  function initNavSpy() {
    const nav = $('#mainNav');
    if (!nav) return;

    const ind = $('.ind', nav);
    const links = $$('a[data-section]', nav);
    const sections = ['home', 'journey', 'work', 'about', 'contact'];

    function updateNav(activeId) {
      links.forEach(a => {
        const isOn = a.dataset.section === activeId;
        a.classList.toggle('on', isOn);

        if (isOn && ind) {
          const rect = a.getBoundingClientRect();
          const navRect = nav.getBoundingClientRect();
          ind.style.width = rect.width + 'px';
          ind.style.transform = `translateX(${rect.left - navRect.left}px)`;
          ind.classList.add('on');
        }
      });
    }

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      ScrollTrigger.create({
        trigger: el,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => updateNav(id),
        onEnterBack: () => updateNav(id),
      });
    });

    requestAnimationFrame(() => updateNav('home'));
  }

  /* ================================================================
     THEME TOGGLE
     ================================================================ */
  function initTheme() {
    const btn = $('#themeToggle');
    if (!btn) return;

    let dark = false;

    btn.addEventListener('click', () => {
      dark = !dark;
      document.body.classList.toggle('dark-mode', dark);

      btn.innerHTML = dark
        ? '<span>☀️</span> Day'
        : '<span>🌙</span> Night';

      const root = document.documentElement;
      if (dark) {
        root.style.setProperty('--paper', '#1a1a2e');
        root.style.setProperty('--paper-2', '#16213e');
        root.style.setProperty('--ink', '#e8e8e8');
        root.style.setProperty('--ink-2', '#9ca3af');
        root.style.setProperty('--card', '#22304a');
        root.style.setProperty('--line', 'rgba(255,255,255,0.1)');
      } else {
        root.style.removeProperty('--paper');
        root.style.removeProperty('--paper-2');
        root.style.removeProperty('--ink');
        root.style.removeProperty('--ink-2');
        root.style.removeProperty('--card');
        root.style.removeProperty('--line');
      }
    });
  }

  /* ================================================================
     KEYBOARD SHORTCUTS (Supports 1-5 and M, G, L, P, R)
     ================================================================ */
  function initKeyboard() {
    const keyMap = {
      Digit1: { url: 'mailto:aaryan.srivas@gmail.com', key: '1 · M', tile: '.key-red', index: 1 },
      Numpad1: { url: 'mailto:aaryan.srivas@gmail.com', key: '1 · M', tile: '.key-red', index: 1 },
      KeyM: { url: 'mailto:aaryan.srivas@gmail.com', key: '1 · M', tile: '.key-red', index: 1 },

      Digit2: { url: 'https://github.com', key: '2 · G', tile: '.key-dark', index: 2 },
      Numpad2: { url: 'https://github.com', key: '2 · G', tile: '.key-dark', index: 2 },
      KeyG: { url: 'https://github.com', key: '2 · G', tile: '.key-dark', index: 2 },

      Digit3: { url: 'https://linkedin.com', key: '3 · L', tile: '.key-blue', index: 3 },
      Numpad3: { url: 'https://linkedin.com', key: '3 · L', tile: '.key-blue', index: 3 },
      KeyL: { url: 'https://linkedin.com', key: '3 · L', tile: '.key-blue', index: 3 },

      Digit4: { url: 'tel:+919335869895', key: '4 · P', tile: '.key-green', index: 4 },
      Numpad4: { url: 'tel:+919335869895', key: '4 · P', tile: '.key-green', index: 4 },
      KeyP: { url: 'tel:+919335869895', key: '4 · P', tile: '.key-green', index: 4 },

      Digit5: { url: 'Aaryan_Srivastava_Schineder.pdf', key: '5 · R', tile: '.key-yellow', index: 5 },
      Numpad5: { url: 'Aaryan_Srivastava_Schineder.pdf', key: '5 · R', tile: '.key-yellow', index: 5 },
      KeyR: { url: 'Aaryan_Srivastava_Schineder.pdf', key: '5 · R', tile: '.key-yellow', index: 5 },
    };

    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;

      const mapping = keyMap[e.code];
      if (!mapping) return;

      e.preventDefault();

      const kbd = $(`kbd:nth-child(${mapping.index})`, $('.keys'));
      if (kbd) {
        kbd.style.transform = 'translateY(-3px) scale(1.15)';
        kbd.style.background = 'rgba(19,35,58,0.25)';
        setTimeout(() => {
          kbd.style.transform = '';
          kbd.style.background = '';
        }, 300);
      }

      /* Depress the 3D mechanical tile downward by 6px */
      const tile = $(mapping.tile);
      if (tile) {
        tile.classList.add('pressed');
        setTimeout(() => tile.classList.remove('pressed'), 250);
      }

      if (mapping.url) {
        window.open(mapping.url, '_blank');
      }
    });
  }

  /* ================================================================
     GENERIC SCROLL REVEALS
     ================================================================ */
  function initReveals() {
    $$('.reveal').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => el.classList.add('in'),
        onLeaveBack: () => el.classList.remove('in'),
      });
    });

    $$('.sec-head').forEach(head => {
      gsap.fromTo(head, {
        opacity: 0,
        y: 40,
      }, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: head,
          start: 'top 85%',
          once: true,
        },
      });
    });
  }

  /* ================================================================
     DRAGGABLE UTILITY (Mouse & Touch Pointer)
     ================================================================ */
  let maxZ = 20;
  function initDraggable(el) {
    let isDragging = false;
    let startX = 0, startY = 0, origX = 0, origY = 0;

    function onPointerDown(e) {
      if (e.button && e.button !== 0) return;
      isDragging = true;
      el.classList.add('drag');
      el.style.zIndex = ++maxZ;

      startX = e.clientX || (e.touches && e.touches[0].clientX);
      startY = e.clientY || (e.touches && e.touches[0].clientY);

      const style = window.getComputedStyle(el);
      const matrix = new DOMMatrix(style.transform);
      origX = matrix.m41 || 0;
      origY = matrix.m42 || 0;

      document.addEventListener('pointermove', onPointerMove);
      document.addEventListener('pointerup', onPointerUp);
      e.preventDefault();
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      const cx = e.clientX || (e.touches && e.touches[0].clientX);
      const cy = e.clientY || (e.touches && e.touches[0].clientY);
      const dx = cx - startX;
      const dy = cy - startY;

      el.style.transform = `translate(${origX + dx}px, ${origY + dy}px) rotate(${dx * 0.04}deg)`;
    }

    function onPointerUp() {
      isDragging = false;
      el.classList.remove('drag');
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerup', onPointerUp);
    }

    el.addEventListener('pointerdown', onPointerDown);
  }

})();
