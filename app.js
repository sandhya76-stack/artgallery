/* =========================================================
   Nikitha Jana — Digital Museum & Sculpture Portfolio
   Curated Archive Data & Accessible Interactive Modules
   ========================================================= */

const ARTWORKS = [
  {
    id: 'space-between-wounds',
    title: 'The space between wounds',
    category: 'biomaterials',
    categoryLabel: 'Biomaterials',
    year: 2026,
    medium: 'Backlit SCOBY leather',
    dimensions: '40 × 40 cm',
    image: 'assets/images/space-between-wounds.webp',
    featured: true,
    heroSlot: 1,
    heroShort: 'SCOBY',
    description:
      'Cultivated kombucha biofilm (SCOBY) illuminated from behind as a translucent, wound-like membrane—exploring vulnerability, tissue memory, and the quiet resilience of organic skin surrogates.',
  },
  {
    id: 'signals-from-living',
    title: 'Signals from the living',
    category: 'biomaterials',
    categoryLabel: 'Biomaterials',
    year: 2026,
    medium: 'Instant henna on SCOBY leather',
    dimensions: '40 × 40 cm',
    image: 'assets/images/signals-from-living.webp',
    featured: true,
    heroSlot: 3,
    heroShort: 'Henna',
    description:
      'Waveforms, pulse markings, and ritual diagrams etched with instant henna onto a circular backlit cellulose membrane—translating unspoken biological signals into radiant warm amber.',
    plates: [
      { src: 'assets/images/signals-from-living.webp', label: 'Lit installation view' },
      { src: 'assets/images/scoby-signal-detail.webp', label: 'Diagram detail' },
      { src: 'assets/images/scoby-wave-detail.webp', label: 'Waveform detail' },
    ],
  },
  {
    id: 'anatomy-introspection',
    title: 'Anatomy of Introspection',
    category: 'sculpture',
    categoryLabel: 'Sculpture & Relief',
    year: 2026,
    medium: 'Dental POP sculptural relief',
    dimensions: '30 × 42 cm',
    image: 'assets/images/anatomy-introspection.webp',
    landscape: true,
    featured: true,
    heroSlot: 2,
    heroShort: 'Relief',
    description:
      'Crabs have teeth in their stomach and specialized tools to clean their oral cavity. Drawn to this unusual biology, Nikitha frames the gut as a metaphor for the inner self—where the act of cleaning becomes a quiet reflection on processing, letting go, and caring for what exists beneath the surface.',
    plates: [
      { src: 'assets/images/anatomy-introspection.webp', label: 'Front relief view' },
      { src: 'assets/images/anatomy-introspection-detail.webp', label: 'Raking light detail' },
    ],
  },
  {
    id: 'metamorphosis',
    title: 'Metamorphosis',
    category: 'sculpture',
    categoryLabel: 'Sculpture & Relief',
    year: 2025,
    medium: 'Paper mâché sculpture',
    dimensions: '1 × 2 ft',
    location: 'Recognised by Karnataka Shilpakala Academy, BLR',
    image: 'assets/images/metamorphosis-sculpture.webp',
    contain: true,
    featured: true,
    description:
      'A sculptural beetle housing a contemplative human visage within its carapace—bridging entomology, transformation, and quiet introspection. Recognised by the Karnataka Shilpakala Academy, Bangalore.',
    plates: [
      { src: 'assets/images/metamorphosis-sculpture.webp', label: 'Final sculpture' },
      { src: 'assets/images/metamorphosis-process-2.webp', label: 'Sculpting form' },
      { src: 'assets/images/metamorphosis-process-1.webp', label: 'Armature build' },
    ],
  },
  {
    id: 'labyrinth-of-instinct',
    title: 'Labyrinth of instinct',
    category: 'biomaterials',
    categoryLabel: 'Biomaterials',
    year: 2026,
    medium: 'Instant henna on SCOBY leather',
    dimensions: '21 × 30 cm',
    image: 'assets/images/labyrinth-of-instinct.webp',
    contain: true,
    description:
      'Playing on the idea of trusting your gut, this piece draws inner anatomy onto a living microbial "skin," connecting raw intuition and digestion with the ritual feeling of body art.',
  },
  {
    id: 'vein-of-thought',
    title: 'A vein of thought',
    category: 'biomaterials',
    categoryLabel: 'Biomaterials',
    year: 2026,
    medium: 'Instant henna on SCOBY leather',
    dimensions: '21 × 30 cm',
    image: 'assets/images/vein-of-thought.webp',
    contain: true,
    description:
      'Inspired by the carotid pulse that carries blood to the brain, this work mixes vascular systems with natural symmetry. The textured cellulose evokes an ancient anatomical sketch brought to life.',
  },
  {
    id: 'gilded-eye',
    title: 'Gilded Gaze',
    category: 'paintings',
    categoryLabel: 'Paintings & Portraits',
    year: 2025,
    medium: 'Polychrome pencils on paper',
    dimensions: 'Studio study',
    image: 'assets/images/gilded-eye.webp',
    featured: true,
    description:
      'Hyper-detailed polychrome pencil composition juxtaposing molten bronze-gold contours across the hand and an alert eye—exploring tactility, gaze, and surface illusion.',
  },
  {
    id: 'triptych-coexistence',
    title: 'Triptych of Co-Existence',
    category: 'murals',
    categoryLabel: 'Murals & Sound',
    year: 2025,
    medium: 'Contemporary Madhubani · Acrylics on canvas',
    dimensions: '15 × 15 ft',
    location: 'Bosch E3, Electronic City, Bangalore',
    image: 'assets/images/madhubani-triptych.webp',
    featured: true,
    description:
      'A monumental three-panel contemporary Madhubani commission celebrating harmony between urban architecture, flora, fauna, and community life—installed across three stories at Bosch E3.',
    plates: [
      { src: 'assets/images/madhubani-triptych.webp', label: 'Installed triptych' },
      { src: 'assets/images/madhubani-study-center.webp', label: 'Monochrome line study' },
      { src: 'assets/images/process-mural-1.webp', label: 'Studio execution' },
    ],
  },
  {
    id: 'outgrowth',
    title: 'Outgrowth',
    category: 'paintings',
    categoryLabel: 'Paintings & Portraits',
    year: 2026,
    medium: 'Polychromos pencil & acrylic on canvas',
    dimensions: '42 × 60 cm',
    image: 'assets/images/outgrowth.webp',
    featured: true,
    description:
      'A crimson-washed anatomical figure folded around an open book-like ribcage—tracing how internal memory and emotion distort bodily proportion and posture.',
  },
  {
    id: 'autology-dental-arch',
    title: 'Autology of Dental arch',
    category: 'paintings',
    categoryLabel: 'Paintings & Portraits',
    year: 2026,
    medium: 'Polychromos pencil & acrylic on canvas',
    dimensions: '42 × 60 cm',
    image: 'assets/images/autology-dental-arch.webp',
    description:
      'An intimate pairing of dental arches, spine, and daily self-care rituals—turning routine bodily maintenance into a meditative study of interior architecture.',
  },
  {
    id: 'live-scoby-latex',
    title: 'Live Scoby on latex',
    category: 'biomaterials',
    categoryLabel: 'Biomaterials',
    year: 2026,
    medium: 'Live SCOBY biofilm on latex',
    dimensions: '15 × 21 cm',
    image: 'assets/images/live-scoby-latex-2.webp',
    contain: true,
    description:
      'Framed experimental studies allowing wet, living SCOBY membrane to cure, drape, and oxidize naturally against stretched latex skins.',
    plates: [
      { src: 'assets/images/live-scoby-latex-2.webp', label: 'Suspended drape study' },
      { src: 'assets/images/live-scoby-latex-1.webp', label: 'Framed amber study' },
    ],
  },
  {
    id: 'frequency-of-cut',
    title: 'The frequency of a cut',
    category: 'murals',
    categoryLabel: 'Murals & Sound',
    year: 2026,
    medium: 'Sound installation · Analogue synthesizer',
    dimensions: '21 × 30 cm',
    image: 'assets/images/frequency-of-cut-install.webp',
    landscape: true,
    description:
      'An interactive sound installation pairing a surgical tray of incised SCOBY tissue with contact electrodes and an analogue synthesizer—giving tactile incision an audible frequency.',
    plates: [
      { src: 'assets/images/frequency-of-cut-install.webp', label: 'Full installation layout' },
      { src: 'assets/images/frequency-of-cut-closeup.webp', label: 'Close-up membrane tray' },
    ],
  },
  {
    id: 'oil-gentleman',
    title: 'Classical Portrait Study',
    category: 'paintings',
    categoryLabel: 'Paintings & Portraits',
    year: 2024,
    medium: 'Oil on canvas',
    dimensions: 'Academic study',
    image: 'assets/images/oil-gentleman.webp',
    description:
      'Warm chiaroscuro oil study exploring classical tonal modeling, period costume, and muted umber grounds reminiscent of old-master portraiture.',
  },
  {
    id: 'pomegranate-still-life',
    title: 'Pomegranate Still Life',
    category: 'paintings',
    categoryLabel: 'Paintings & Portraits',
    year: 2024,
    medium: 'Oil on canvas',
    dimensions: 'Academic study',
    image: 'assets/images/pomegranate-final.webp',
    description:
      'Rich glazed still life built progressively from yellow-ochre underpainting to deep crimson reflections against cool slate drapery.',
    plates: [
      { src: 'assets/images/pomegranate-final.webp', label: 'Final glazed painting' },
      { src: 'assets/images/pomegranate-step2.webp', label: 'Mid-tone layer' },
      { src: 'assets/images/pomegranate-step1.webp', label: 'Ochre underpainting' },
    ],
  },
  {
    id: 'crow-botanical',
    title: 'Crow & Botanical Study',
    category: 'paintings',
    categoryLabel: 'Paintings & Portraits',
    year: 2025,
    medium: 'Acrylic & ink illustration',
    dimensions: 'Editorial cover artwork',
    image: 'assets/images/crow-botanical.webp',
    description:
      'Luminous marigold-ochre folk illustration pairing a watchful crow with swimming crimson fish and curling foliage motifs.',
  },
  {
    id: 'live-study-figure',
    title: 'Live Figure Study in Teal & Ochre',
    category: 'paintings',
    categoryLabel: 'Paintings & Portraits',
    year: 2024,
    medium: 'Acrylic & oil on paper · Live study',
    dimensions: 'A1 size',
    image: 'assets/images/live-study-3.webp',
    description:
      'Observational A1 live model painting balancing draped teal textiles against warm ochre planes and sculptural seated posture.',
    plates: [
      { src: 'assets/images/live-study-3.webp', label: 'Live study (seated)' },
      { src: 'assets/images/live-study-1.webp', label: 'Studio easel study' },
      { src: 'assets/images/live-study-2.webp', label: 'Monochrome charcoal study' },
    ],
  },
  {
    id: 'acrylic-seated',
    title: 'Seated Woman in Yellow',
    category: 'paintings',
    categoryLabel: 'Paintings & Portraits',
    year: 2024,
    medium: 'Acrylic on paper',
    dimensions: 'Studio painting',
    image: 'assets/images/acrylic-seated.webp',
    description:
      'Vibrant figurative composition contrasting luminous saffron fabric against muted violet drapery and earthen terracotta pottery.',
  },
  {
    id: 'blueprints-of-nature',
    title: 'Blueprints of Nature',
    category: 'murals',
    categoryLabel: 'Murals & Sound',
    year: 2025,
    medium: 'Acrylics on wall',
    dimensions: '7 × 10 ft',
    location: 'Sumadhura Capitol Towers, Kadugodi, Bangalore',
    image: 'assets/images/flamingo-mural-room.webp',
    landscape: true,
    description:
      'Guided by the flamingo’s efficient and instinctive craftsmanship in building nests, this mural echoes the structural precision of contemporary architecture and living interiors.',
    plates: [
      { src: 'assets/images/flamingo-mural-room.webp', label: 'Installed lounge view' },
      { src: 'assets/images/flamingo-mural-wide.webp', label: 'Wide mural elevation' },
      { src: 'assets/images/process-mural-2.webp', label: 'On-site painting process' },
    ],
  },
  {
    id: 'bapu-bommalu',
    title: 'Re-enacting Bapu Bommalu',
    category: 'murals',
    categoryLabel: 'Murals & Sound',
    year: 2025,
    medium: 'Acrylics on wall',
    dimensions: '6 × 6 ft',
    location: 'MRG Bliss, Singasandra, Bangalore',
    image: 'assets/images/bapu-bommalu.webp',
    description:
      'A joyful wall mural reimagining the iconic Bapu Bommalu visual vocabulary with expressive linework and radiant celebratory colour.',
    plates: [
      { src: 'assets/images/bapu-bommalu.webp', label: 'Full composition' },
      { src: 'assets/images/bapu-detail-1.webp', label: 'Central figures detail' },
      { src: 'assets/images/bapu-detail-2.webp', label: 'Portrait close-up' },
    ],
  },
  {
    id: 'graphite-portrait-a3',
    title: 'Portrait Study — A3 Graphite',
    category: 'drawings',
    categoryLabel: 'Drawings & Anatomy',
    year: 2024,
    medium: 'Graphite on paper',
    dimensions: 'A3 size',
    image: 'assets/images/graphite-portrait-1.webp',
    contain: true,
    description:
      'Intimate tonal portrait capturing age, weathered expression, and psychological stillness through layered graphite hatching.',
    plates: [
      { src: 'assets/images/graphite-portrait-1.webp', label: 'Portrait study I' },
      { src: 'assets/images/graphite-portrait-2.webp', label: 'Portrait study II' },
    ],
  },
  {
    id: 'anatomy-plate-i',
    title: 'Anatomical Line Plates',
    category: 'drawings',
    categoryLabel: 'Drawings & Anatomy',
    year: 2026,
    medium: 'Ink on paper',
    dimensions: 'Archive sketchbook plates',
    image: 'assets/images/anatomy-plate-1.webp',
    contain: true,
    description:
      'Intricate ink studies mapping digestive folds, cranial cross-sections, vascular tendrils, and speculative human-botanical hybrids.',
    plates: [
      { src: 'assets/images/anatomy-plate-1.webp', label: 'Visceral & cranial sheet' },
      { src: 'assets/images/anatomy-plate-2.webp', label: 'Skull & vascular sheet' },
      { src: 'assets/images/cover-anatomy-ink.webp', label: 'Entwined figure cover' },
    ],
  },
  {
    id: 'graphite-torso-cube',
    title: 'Ribcage & Contained Space',
    category: 'drawings',
    categoryLabel: 'Drawings & Anatomy',
    year: 2026,
    medium: 'Graphite on canvas',
    dimensions: 'Studio canvas study',
    image: 'assets/images/graphite-torso-cube.webp',
    contain: true,
    description:
      'Graphite on raw canvas texture anchoring skeletal curves and spinal anatomy inside a strict isometric cube—exploring tension between organic growth and geometry.',
    plates: [
      { src: 'assets/images/graphite-torso-cube.webp', label: 'Ribcage inside cube' },
      { src: 'assets/images/graphite-cube-hands.webp', label: 'Hands & perspective study' },
    ],
  },
  {
    id: 'thermal-hand',
    title: 'Thermal Hand Study',
    category: 'drawings',
    categoryLabel: 'Drawings & Anatomy',
    year: 2025,
    medium: 'Pigment & mixed media study',
    dimensions: 'Studio exploration',
    image: 'assets/images/thermal-hand.webp',
    description:
      'Chromatic heat-map study translating touch, skin warmth, and nerve proximity into glowing magenta, amber, and indigo planes.',
  },
  {
    id: 'scoby-hands-study',
    title: 'Imprint on Living Membrane',
    category: 'biomaterials',
    categoryLabel: 'Biomaterials',
    year: 2026,
    medium: 'Pigment & henna on SCOBY leather',
    dimensions: 'Material archive study',
    image: 'assets/images/scoby-hands-study.webp',
    landscape: true,
    description:
      'Handprints pressed directly onto amber-dyed microbial leather—recording presence and gesture inside a semi-translucent living sheet.',
  },
];

