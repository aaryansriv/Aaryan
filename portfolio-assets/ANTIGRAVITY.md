# Aaryan — cinematic rooftop portfolio

Implement an immersive portfolio using the supplied artwork. Inspect the existing repository first and preserve its conventions. For a new project use Next.js, TypeScript, Tailwind CSS and GSAP ScrollTrigger.

## Assets
Copy portfolio-assets/*.webp into public/portfolio/. hero.webp is the approved complete scene (1839 × 855). pizza.webp, dumbbell.webp, ps5.webp and workspace.webp are standalone RGBA illustrations for detail cards, not registered scene layers. optional-dog.webp is optional; omit by default. foreground-draft.webp is an approximate full-canvas foreground mask, not a finished clean cutout. Do not animate it over the intact hero: duplicated objects would ghost. Inspect alpha edges before use.

## Phase 1: cinematic scroll
- Create a 220svh scroll section containing a sticky 100svh viewport with overflow hidden. Use GSAP ScrollTrigger with start 'top top', end 'bottom bottom', scrub 0.8. Scale the hero from 1 to 1.12, origin 55% 48%, and translate yPercent from 0 to -2 only if overscan prevents exposed edges.
- Fade the headline and hotspots while moving the headline upward over the first 35% of progress. Disable pointer events and keyboard tab stops on hidden hotspots. Keep navigation fixed outside the transformed scene.
- Suggested headline: Building intelligence, one system at a time. Subtitle: Aaryan Srivastava — Gen AI, Data & Cloud. Place in the upper middle sky with sufficient contrast. Preserve the warm dusk palette and clear sky; no snowfall by default.
- Fixed glass bottom navigation: Home, Journey, Projects, About, Contact, Resume. Use real links only.
- Use a shared image-coordinate wrapper sized to max(viewport width, viewport height × 1839/855), with height derived from its aspect ratio. Center and clip it. Position hotspots in percentages of this wrapper, not the viewport. Animate the wrapper so hotspots stay attached.

| Hotspot | x% | y% | Opens |
|---|---:|---:|---|
| Deepija | 32 | 27 | Internship |
| Manipal University Jaipur | 86 | 46 | Education |
| Person | 20 | 53 | About |
| Laptop | 50 | 76 | Projects |
| Books | 54 | 85 | Gen AI, Data, Cloud skills |
| Pizza | 44 | 88 | Food hobby |
| PS5 | 70 | 77 | Gaming |
| Dumbbell | 81 | 92 | Fitness |

Coordinates are estimates: visually verify. Use accessible buttons and detail panels, Escape to close and restore focus. Do not invent dates, achievements, or project details.

## Phase 2: true multilayer parallax
The approved hero is flattened. Before independent layer motion, create registered clean plates at the same 1839 × 855 canvas size: sky, distant city/hills, Deepija and Manipal buildings, rooftop architecture, foreground person/furniture/objects. Remove nearer objects from underlying plates and reconstruct occluded regions. Keep alpha on upper layers, consistent perspective and lighting, and 10–15% overscan. The draft mask is only a starting point. Do not substitute standalone object art for registered plates. Until clean plates exist, retain Phase 1.

After verifying clean plates, stack absolute inset-0 layers in the shared wrapper. Animate common parent zoom plus relative translations: sky 0–3px, city 0–8px, buildings 0–14px, rooftop 0–22px, foreground 0–32px. Tune direction and overscan visually. Attach hotspots to their own layers. Check for holes, ghosting and sliding shadows.

## Ambient effects
Optional CSS/SVG coffee steam, warm fairy-light flicker and fireplace glow. No autoplay audio. Use transforms and opacity rather than layout animation. Respect prefers-reduced-motion: disable scrub, zoom and ambient motion, and provide normal scrolling and accessible content.

## Responsive and performance
Preload only the optimized hero; lazy-load detail illustrations. On mobile use a stable crop with alternate accessible Journey and Projects links, since both buildings may not fit. Avoid horizontal overflow. Clean up GSAP timelines on unmount; use matchMedia. Test 390×844, 768×1024, 1440×900 and 1920×1080, keyboard navigation, contrast, reduced motion, and no exposed edges.

## Deliverables
Implement reusable HeroScene, SceneHotspot, DetailPanel and FloatingNav components and data-driven hotspot configuration. Report changed files, tests and remaining asset gaps. Do not claim true multilayer parallax until clean plates are produced and verified.
