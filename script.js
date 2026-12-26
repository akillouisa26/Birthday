(() => {
  'use strict';

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. Photo Catalog (all 13 uploaded memories, exact order photo-01..photo-13)
     -------------------------------------------------------------------------- */
  const PHOTOS = [
    {
      src: 'assets/photos/photo-01.jpeg',
      title: 'My handsome sunshine boy',
      tag: 'Sunshine selfie 🌻',
      note: 'You always bring the brightest light into every single frame, Pattu.',
      alt: 'Selfie of Akil in a striped black-and-white tee with Ajay standing right behind in a yellow tee',
    },
    {
      src: 'assets/photos/photo-02.jpeg',
      title: 'Side by side, right where I belong',
      tag: 'Sunshine selfie 🌻',
      note: 'Nothing feels safer or happier than leaning right beside you.',
      alt: 'Close-up selfie of Akil in a striped tee leaning close to Ajay in a yellow t-shirt',
    },
    {
      src: 'assets/photos/photo-03.jpeg',
      title: 'Pure comfort in one frame',
      tag: 'Sunshine selfie 🌻',
      note: 'Even our simplest moments together turn into my favorite memories.',
      alt: 'Sweet angled selfie of Akil and Ajay in yellow and striped tees',
    },
    {
      src: 'assets/photos/photo-04.jpeg',
      title: 'Close to you is my peace',
      tag: 'Sunshine selfie 🌻',
      note: 'My heart always feels completely at home next to yours, Thangamee.',
      alt: 'Close-up portrait of Akil leaning her head near Ajay while smiling warmly',
    },
    {
      src: 'assets/photos/photo-05.jpeg',
      title: 'Blooming right beside you',
      tag: 'Garden date 🍃',
      note: 'My life was once withering, and you came in and made it bloom like a flower.',
      alt: 'Ajay in a red polo shirt and Akil in a sky-blue floral kurta standing in front of a botanical wall',
    },
    {
      src: 'assets/photos/photo-06.jpeg',
      title: 'Our green-wall café date',
      tag: 'Garden date 🍃',
      note: 'I still smile every time I look at this day — my favorite company in the world.',
      alt: 'Ajay in a red polo and Akil smiling with chin on hand at a wooden café table',
    },
    {
      src: 'assets/photos/photo-07.jpeg',
      title: 'Looking right at my favorite person',
      tag: 'Matching pink 🌼',
      note: 'Twinning in pastel blush — and I still can’t stop looking at you with heart eyes.',
      alt: 'Akil in a dusty-pink saree lovingly looking up at Ajay in a matching dusty-pink shirt',
    },
    {
      src: 'assets/photos/photo-08.jpeg',
      title: 'Two hearts in dusty rose',
      tag: 'Matching pink 🌼',
      note: 'Matching colors, matching smiles, and one heart that beats only for you.',
      alt: 'Ajay and Akil smiling straight at the camera in matching dusty-pink attire',
    },
    {
      src: 'assets/photos/photo-09.jpeg',
      title: 'Standing tall together',
      tag: 'Garden date 🍃',
      note: 'The best decision I’ve ever made in my life is choosing you, Chittu.',
      alt: 'Full standing portrait of Ajay and Akil smiling in front of the green leaf wall',
    },
    {
      src: 'assets/photos/photo-10.jpeg',
      title: 'Warm smiles & sunshine tee',
      tag: 'Sunshine selfie 🌻',
      note: 'Every selfie with you feels like a little piece of sunlight saved forever.',
      alt: 'Ajay in a yellow t-shirt and Akil in a warm rust embroidered kurta taking a cheerful angled selfie',
    },
    {
      src: 'assets/photos/photo-11.jpeg',
      title: 'Every goodbye feels too soon',
      tag: 'Sunshine selfie 🌻',
      note: 'One day, no more backpacks or goodbyes — just coming home to each other.',
      alt: 'Ajay with his backpack in a yellow tee next to Akil in a rust kurta smiling warmly',
    },
    {
      src: 'assets/photos/photo-12.jpeg',
      title: 'Cozy lights & movie night',
      tag: 'Cozy night 🌙',
      note: 'My favorite movie is always just sitting right next to you holding your hand.',
      alt: 'Cozy low-light movie theater selfie of Akil and Ajay smiling close together',
    },
    {
      src: 'assets/photos/photo-13.jpeg',
      title: 'My boundless sky & your cloud',
      tag: 'Our poem ✨',
      note: 'நீ என் அளவில்லாத வானம் அல்லவா / நான் உன் கரம்விடாத மேகம் அல்லவா — Forever holding your hand.',
      alt: 'A collage of Ajay and Akil’s photos paired with the Tamil poem: Nee En Alavillatha Vaanam Allava, Naan Un Karamvidaatha Megam Allava',
    },
  ];

  /* --------------------------------------------------------------------------
     2. Ambient Floating Pastel Petals & Pause Control (WCAG 2.2.2)
     -------------------------------------------------------------------------- */
  const ambientLayer = document.getElementById('ambientLayer');
  const motionToggle = document.getElementById('motionToggle');
  const motionToggleIcon = motionToggle?.querySelector('.motion-toggle-icon');
  const motionToggleLabel = motionToggle?.querySelector('.motion-toggle-label');
  const PETAL_COLORS = ['#ffe699', '#f9d876', '#fff2bf', '#f5cb5c', '#fcecc0'];

  let petalsPaused = prefersReducedMotion();

  function populatePetals() {
    if (!ambientLayer) return;
    const count = window.innerWidth < 640 ? 10 : 18;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      const shape = document.createElement('span');
      shape.className = 'petal-shape';
      petal.style.left = `${(i / count) * 100 + Math.random() * 6}%`;
      petal.style.setProperty('--size', `${10 + Math.random() * 10}px`);
      petal.style.setProperty('--duration', `${13 + Math.random() * 11}s`);
      petal.style.setProperty('--delay', `${-Math.random() * 18}s`);
      petal.style.setProperty('--sway', `${(Math.random() > 0.5 ? 1 : -1) * (24 + Math.random() * 38)}px`);
      petal.style.setProperty('--petal-color', PETAL_COLORS[i % PETAL_COLORS.length]);
      petal.appendChild(shape);
      frag.appendChild(petal);
    }
    ambientLayer.appendChild(frag);
  }

  function syncMotionButton() {
    if (!motionToggle || !ambientLayer) return;
    ambientLayer.classList.toggle('is-paused', petalsPaused);
    ambientLayer.classList.toggle('is-hidden', petalsPaused && prefersReducedMotion());
    motionToggle.setAttribute(
      'aria-label',
      petalsPaused ? 'Play floating petals' : 'Pause floating petals'
    );
    if (motionToggleIcon) motionToggleIcon.textContent = petalsPaused ? '▶' : '⏸';
    if (motionToggleLabel) motionToggleLabel.textContent = petalsPaused ? 'Play' : 'Pause';
  }

  populatePetals();
  syncMotionButton();

  motionToggle?.addEventListener('click', () => {
    petalsPaused = !petalsPaused;
    if (!petalsPaused) ambientLayer?.classList.remove('is-hidden');
    syncMotionButton();
  });

  /* --------------------------------------------------------------------------
     3. Gentle One-Shot Emoji/Confetti Burst Helper
     -------------------------------------------------------------------------- */
  const burstLayer = document.getElementById('burstLayer');

  function triggerBurst(originEl, symbols, count = 14) {
    if (!burstLayer || prefersReducedMotion()) return;
    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('span');
      particle.className = 'burst-particle';
      particle.textContent = symbols[i % symbols.length];
      particle.style.left = `${cx}px`;
      particle.style.top = `${cy}px`;

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = 65 + Math.random() * 140;
      const bx = Math.cos(angle) * dist;
      const by = Math.sin(angle) * dist - 55;
      const br = (Math.random() - 0.5) * 90;
      particle.style.setProperty('--bx', `${bx.toFixed(1)}px`);
      particle.style.setProperty('--by', `${by.toFixed(1)}px`);
      particle.style.setProperty('--br', `${br.toFixed(1)}deg`);
      particle.style.setProperty('--b-size', `${18 + Math.random() * 14}px`);
      particle.style.setProperty('--b-dur', `${1.05 + Math.random() * 0.55}s`);

      burstLayer.appendChild(particle);
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
      setTimeout(() => particle.remove(), 2200);
    }
  }

  /* --------------------------------------------------------------------------
     4. Interactive Pet Name Whisper Chips (removed from UI safely)
     -------------------------------------------------------------------------- */
  const whisperBanner = document.getElementById('whisperBanner');
  const petChips = Array.from(document.querySelectorAll('.pet-chip'));

  petChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      petChips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      const whisper = chip.getAttribute('data-whisper') || '';
      if (whisperBanner) whisperBanner.textContent = whisper;
      triggerBurst(chip, ['💛', '✨', '🌻', '🐝'], 7);
    });
  });

  /* --------------------------------------------------------------------------
     5. Interactive Wax-Sealed Love Letter + Voice Note Auto-Play + Counters
     -------------------------------------------------------------------------- */
  const envelopeClosed = document.getElementById('envelopeClosed');
  const letterPaper = document.getElementById('letterPaper');
  const openLetterBtn = document.getElementById('openLetterBtn');
  const closeLetterBtn = document.getElementById('closeLetterBtn');

  // Voice Note Player elements
  const voiceNoteCard = document.getElementById('voiceNoteCard');
  const voiceAudio = document.getElementById('voiceNoteAudio');
  const voicePlayBtn = document.getElementById('voicePlayBtn');
  const voicePlayIcon = document.getElementById('voicePlayIcon');
  const voiceReplayBtn = document.getElementById('voiceReplayBtn');
  const voiceStatus = document.getElementById('voiceStatus');
  const voiceSeek = document.getElementById('voiceSeek');
  const voiceCurrentTime = document.getElementById('voiceCurrentTime');
  const voiceDuration = document.getElementById('voiceDuration');
  const voiceSetupRow = document.getElementById('voiceSetupRow');
  const voiceFileInput = document.getElementById('voiceFileInput');

  let voiceAvailable = false;
  let customAudioUrl = null;
  let voiceCheckDone = false;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function setPlayingUI(isPlaying) {
    voiceNoteCard?.classList.toggle('is-playing', isPlaying);
    if (voicePlayIcon) voicePlayIcon.textContent = isPlaying ? '⏸' : '▶';
    voicePlayBtn?.setAttribute(
      'aria-label',
      isPlaying ? "Pause Akil's voice note" : "Play Akil's voice note"
    );
  }

  function markVoiceMissing() {
    voiceAvailable = false;
    setPlayingUI(false);
    if (voiceSetupRow) voiceSetupRow.hidden = false;
    if (voiceStatus) {
      voiceStatus.textContent = 'No voice note file found yet — add or choose one below 🔊';
    }
  }

  // Probe whether an audio source actually exists so we give clear feedback cleanly
  if (voiceAudio) {
    voiceAudio.addEventListener('canplay', () => {
      voiceAvailable = true;
      voiceCheckDone = true;
      if (voiceSetupRow && !customAudioUrl) voiceSetupRow.hidden = true;
      if (voiceDuration) voiceDuration.textContent = formatTime(voiceAudio.duration);
    });

    voiceAudio.addEventListener('loadedmetadata', () => {
      voiceAvailable = true;
      voiceCheckDone = true;
      if (voiceDuration) voiceDuration.textContent = formatTime(voiceAudio.duration);
    });

    voiceAudio.addEventListener('error', () => {
      if (!customAudioUrl) markVoiceMissing();
    });

    // All <source> children failing fires 'error' on the last <source>
    const sources = voiceAudio.querySelectorAll('source');
    const lastSource = sources[sources.length - 1];
    lastSource?.addEventListener('error', () => {
      if (!customAudioUrl && !voiceAvailable) {
        voiceCheckDone = true;
        markVoiceMissing();
      }
    });

    voiceAudio.addEventListener('play', () => {
      setPlayingUI(true);
      if (voiceStatus) voiceStatus.textContent = 'Playing Akil’s voice note… 💛';
    });

    voiceAudio.addEventListener('pause', () => {
      setPlayingUI(false);
      if (voiceAudio.ended) {
        if (voiceStatus) voiceStatus.textContent = 'Voice note finished — tap ↺ to listen again 💛';
      } else if (voiceAvailable && voiceStatus) {
        voiceStatus.textContent = '';
      }
    });

    voiceAudio.addEventListener('ended', () => {
      setPlayingUI(false);
      if (voiceStatus) voiceStatus.textContent = 'Voice note finished — tap ↺ to listen again 💛';
    });

    voiceAudio.addEventListener('timeupdate', () => {
      if (voiceCurrentTime) voiceCurrentTime.textContent = formatTime(voiceAudio.currentTime);
      if (voiceSeek && Number.isFinite(voiceAudio.duration) && voiceAudio.duration > 0) {
        voiceSeek.value = String((voiceAudio.currentTime / voiceAudio.duration) * 100);
      }
    });
  }

  async function tryPlayVoiceNote() {
    if (!voiceAudio) return;
    try {
      await voiceAudio.play();
      voiceAvailable = true;
      if (voiceSetupRow && !customAudioUrl) voiceSetupRow.hidden = true;
    } catch (err) {
      if (err?.name === 'NotAllowedError') {
        if (voiceStatus) voiceStatus.textContent = 'Tap ▶ to listen to Akil’s voice note 🔊';
      } else {
        // Missing audio file / unsupported format
        markVoiceMissing();
      }
    }
  }

  voicePlayBtn?.addEventListener('click', () => {
    if (!voiceAudio) return;
    if (!voiceAvailable && voiceCheckDone && !customAudioUrl) {
      voiceFileInput?.click();
      return;
    }
    if (voiceAudio.paused) {
      tryPlayVoiceNote();
    } else {
      voiceAudio.pause();
    }
  });

  voiceReplayBtn?.addEventListener('click', () => {
    if (!voiceAudio) return;
    if (!voiceAvailable && !customAudioUrl) {
      voiceFileInput?.click();
      return;
    }
    voiceAudio.currentTime = 0;
    tryPlayVoiceNote();
  });

  voiceSeek?.addEventListener('input', () => {
    if (!voiceAudio || !Number.isFinite(voiceAudio.duration) || voiceAudio.duration <= 0) return;
    voiceAudio.currentTime = (Number(voiceSeek.value) / 100) * voiceAudio.duration;
  });

  // Allow Akil to immediately pick & preview a voice note file right from the browser
  voiceFileInput?.addEventListener('change', () => {
    const file = voiceFileInput.files?.[0];
    if (!file || !voiceAudio) return;
    if (customAudioUrl) URL.revokeObjectURL(customAudioUrl);
    customAudioUrl = URL.createObjectURL(file);
    voiceAudio.src = customAudioUrl;
    voiceAudio.load();
    voiceAvailable = true;
    voiceCheckDone = true;
    if (voiceStatus) voiceStatus.textContent = `Loaded “${file.name}” — playing now 💛`;
    tryPlayVoiceNote();
  });

  openLetterBtn?.addEventListener('click', () => {
    if (!envelopeClosed || !letterPaper) return;
    envelopeClosed.hidden = true;
    letterPaper.hidden = false;
    openLetterBtn.setAttribute('aria-expanded', 'true');
    triggerBurst(openLetterBtn, ['💛', '🌻', '🌼', '✨', '🐝'], 18);
    letterPaper.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    closeLetterBtn?.focus({ preventScroll: true });
    // Start voice note immediately on this direct user gesture!
    tryPlayVoiceNote();
  });

  closeLetterBtn?.addEventListener('click', () => {
    if (!envelopeClosed || !letterPaper) return;
    if (voiceAudio && !voiceAudio.paused) {
      voiceAudio.pause();
    }
    letterPaper.hidden = true;
    envelopeClosed.hidden = false;
    openLetterBtn?.setAttribute('aria-expanded', 'false');
    openLetterBtn?.focus({ preventScroll: true });
  });

  // Persistent affection counters
  const COUNT_KEY = 'ajay-akil-affection-v1';
  const affectionState = (() => {
    try {
      return JSON.parse(localStorage.getItem(COUNT_KEY) || '{}');
    } catch {
      return {};
    }
  })();

  const hugCount = document.getElementById('hugCount');
  const kissCount = document.getElementById('kissCount');
  const flowerCount = document.getElementById('flowerCount');
  const affectionStatus = document.getElementById('affectionStatus');

  function renderAffectionCounts() {
    if (hugCount) hugCount.textContent = String(affectionState.hugs || 0);
    if (kissCount) kissCount.textContent = String(affectionState.kisses || 0);
    if (flowerCount) flowerCount.textContent = String(affectionState.flowers || 0);
  }

  function sendAffection(key, btn, symbols, message) {
    affectionState[key] = (affectionState[key] || 0) + 1;
    try {
      localStorage.setItem(COUNT_KEY, JSON.stringify(affectionState));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
    renderAffectionCounts();
    if (affectionStatus) affectionStatus.textContent = message;
    triggerBurst(btn, symbols, 12);
  }

  renderAffectionCounts();

  document.getElementById('sendHugBtn')?.addEventListener('click', (e) => {
    sendAffection(
      'hugs',
      e.currentTarget,
      ['🤍', '💛', '✨'],
      'Tightest hug sent straight to Akil! Hug you, Thangameee! 🤍'
    );
  });

  document.getElementById('sendKissBtn')?.addEventListener('click', (e) => {
    sendAffection(
      'kisses',
      e.currentTarget,
      ['😘', '💛', '🥰'],
      'Sweetest kiss delivered! Kiss you, Chellameeee! 😘💛'
    );
  });

  document.getElementById('sendHeartBtn')?.addEventListener('click', (e) => {
    sendAffection(
      'flowers',
      e.currentTarget,
      ['🌻', '🌼', '🐝', '💛'],
      'A blooming sunflower just for you two! 🌻🐝'
    );
  });

  /* --------------------------------------------------------------------------
     6. Gallery Category Filters
     -------------------------------------------------------------------------- */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const galleryCards = Array.from(document.querySelectorAll('#galleryGrid .polaroid-card'));
  let activeFilter = 'all';

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      galleryCards.forEach((card) => {
        const match = activeFilter === 'all' || card.dataset.category === activeFilter;
        card.hidden = !match;
      });
    });
  });

  /* --------------------------------------------------------------------------
     6b. Sky & Cloud Song Player (in #poem section, auto-pauses voice note)
     -------------------------------------------------------------------------- */
  const poemSongCard = document.getElementById('poemSongCard');
  const poemAudio = document.getElementById('poemSongAudio');
  const poemPlayBtn = document.getElementById('poemPlayBtn');
  const poemPlayIcon = document.getElementById('poemPlayIcon');
  const poemReplayBtn = document.getElementById('poemReplayBtn');
  const poemSongStatus = document.getElementById('poemSongStatus');
  const poemSeek = document.getElementById('poemSeek');
  const poemCurrentTime = document.getElementById('poemCurrentTime');
  const poemDuration = document.getElementById('poemDuration');

  function setPoemPlayingUI(isPlaying) {
    poemSongCard?.classList.toggle('is-playing', isPlaying);
    if (poemPlayIcon) poemPlayIcon.textContent = isPlaying ? '⏸' : '▶';
    poemPlayBtn?.setAttribute(
      'aria-label',
      isPlaying ? 'Pause our Sky & Cloud song' : 'Play our Sky & Cloud song'
    );
  }

  if (poemAudio) {
    poemAudio.addEventListener('loadedmetadata', () => {
      if (poemDuration) poemDuration.textContent = formatTime(poemAudio.duration);
    });

    poemAudio.addEventListener('play', () => {
      // Avoid overlapping with the letter's voice note
      if (voiceAudio && !voiceAudio.paused) voiceAudio.pause();
      setPoemPlayingUI(true);
      if (poemSongStatus) poemSongStatus.textContent = 'Playing our song… 💛☀️';
    });

    poemAudio.addEventListener('pause', () => {
      setPoemPlayingUI(false);
      if (poemSongStatus) {
        poemSongStatus.textContent = poemAudio.ended
          ? 'Song finished — tap ↺ to play again 💛'
          : '';
      }
    });

    poemAudio.addEventListener('timeupdate', () => {
      if (poemCurrentTime) poemCurrentTime.textContent = formatTime(poemAudio.currentTime);
      if (poemSeek && Number.isFinite(poemAudio.duration) && poemAudio.duration > 0) {
        poemSeek.value = String((poemAudio.currentTime / poemAudio.duration) * 100);
      }
    });

    voiceAudio?.addEventListener('play', () => {
      if (!poemAudio.paused) poemAudio.pause();
    });
  }

  poemPlayBtn?.addEventListener('click', async () => {
    if (!poemAudio) return;
    if (poemAudio.paused) {
      try {
        await poemAudio.play();
      } catch {
        if (poemSongStatus) poemSongStatus.textContent = 'Tap again to play our song 🎶';
      }
    } else {
      poemAudio.pause();
    }
  });

  poemReplayBtn?.addEventListener('click', async () => {
    if (!poemAudio) return;
    poemAudio.currentTime = 0;
    try {
      await poemAudio.play();
    } catch {
      if (poemSongStatus) poemSongStatus.textContent = 'Tap ▶ to play our song 🎶';
    }
  });

  poemSeek?.addEventListener('input', () => {
    if (!poemAudio || !Number.isFinite(poemAudio.duration) || poemAudio.duration <= 0) return;
    poemAudio.currentTime = (Number(poemSeek.value) / 100) * poemAudio.duration;
  });

  /* --------------------------------------------------------------------------
     7. Native <dialog closedby="any"> Lightbox Modal + Cross-Browser Fallbacks
     -------------------------------------------------------------------------- */
  const photoDialog = document.getElementById('photoDialog');
  const dialogTitle = document.getElementById('dialogTitle');
  const dialogCounter = document.getElementById('dialogCounter');
  const dialogImg = document.getElementById('dialogImg');
  const dialogTag = document.getElementById('dialogTag');
  const dialogNote = document.getElementById('dialogNote');
  const dialogPrev = document.getElementById('dialogPrev');
  const dialogNext = document.getElementById('dialogNext');

  let currentPhotoIdx = 0;

  // Detect discrete display transitions accurately (handles Firefox bug 1882408)
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }

  async function closeTopLayer(dialog) {
    if (!dialog?.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 800)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function getVisiblePhotoIndices() {
    if (activeFilter === 'all') return PHOTOS.map((_, i) => i);
    return galleryCards
      .filter((card) => !card.hidden)
      .map((card) => Number(card.dataset.index))
      .filter((n) => !Number.isNaN(n));
  }

  function renderDialogPhoto(index) {
    const safeIdx = ((index % PHOTOS.length) + PHOTOS.length) % PHOTOS.length;
    currentPhotoIdx = safeIdx;
    const item = PHOTOS[safeIdx];
    if (dialogTitle) dialogTitle.textContent = item.title;
    if (dialogImg) {
      dialogImg.src = item.src;
      dialogImg.alt = item.alt;
    }
    if (dialogTag) dialogTag.textContent = item.tag;
    if (dialogNote) dialogNote.textContent = item.note;
    if (dialogCounter) dialogCounter.textContent = `${safeIdx + 1} / ${PHOTOS.length}`;
  }

  function stepDialogPhoto(dir) {
    const list = getVisiblePhotoIndices();
    const pos = list.indexOf(currentPhotoIdx);
    if (pos === -1 || list.length <= 1) {
      renderDialogPhoto(currentPhotoIdx + dir);
      return;
    }
    const nextPos = (pos + dir + list.length) % list.length;
    renderDialogPhoto(list[nextPos]);
  }

  document.querySelectorAll('.photo-trigger[data-photo-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-photo-index'));
      if (Number.isNaN(idx) || !photoDialog) return;
      renderDialogPhoto(idx);
      photoDialog.removeAttribute('data-closing');
      photoDialog.showModal();
    });
  });

  dialogPrev?.addEventListener('click', () => stepDialogPhoto(-1));
  dialogNext?.addEventListener('click', () => stepDialogPhoto(1));

  // Reset returnValue on close & route Escape cancel through animated close helper
  photoDialog?.addEventListener('close', () => {
    photoDialog.returnValue = '';
  });

  photoDialog?.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeTopLayer(photoDialog);
    }
  });

  // Intercept close button form submit only when fallback exit animation is needed
  photoDialog?.querySelector('form[method="dialog"]')?.addEventListener('submit', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeTopLayer(photoDialog);
    }
  });

  // Keyboard arrow navigation when lightbox is open
  photoDialog?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepDialogPhoto(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepDialogPhoto(1);
    }
  });

  // Fallback light-dismiss for browsers without <dialog closedby="any"> (e.g. Safari)
  if (photoDialog && !('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    photoDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e, photoDialog);
    });
    photoDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e, photoDialog)) {
        closeTopLayer(photoDialog);
      }
      pressedOutside = false;
    });
  }

  /* --------------------------------------------------------------------------
     8. Interactive Flippable Reason Cards
     -------------------------------------------------------------------------- */
  document.querySelectorAll('.reason-card').forEach((card) => {
    card.addEventListener('click', () => {
      const open = card.classList.toggle('is-open');
      card.setAttribute('aria-expanded', String(open));
      if (open) triggerBurst(card, ['💛', '✨', '🌼'], 6);
    });
  });

  /* --------------------------------------------------------------------------
     9. Interactive Pastel Birthday Cake & Candles
     -------------------------------------------------------------------------- */
  const cakeIllustration = document.getElementById('cakeIllustration');
  const blowCandlesBtn = document.getElementById('blowCandlesBtn');
  const relightBtn = document.getElementById('relightBtn');
  const wishReveal = document.getElementById('wishReveal');

  blowCandlesBtn?.addEventListener('click', () => {
    if (!cakeIllustration) return;
    cakeIllustration.setAttribute('data-lit', 'false');
    blowCandlesBtn.hidden = true;
    if (relightBtn) relightBtn.hidden = false;
    if (wishReveal) wishReveal.hidden = false;
    triggerBurst(
      cakeIllustration,
      ['🎉', '🌻', '💛', '✨', '🎂', '🐝', '🌼'],
      26
    );
  });

  relightBtn?.addEventListener('click', () => {
    if (!cakeIllustration) return;
    cakeIllustration.setAttribute('data-lit', 'true');
    relightBtn.hidden = true;
    if (blowCandlesBtn) blowCandlesBtn.hidden = false;
    if (wishReveal) wishReveal.hidden = true;
  });

  /* --------------------------------------------------------------------------
     10. Keepsake Note Back to Akil (localStorage + Copy for WhatsApp)
     -------------------------------------------------------------------------- */
  const NOTES_KEY = 'ajay-akil-notes-v1';
  const noteForm = document.getElementById('noteForm');
  const noteInput = document.getElementById('ajayNote');
  const copyNoteBtn = document.getElementById('copyNoteBtn');
  const noteStatus = document.getElementById('noteStatus');
  const savedNotesWrap = document.getElementById('savedNotes');
  const savedNotesList = document.getElementById('savedNotesList');

  function loadNotes() {
    try {
      const parsed = JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function renderNotes() {
    const notes = loadNotes();
    if (!savedNotesWrap || !savedNotesList) return;
    savedNotesList.innerHTML = '';
    if (notes.length === 0) {
      savedNotesWrap.hidden = true;
      return;
    }
    savedNotesWrap.hidden = false;
    notes.slice(0, 6).forEach((entry) => {
      const li = document.createElement('li');
      const body = document.createElement('span');
      body.textContent = entry.text;
      const time = document.createElement('span');
      time.className = 'saved-note-time';
      time.textContent = entry.time;
      li.appendChild(body);
      li.appendChild(time);
      savedNotesList.appendChild(li);
    });
  }

  renderNotes();

  noteForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = (noteInput?.value || '').trim();
    if (!text) {
      if (noteStatus) noteStatus.textContent = 'Write a sweet little line first ✉️';
      noteInput?.focus();
      return;
    }
    const notes = loadNotes();
    const stamp = new Date().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    notes.unshift({ text, time: `Saved ${stamp}` });
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes.slice(0, 12)));
    } catch {
      // Ignore storage errors
    }
    renderNotes();
    if (noteStatus) noteStatus.textContent = 'Saved right here on your birthday keepsake 💛';
    triggerBurst(noteForm.querySelector('button[type="submit"]'), ['💛', '✨', '🌻'], 10);
  });

  copyNoteBtn?.addEventListener('click', async () => {
    const draft = (noteInput?.value || '').trim();
    const fallbackNote = loadNotes()[0]?.text || '';
    const textToCopy = draft || fallbackNote;
    if (!textToCopy) {
      if (noteStatus) noteStatus.textContent = 'Type your message first, then copy it for Akil 📝';
      noteInput?.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(textToCopy);
      if (noteStatus) noteStatus.textContent = 'Copied! Paste it right into WhatsApp for Akil 💛';
    } catch {
      if (noteStatus) noteStatus.textContent = 'Select your message above and copy it to send to Akil 💛';
    }
  });

  /* --------------------------------------------------------------------------
     11. Scroll-Driven Reveal Fallback (IntersectionObserver)
     Only runs when native scroll-driven view() timeline isn't supported.
     -------------------------------------------------------------------------- */
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    !prefersReducedMotion() &&
    'IntersectionObserver' in window
  ) {
    const targets = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    targets.forEach((el) => {
      el.classList.add('io-ready');
      io.observe(el);
    });
  }
})();