const PROCESS_CHAPTERS = {
  scoby: {
    title: 'Cultivated Kombucha Biofilm (SCOBY)',
    desc: 'Every biomaterial piece begins as a living culture—grown, harvested, dried, dyed, and inscribed with instant henna. Shared authorship between artist and living matter shapes each crease, pigment bloom, and amber halo.',
    steps: [
      {
        stage: 'Phase 01 · Waveform Etching',
        text: 'Testing instant henna ink line density and capillary bleeding across dried amber cellulose.',
        img: 'assets/images/scoby-wave-detail.webp',
      },
      {
        stage: 'Phase 02 · Symmetric Diagrams',
        text: 'Inscribing pulse geometry and vascular symmetry directly onto the translucent membrane.',
        img: 'assets/images/scoby-signal-detail.webp',
      },
      {
        stage: 'Phase 03 · Tactile Imprint',
        text: 'Layering crimson pigment impressions of hands to emphasize the substrate as organic surrogate skin.',
        img: 'assets/images/scoby-hands-study.webp',
      },
    ],
  },
  'still-life': {
    title: 'Classical Oil Glaze Progression',
    desc: 'From luminous yellow-ochre block-in through warm terracotta mid-tones to rich final crimson glazes—demonstrating classical tonal control alongside experimental practice.',
    steps: [
      {
        stage: 'Stage 01 · Imprimatura & Block-In',
        text: 'Establishing spatial composition, light direction, and warm ochre ground values.',
        img: 'assets/images/pomegranate-step1.webp',
      },
      {
        stage: 'Stage 02 · Chromatic Underpainting',
        text: 'Modeling rounded volume, reflected tabletop bounce, and layered warm transitions.',
        img: 'assets/images/pomegranate-step2.webp',
      },
      {
        stage: 'Stage 03 · Final Glazes & Detail',
        text: 'Deepening glass highlights, pomegranate seeds, and velvety blue-slate drapery contrast.',
        img: 'assets/images/pomegranate-final.webp',
      },
    ],
  },
  spatial: {
    title: 'Armature, Casting & Spatial Murals',
    desc: 'Translating intimate sketchbook motifs into physical sculpture and architectural-scale wall installations across Bangalore.',
    steps: [
      {
        stage: 'Build 01 · Sculpture Armature',
        text: 'Constructing the structural silhouette of Metamorphosis before layering paper mâché.',
        img: 'assets/images/metamorphosis-process-1.webp',
      },
      {
        stage: 'Build 02 · Relief Modeling',
        text: 'Refining facial features and anatomical carapace ridges prior to cobalt pigment finishing.',
        img: 'assets/images/metamorphosis-process-2.webp',
      },
      {
        stage: 'Build 03 · Mural Execution',
        text: 'Scaling the contemporary Madhubani triptych directly onto canvas panels for Bosch E3.',
        img: 'assets/images/process-mural-1.webp',
      },
    ],
  },
};

/* =========================================================
   State & Helpers
   ========================================================= */
const state = {
  category: 'all',
  sort: 'curated',
  view: 'grid',
  visibleList: [...ARTWORKS],
  lightboxIndex: 0,
};

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const runViewTransition = (updateFn) => {
  if (document.startViewTransition && !prefersReducedMotion()) {
    document.startViewTransition(updateFn);
  } else {
    updateFn();
  }
};

/* =========================================================
   Navigation
   ========================================================= */
function initNavigation() {
  const toggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (!toggle || !mobileNav) return;

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    mobileNav.hidden = true;
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    mobileNav.hidden = isOpen;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileNav.hidden) closeMenu();
  });
}

/* =========================================================
   Hero Interactive Vitrine
   ========================================================= */
function initHeroVitrine() {
  const highlights = ARTWORKS.filter((a) => a.heroSlot).sort((a, b) => a.heroSlot - b.heroSlot);
  const img = document.getElementById('hero-vitrine-img');
  const plateIdx = document.getElementById('hero-plate-index');
  const plateYear = document.getElementById('hero-plate-year');
  const plateTitle = document.getElementById('hero-plate-title');
  const plateSub = document.getElementById('hero-plate-sub');
  const inspectBtn = document.getElementById('hero-inspect-btn');
  const tabs = document.querySelectorAll('.vitrine-tab');

  let activeId = highlights[0]?.id || ARTWORKS[0].id;

  const setActive = (id) => {
    const itemIdx = highlights.findIndex((a) => a.id === id);
    const item = highlights[itemIdx];
    if (!item) return;
    activeId = item.id;

    img.style.opacity = '0.35';
    requestAnimationFrame(() => {
      img.src = item.image;
      img.alt = `${item.title} — ${item.medium} by Nikitha Jana`;
      img.style.opacity = '1';
    });

    plateIdx.textContent = `PLATE 0${itemIdx + 1} / 0${highlights.length}`;
    plateYear.textContent = String(item.year);
    plateTitle.textContent = `“${item.title}”`;
    plateSub.textContent = `${item.medium} · ${item.dimensions}`;

    tabs.forEach((tab) => {
      const selected = tab.dataset.heroId === id;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setActive(tab.dataset.heroId));
  });

  inspectBtn?.addEventListener('click', () => {
    const globalIdx = state.visibleList.findIndex((a) => a.id === activeId);
    if (globalIdx >= 0) {
      openLightbox(globalIdx, state.visibleList);
    } else {
      const fullIdx = ARTWORKS.findIndex((a) => a.id === activeId);
      openLightbox(fullIdx, ARTWORKS);
    }
  });
}

/* =========================================================
   Accessible Scroll-Snap Looping Carousel
   (modern-web-guidance compliant)
   ========================================================= */
function initCarousel() {
  const track = document.getElementById('featured-track');
  const markersNav = document.getElementById('carousel-markers');
  const statusEl = document.getElementById('carousel-status');
  const section = document.getElementById('featured');
  const prevBtn = section?.querySelector('[data-direction="previous"]');
  const nextBtn = section?.querySelector('[data-direction="next"]');
  if (!track || !markersNav || !statusEl) return;

  const featured = ARTWORKS.filter((a) => a.featured);
  track.innerHTML = '';
  markersNav.innerHTML = '';

  featured.forEach((art, idx) => {
    const slide = document.createElement('article');
    slide.className = 'carousel-slide glass-panel';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${idx + 1} of ${featured.length}`);
    slide.dataset.markerName = `Go to slide ${idx + 1}: ${art.title}`;
    slide.dataset.index = String(idx);

    slide.innerHTML = `
      <button type="button" class="slide-media ${art.contain ? 'is-contain' : ''}" aria-label="Inspect ${art.title}">
        <img src="${art.image}" alt="${art.title} — ${art.medium}" loading="lazy" decoding="async">
        <span class="slide-badge">${art.categoryLabel}</span>
      </button>
      <div class="slide-body">
        <div class="slide-row">
          <h3 class="slide-title">${art.title}</h3>
          <span class="slide-year">${art.year}</span>
        </div>
        <p class="slide-medium">${art.medium}${art.dimensions ? ` · ${art.dimensions}` : ''}</p>
        <button type="button" class="slide-action">
          Inspect plate <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    `;

    const open = () => openLightbox(idx, featured);
    slide.querySelector('.slide-media').addEventListener('click', open);
    slide.querySelector('.slide-action').addEventListener('click', open);
    track.appendChild(slide);

    const marker = document.createElement('button');
    marker.type = 'button';
    marker.setAttribute('aria-label', slide.dataset.markerName);
    marker.dataset.slideIndex = String(idx);
    markersNav.appendChild(marker);
  });

  const slides = Array.from(track.children);
  const markers = Array.from(markersNav.children);
  const count = slides.length;
  const looping = count >= 3;

  // Fallback for browsers without CSS sibling-count()
  if (!CSS.supports('order: sibling-count()')) {
    track.style.setProperty('--children-count', String(count));
  }

  let currentIndex = 0;
  let settledIndex = 0;
  let pendingTarget = null;
  let pendingScrollStartPos = null;
  let queuedDirection = null;
  let overflowTimer = null;
  let rafPending = false;
  let hasInitialized = false;

  const visualSlides = () =>
    slides
      .map((el, domIndex) => ({
        el,
        domIndex,
        order: Number.parseInt(getComputedStyle(el).order || '0', 10),
      }))
      .sort((a, b) => a.order - b.order || a.domIndex - b.domIndex);

  const getNearestDomIndex = () => {
    const center = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    slides.forEach((el, domIndex) => {
      const slideCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(slideCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = domIndex;
      }
    });
    return bestIdx;
  };

  const scrollOffsetForSlide = (el) => {
    const trackRect = track.getBoundingClientRect();
    const slideRect = el.getBoundingClientRect();
    return slideRect.left + slideRect.width / 2 - (trackRect.left + trackRect.width / 2);
  };

  const setActiveMarker = (domIdx) => {
    markers.forEach((btn, i) => {
      if (i === domIdx) {
        btn.setAttribute('aria-current', 'true');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  };

  const compensateReorder = (anchorEl, mutateOrder, skipOverflowLock = false) => {
    const prevSnap = track.style.scrollSnapType;
    const prevBehavior = track.style.scrollBehavior;
    const before = anchorEl.offsetLeft;

    track.style.scrollSnapType = 'none';
    track.style.scrollBehavior = 'auto';
    if (!skipOverflowLock) {
      track.style.overflowX = 'hidden';
    }

    mutateOrder();
    const after = anchorEl.offsetLeft;
    if (after !== before) {
      track.scrollLeft += after - before;
    }

    track.style.scrollSnapType = prevSnap;
    track.style.scrollBehavior = prevBehavior;

    if (!skipOverflowLock) {
      clearTimeout(overflowTimer);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          track.style.overflowX = '';
        });
      });
    }
  };

  const applyParking = (domIdx, skipOverflowLock = false) => {
    if (!looping) return;
    const anchor = slides[domIdx];
    const currentVar = track.style.getPropertyValue('--current');
    if (currentVar === String(domIdx)) return;
    compensateReorder(
      anchor,
      () => {
        track.style.setProperty('--current', String(domIdx));
      },
      skipOverflowLock,
    );
  };

  const scrollToDomIndex = (domIdx, instant = false) => {
    const target = slides[domIdx];
    if (!target) return;
    const delta = scrollOffsetForSlide(target);
    if (Math.abs(delta) < 1) return;
    pendingTarget = domIdx;
    pendingScrollStartPos = Math.round(track.scrollLeft);
    setActiveMarker(domIdx);
    track.scrollBy({
      left: delta,
      behavior: instant || prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const handleSettle = () => {
    const pos = Math.round(track.scrollLeft);
    if (pendingTarget !== null && pendingScrollStartPos !== null && pos === pendingScrollStartPos) {
      return;
    }

    const nearest = getNearestDomIndex();
    currentIndex = nearest;
    pendingTarget = null;
    pendingScrollStartPos = null;

    setActiveMarker(nearest);

    if (looping) {
      const skipLock = queuedDirection !== null;
      applyParking(nearest, skipLock);
    }

    if (hasInitialized && nearest !== settledIndex) {
      settledIndex = nearest;
      statusEl.textContent = `Slide ${nearest + 1} of ${count}: ${featured[nearest].title}`;
    } else if (!hasInitialized) {
      settledIndex = nearest;
      hasInitialized = true;
    }

    if (queuedDirection !== null) {
      const dir = queuedDirection;
      queuedDirection = null;
      stepCarousel(dir);
    }
  };

  const stepCarousel = (direction) => {
    const baseIdx = pendingTarget !== null ? pendingTarget : getNearestDomIndex();
    if (looping && track.style.getPropertyValue('--current') === '') {
      queuedDirection = direction;
      return;
    }
    const vis = visualSlides();
    const posInVis = vis.findIndex((item) => item.domIndex === baseIdx);
    if (posInVis < 0) return;

    const delta = direction === 'next' ? 1 : -1;
    const nextPos = posInVis + delta;
    if (nextPos < 0 || nextPos >= vis.length) {
      if (!looping) {
        const opp = direction === 'next' ? prevBtn : nextBtn;
        opp?.focus();
      }
      return;
    }
    scrollToDomIndex(vis[nextPos].domIndex);
  };

  prevBtn?.addEventListener('click', () => stepCarousel('previous'));
  nextBtn?.addEventListener('click', () => stepCarousel('next'));

  markers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetIdx = Number.parseInt(btn.dataset.slideIndex, 10);
      if (targetIdx === currentIndex && pendingTarget === null) return;

      // Reset to DOM order without overflow lock so direct trips go in sequence order
      if (looping) {
        const anchor = slides[getNearestDomIndex()];
        compensateReorder(
          anchor,
          () => {
            track.style.removeProperty('--current');
          },
          true,
        );
      }
      scrollToDomIndex(targetIdx);
    });
  });

  // Live marker updates throttled via rAF
  track.addEventListener(
    'scroll',
    () => {
      if (pendingTarget !== null || rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        const nearest = getNearestDomIndex();
        if (nearest !== currentIndex) {
          currentIndex = nearest;
          setActiveMarker(nearest);
        }
      });
    },
    { passive: true },
  );

  // Settle listener: native scrollend with debounced scroll fallback
  if ('onscrollend' in window) {
    track.addEventListener('scrollend', handleSettle);
  } else {
    let settleTimer = null;
    track.addEventListener(
      'scroll',
      () => {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(handleSettle, 140);
      },
      { passive: true },
    );
  }

  // Initial sync (silent)
  setActiveMarker(0);
  if (looping) {
    track.style.setProperty('--current', '0');
    requestAnimationFrame(() => {
      const delta = scrollOffsetForSlide(slides[0]);
      if (Math.abs(delta) > 1) {
        track.scrollBy({ left: delta, behavior: 'auto' });
      }
      hasInitialized = true;
    });
  } else {
    hasInitialized = true;
  }

  // WAAPI fallback for scroll-driven slide scaling effect
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const animations = new Map();
    slides.forEach((entry) => {
      const anim = entry.animate(
        { scale: ['0.91', '1', '0.91'], opacity: ['0.68', '1', '0.68'] },
        { duration: 1, fill: 'both' },
      );
      anim.pause();
      animations.set(entry, anim);
    });

    const tick = () => {
      const rect = track.getBoundingClientRect();
      slides.forEach((entry) => {
        const anim = animations.get(entry);
        if (!anim) return;
        const er = entry.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (er.left + er.width / 2 - rect.left) / rect.width),
        );
        anim.currentTime = progress;
      });
    };
    track.addEventListener('scroll', tick, { passive: true });
    tick();
  }
}

/* =========================================================
   Collection Explorer (Filters, Sorting, Grid/List View)
   ========================================================= */
function computeFilteredArtworks() {
  let list =
    state.category === 'all'
      ? [...ARTWORKS]
      : ARTWORKS.filter((item) => item.category === state.category);

  if (state.sort === 'year-desc') {
    list.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
  } else if (state.sort === 'title-asc') {
    list.sort((a, b) => a.title.localeCompare(b.title));
  }
  return list;
}

function renderCollection() {
  const grid = document.getElementById('collection-grid');
  const countEl = document.getElementById('result-count');
  const metricCount = document.getElementById('metric-count');
  if (!grid) return;

  if (metricCount) metricCount.textContent = `${ARTWORKS.length} Works`;

  const list = computeFilteredArtworks();
  state.visibleList = list;
  grid.classList.toggle('is-list', state.view === 'list');
  if (countEl) {
    countEl.textContent =
      list.length === ARTWORKS.length
        ? `${list.length} works`
        : `${list.length} of ${ARTWORKS.length} works`;
  }

  grid.innerHTML = '';
  list.forEach((art, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'art-card glass-panel';
    card.setAttribute('aria-label', `Inspect ${art.title} (${art.year}), ${art.medium}`);

    const mediaClasses = ['art-media'];
    if (art.landscape) mediaClasses.push('is-landscape');
    if (art.contain) mediaClasses.push('is-contain');

    card.innerHTML = `
      <div class="${mediaClasses.join(' ')}">
        <img src="${art.image}" alt="${art.title} — ${art.medium}" loading="lazy" decoding="async">
        <span class="art-hover-chip" aria-hidden="true">View Plate</span>
      </div>
      <div class="art-info">
        <div class="art-top-row">
          <span>${art.categoryLabel}</span>
          <span>${art.year}</span>
        </div>
        <h3 class="art-title">${art.title}</h3>
        <p class="art-meta">${art.medium}</p>
        <span class="art-dims">${art.dimensions}${art.plates ? ` · ${art.plates.length} plates` : ''}</span>
      </div>
    `;

    card.addEventListener('click', () => openLightbox(idx, state.visibleList));
    grid.appendChild(card);
  });
}

function initCollectionControls() {
  const pills = document.querySelectorAll('.filter-pill');
  const sortSelect = document.getElementById('sort-select');
  const viewBtns = document.querySelectorAll('.view-btn');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.category;
      if (cat === state.category) return;
      state.category = cat;
      pills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', String(active));
      });
      runViewTransition(renderCollection);
    });
  });

  sortSelect?.addEventListener('change', () => {
    state.sort = sortSelect.value;
    runViewTransition(renderCollection);
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      if (view === state.view) return;
      state.view = view;
      viewBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      runViewTransition(renderCollection);
    });
  });

  renderCollection();
}

/* =========================================================
   Process & Materiality Studio Notes
   ========================================================= */
function initProcessSection() {
  const stage = document.getElementById('process-stage');
  const tabs = document.querySelectorAll('.process-tab');
  if (!stage) return;

  const renderChapter = (key) => {
    const ch = PROCESS_CHAPTERS[key];
    if (!ch) return;
    stage.innerHTML = `
      <div class="process-header">
        <h3>${ch.title}</h3>
        <p>${ch.desc}</p>
      </div>
      <div class="process-triptych">
        ${ch.steps
          .map(
            (s) => `
          <figure class="process-step">
            <img src="${s.img}" alt="${s.stage}: ${s.text}" loading="lazy" decoding="async">
            <figcaption>
              <strong>${s.stage}</strong>
              ${s.text}
            </figcaption>
          </figure>
        `,
          )
          .join('')}
      </div>
    `;
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      runViewTransition(() => renderChapter(tab.dataset.chapter));
    });
  });

  renderChapter('scoby');
}

/* =========================================================
   Full-Screen Translucent Museum Lightbox Dialog
   ========================================================= */
let lightboxList = ARTWORKS;
let lightboxIdx = 0;

function renderLightboxItem() {
  const item = lightboxList[lightboxIdx];
  if (!item) return;

  const img = document.getElementById('lightbox-img');
  const cat = document.getElementById('lightbox-category');
  const counter = document.getElementById('lightbox-counter');
  const title = document.getElementById('lightbox-title');
  const medium = document.getElementById('lightbox-medium');
  const dims = document.getElementById('lightbox-dims');
  const year = document.getElementById('lightbox-year');
  const locRow = document.getElementById('lb-location-row');
  const locVal = document.getElementById('lightbox-location');
  const desc = document.getElementById('lightbox-desc');
  const thumbs = document.getElementById('lightbox-thumbs');
  const inquireBtn = document.getElementById('lb-inquire-btn');

  img.src = item.image;
  img.alt = `${item.title} — ${item.medium} by Nikitha Jana`;
  cat.textContent = item.categoryLabel.toUpperCase();
  counter.textContent = `${lightboxIdx + 1} / ${lightboxList.length}`;
  title.textContent = item.title;
  medium.textContent = `${item.medium} · ${item.year}`;
  dims.textContent = item.dimensions || '—';
  year.textContent = String(item.year);
  desc.textContent = item.description;

  if (item.location) {
    locRow.hidden = false;
    locVal.textContent = item.location;
  } else {
    locRow.hidden = true;
  }

  inquireBtn.dataset.artworkTitle = item.title;

  if (item.plates && item.plates.length > 1) {
    thumbs.hidden = false;
    thumbs.innerHTML = item.plates
      .map(
        (p, i) => `
      <button type="button" class="lb-thumb-btn ${i === 0 ? 'is-active' : ''}" data-src="${p.src}" aria-label="View ${p.label}" title="${p.label}">
        <img src="${p.src}" alt="${p.label}">
      </button>
    `,
      )
      .join('');
    thumbs.querySelectorAll('.lb-thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        img.src = btn.dataset.src;
        thumbs.querySelectorAll('.lb-thumb-btn').forEach((b) =>
          b.classList.toggle('is-active', b === btn),
        );
      });
    });
  } else {
    thumbs.hidden = true;
    thumbs.innerHTML = '';
  }
}

function openLightbox(index, list = ARTWORKS) {
  const dialog = document.getElementById('artwork-lightbox');
  if (!dialog) return;
  lightboxList = list.length ? list : ARTWORKS;
  lightboxIdx = Math.max(0, Math.min(index, lightboxList.length - 1));
  renderLightboxItem();
  if (!dialog.open) dialog.showModal();
}

function initLightbox() {
  const dialog = document.getElementById('artwork-lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lb-prev');
  const nextBtn = document.getElementById('lb-next');
  const inquireBtn = document.getElementById('lb-inquire-btn');
  if (!dialog) return;

  const step = (delta) => {
    lightboxIdx = (lightboxIdx + delta + lightboxList.length) % lightboxList.length;
    renderLightboxItem();
  };

  closeBtn?.addEventListener('click', () => dialog.close());
  prevBtn?.addEventListener('click', () => step(-1));
  nextBtn?.addEventListener('click', () => step(1));

  // Backdrop click close
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  // Keyboard navigation while open
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  // Pre-fill inquiry message when user clicks "Inquire About This Work"
  inquireBtn?.addEventListener('click', () => {
    const artworkTitle = inquireBtn.dataset.artworkTitle;
    dialog.close();
    const typeSelect = document.getElementById('inq-type');
    const messageEl = document.getElementById('inq-message');
    if (typeSelect) typeSelect.value = 'Artwork Acquisition';
    if (messageEl && artworkTitle) {
      messageEl.value = `Hello Nikitha,\n\nI would love to learn more about "${artworkTitle}" — availability, exhibition details, and acquisition information.\n`;
      setTimeout(() => messageEl.focus(), 350);
    }
  });
}

/* =========================================================
   Contact Helpers (Copy Email & Validated Inquiry Form)
   ========================================================= */
function initContact() {
  const copyBtn = document.getElementById('copy-email-btn');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied';
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 2200);
    } catch {
      copyBtn.textContent = email;
    }
  });

  const form = document.getElementById('inquiry-form');
  const status = document.getElementById('form-status');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const name = document.getElementById('inq-name').value.trim();
    const email = document.getElementById('inq-email').value.trim();
    const type = document.getElementById('inq-type').value;
    const message = document.getElementById('inq-message').value.trim();

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${type} — ${name}`);
    const body = encodeURIComponent(`${message}\n\n—\n${name}\nReply to: ${email}`);
    window.location.href = `mailto:nikitha654jana@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = 'Opening your email app with a prepared inquiry draft.';
  });

  const footerYear = document.getElementById('footer-year');
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());
}

/* =========================================================
   Initialize Digital Museum
   ========================================================= */
initNavigation();
initHeroVitrine();
initCollectionControls();
initCarousel();
initProcessSection();
initLightbox();
initContact();
