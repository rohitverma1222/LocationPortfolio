/* ==========================================================================
   Main Application: Scroll-Journey Engine, Intro Curtain & Resume Data
   ========================================================================== */

(function () {
  const RESUME = {
    experience: [
      {
        company: 'Hero Fincorp',
        role: 'Software Engineer · Gurgaon',
        period: 'Aug 2026 – Present',
        current: true,
        points: [
          'Built a centralized CKYC platform integrating CERSAI APIs with 30 consuming systems (12 LOBs, 18 LOS), replacing 30 independent integrations with one.',
          'Upgraded CKYC APIs, improving customer verification efficiency by 30% and reducing API failure rates by 25%.',
          'Automated the S3 document lifecycle, eliminating manual deletion of unmasked originals and contributing to 12 crore INR in annual cost savings.',
          'Developed a Python pipeline using S3 Inventory and batch processing to mask Aadhaar documents in bulk, reducing manual processing effort by 80%.'
        ],
        metrics: [
          { value: '₹12 Cr', label: 'Annual savings' },
          { value: '30', label: 'Systems unified' },
          { value: '−80%', label: 'Manual effort' }
        ],
        stack: ['Python', 'AWS S3', 'S3 Inventory', 'CERSAI APIs', 'Batch']
      },
      {
        company: 'Algoworks',
        role: 'Software Engineer · Noida',
        period: 'July 2025 – July 2026',
        current: false,
        points: [
          'Developed high-throughput services handling 10K+ requests/min to improve transaction throughput by 10% and reduce infrastructure costs by 5%.',
          'Built a scalable Gen-AI RAG solution to automate enterprise workflows, reducing manual effort by 150+ hours annually and lowering operational overhead by 12%.',
          'Designed a multi-tenant API configuration framework to streamline client onboarding and improve integration setup efficiency by 25%.',
          'Containerized legacy ETL pipelines using Docker, Kubernetes, Helm, Jenkins, and AWS CloudFormation, improving release velocity by 40% with zero-downtime rollouts.',
          'Led a Groovy runtime upgrade (v5.0.2) for a Discount service platform, reducing execution failures by 20% and improving stability.'
        ],
        metrics: [
          { value: '10K+', label: 'Req / min' },
          { value: '+40%', label: 'Release velocity' },
          { value: '150+h', label: 'Saved / year' }
        ],
        stack: ['Gen-AI RAG', 'Docker', 'Kubernetes', 'Helm', 'CloudFormation', 'Groovy']
      },
      {
        company: 'Comviva',
        role: 'Software Engineer · Gurgaon',
        period: 'Feb 2023 – July 2025',
        current: false,
        points: [
          'Spearheaded an end-to-end modernization initiative, migrating a fragile JSP monolith to scalable Spring Boot microservices, improving frontend load performance by 30%.',
          'Deployed zero-trust Keycloak (SSO, MFA) and custom CSRF protection for 100K+ users, cutting unauthorized access incidents by 25% with zero post-deployment breaches.',
          'Tuned Hibernate connection pooling (DBCP/C3P0) to eliminate thread starvation and connection churn, cutting p95 latency by 10% at peak load.',
          'Built a scalable OTA campaign scheduling platform executing 50+ concurrent promotional workflows for real-time targeted marketing.',
          'Developed backend aggregation and ranking algorithms for a high-visibility "Top Ten" media feature, driving a 15% uplift in premium subscriptions.'
        ],
        metrics: [
          { value: '100K+', label: 'Users secured' },
          { value: '+30%', label: 'Load speed' },
          { value: '+15%', label: 'Subscriptions' }
        ],
        stack: ['Java', 'Spring Boot', 'Keycloak', 'Hibernate', 'Microservices']
      }
    ],

    prints: [
      {
        title: 'Centralized CKYC & S3 Masking',
        desc: 'Consolidated 30 separate LOB/LOS integrations onto a single CERSAI-backed CKYC platform and paired it with automated S3 lifecycle & Python Aadhaar masking pipelines.',
        gold: false,
        metrics: [
          { value: '₹12 Cr', label: 'Cost saved / yr' },
          { value: '+30%', label: 'Verify efficiency' },
          { value: '−25%', label: 'API failures' }
        ],
        stack: ['Python', 'AWS S3', 'Batch', 'REST APIs']
      },
      {
        title: 'Gen-AI RAG & Zero-Downtime ETL',
        desc: 'Automated enterprise workflows with a scalable RAG architecture while containerizing legacy ETL pipelines onto Kubernetes, Helm, Jenkins, and CloudFormation.',
        gold: true,
        metrics: [
          { value: '150+h', label: 'Manual hrs saved' },
          { value: '+40%', label: 'Deploy velocity' },
          { value: '−12%', label: 'Op overhead' }
        ],
        stack: ['Gen-AI RAG', 'Kubernetes', 'Helm', 'Jenkins']
      },
      {
        title: 'Zero-Trust Auth & Modernization',
        desc: 'Migrated a legacy JSP monolith into resilient Spring Boot microservices guarded by Keycloak (SSO, MFA) and custom CSRF protection with zero post-deploy breaches.',
        gold: true,
        metrics: [
          { value: '100K+', label: 'Protected users' },
          { value: '−25%', label: 'Access incidents' },
          { value: '0', label: 'Breaches' }
        ],
        stack: ['Spring Boot', 'Keycloak', 'OAuth2/OIDC', 'CSRF']
      },
      {
        title: 'OTA Scheduler & Top-Ten Ranking',
        desc: 'Engineered concurrent promotional workflow orchestration and backend aggregation/ranking algorithms powering a flagship media discovery surface.',
        gold: false,
        metrics: [
          { value: '50+', label: 'Concurrent flows' },
          { value: '+15%', label: 'Premium uplift' },
          { value: '−10%', label: 'p95 latency' }
        ],
        stack: ['Java', 'Hibernate', 'DBCP/C3P0', 'Kafka']
      }
    ],

    skills: [
      { title: 'Programming', items: ['Java', 'Python', 'SQL', 'JavaScript', 'HTML5', 'CSS'] },
      { title: 'Frameworks', items: ['Spring Boot', 'Hibernate', 'Angular', 'React.js', 'Struts2'] },
      { title: 'Cloud & Containers', items: ['AWS EC2', 'Lambda', 'S3', 'RDS', 'CloudFormation', 'Docker', 'Kubernetes', 'Helm'] },
      { title: 'Databases & Monitoring', items: ['MySQL', 'MongoDB', 'Oracle', 'Grafana', 'Prometheus'] },
      { title: 'Technologies', items: ['REST APIs', 'Microservices', 'JPA', 'Spring MVC', 'JDBC', 'Servlets', 'JSP', 'OAuth2/OIDC', 'Spring Session', 'Kafka'] },
      { title: 'Tools & Practices', items: ['Jenkins', 'GitLab', 'Maven', 'JIRA', 'Ansible', 'CI/CD', 'Agile', 'JUnit', 'Mockito', 'TDD'] }
    ],

    stamps: [
      {
        score: 'WINNER',
        ring: '2023',
        period: 'Hackathon · Algoworks',
        title: 'Algoworks Hackathon 2023',
        desc: 'Built an automated UI prototyping tool that significantly reduced UI design time and frontend development effort.'
      },
      {
        score: '500+',
        ring: 'LEETCODE',
        period: 'Algorithms & DSA',
        title: '500+ LeetCode Problems',
        desc: 'Consistent problem-solving track record focused on Data Structures, time-space tradeoffs, and algorithmic optimization.'
      },
      {
        score: '9.2',
        ring: 'CGPA',
        period: 'Sep 2019 – Jul 2023',
        title: 'Guru Gobind Singh Indraprastha University',
        desc: 'Bachelor of Technology in Computer Science · New Delhi, India.'
      }
    ]
  };

  function renderResume() {
    const roadEl = document.getElementById('experience-road');
    if (roadEl) {
      roadEl.innerHTML = RESUME.experience
        .map(
          (job, idx) => `
          <article class="stop ${job.current ? 'is-current' : ''} reveal" style="--d:${idx * 0.08}s">
            <div class="stop-marker"><span class="stop-glyph" data-stop-glyph="${idx}">•</span></div>
            <div class="paper stop-card">
              <div class="stop-head">
                <div>
                  <div class="stop-period">${job.period}</div>
                  <h3 class="stop-company">${job.company}</h3>
                  <div class="stop-role">${job.role}</div>
                </div>
                ${job.current ? '<span class="tag-now">Current</span>' : ''}
              </div>
              <ul class="stop-points">
                ${job.points.map((pt) => `<li>${pt}</li>`).join('')}
              </ul>
              <div class="stop-foot">
                <div class="metrics">
                  ${job.metrics.map((m) => `<div class="metric"><b>${m.value}</b><span>${m.label}</span></div>`).join('')}
                </div>
                <ul class="chips">
                  ${job.stack.map((s) => `<li>${s}</li>`).join('')}
                </ul>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    }

    const printsEl = document.getElementById('prints-grid');
    if (printsEl) {
      printsEl.innerHTML = RESUME.prints
        .map(
          (pr, idx) => `
          <div class="print reveal" style="--d:${(idx % 2) * 0.09}s">
            <article class="paper print-card ${pr.gold ? 'is-gold' : ''}">
              <div class="print-cartouche">
                <span class="tate" data-print-cartouche="${idx}">印</span>
              </div>
              <div class="print-body">
                <h3 class="print-title">${pr.title}</h3>
                <p class="print-desc">${pr.desc}</p>
                <div class="metrics">
                  ${pr.metrics.map((m) => `<div class="metric"><b>${m.value}</b><span>${m.label}</span></div>`).join('')}
                </div>
                <ul class="chips">
                  ${pr.stack.map((s) => `<li>${s}</li>`).join('')}
                </ul>
              </div>
              <span class="seal" data-print-seal>印</span>
            </article>
          </div>
        `
        )
        .join('');
    }

    const rackEl = document.getElementById('skills-rack');
    if (rackEl) {
      rackEl.innerHTML = RESUME.skills
        .map(
          (sk, idx) => `
          <div class="ema-slot reveal" style="--d:${(idx % 3) * 0.07}s">
            <div class="ema" tabindex="0">
              <span class="ema-string" aria-hidden="true"></span>
              <div class="ema-board">
                <div class="ema-glyph" data-skill-glyph="${idx}">技</div>
                <h3 class="ema-title">${sk.title}</h3>
                <ul class="ema-items">
                  ${sk.items.map((it) => `<li>${it}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        `
        )
        .join('');
    }

    const bookEl = document.getElementById('stamps-book');
    if (bookEl) {
      bookEl.innerHTML = RESUME.stamps
        .map(
          (st, idx) => `
          <div class="page reveal" style="--d:${idx * 0.08}s">
            <article class="paper page-card">
              <div class="stamp">
                <span class="stamp-score">${st.score}</span>
                <span class="stamp-ring">${st.ring}</span>
              </div>
              <div>
                <div class="page-period">${st.period}</div>
                <h3 class="page-inst">${st.title}</h3>
                <p class="page-desc">${st.desc}</p>
              </div>
            </article>
          </div>
        `
        )
        .join('');
    }

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /* Damped Scroll & Camera Engine (sleeps at 0% CPU when settled) */
  function initScrollAndCameraEngine(renderer) {
    const root = document.documentElement;
    const sceneEl = document.querySelector('.scene');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let targetP = 0;
    let currentP = 0;
    let targetCamX = 0;
    let targetCamY = 0;
    let currentCamX = 0;
    let currentCamY = 0;
    let rafId = 0;
    let last = performance.now();

    const clamp01 = (v) => Math.min(1, Math.max(0, v));

    const applyValues = (p, cx, cy) => {
      root.style.setProperty('--p', p.toFixed(4));
      if (sceneEl) {
        sceneEl.style.setProperty('--cam-x', cx.toFixed(4));
        sceneEl.style.setProperty('--cam-y', cy.toFixed(4));
      }
      if (renderer) renderer.setState(p, cx, cy);

      const dayIn = clamp01((p - 0.06) / 0.18);
      const duskIn = clamp01((p - 0.40) / 0.20);
      const nightIn = clamp01((p - 0.65) / 0.20);

      root.style.setProperty('--w-dawn', (1 - dayIn).toFixed(3));
      root.style.setProperty('--w-day', (dayIn * (1 - duskIn)).toFixed(3));
      root.style.setProperty('--w-dusk', (duskIn * (1 - nightIn)).toFixed(3));
      root.style.setProperty('--w-night', nightIn.toFixed(3));

      const phase = nightIn > 0.5 ? 'night' : duskIn > 0.5 ? 'dusk' : dayIn > 0.5 ? 'day' : 'dawn';
      if (root.dataset.phase !== phase) root.dataset.phase = phase;
    };

    const tick = (now) => {
      rafId = 0;
      const dt = Math.min(50, Math.max(8, now - last));
      last = now;

      const scrollEase = prefersReduced ? 1 : 1 - Math.pow(1 - 0.14, dt / 16.667);
      const camEase = prefersReduced ? 1 : 1 - Math.pow(1 - 0.09, dt / 16.667);

      currentP += (targetP - currentP) * scrollEase;
      currentCamX += (targetCamX - currentCamX) * camEase;
      currentCamY += (targetCamY - currentCamY) * camEase;

      const pDone = Math.abs(targetP - currentP) < 0.0003;
      const xDone = Math.abs(targetCamX - currentCamX) < 0.001;
      const yDone = Math.abs(targetCamY - currentCamY) < 0.001;

      if (pDone) currentP = targetP;
      if (xDone) currentCamX = targetCamX;
      if (yDone) currentCamY = targetCamY;

      applyValues(currentP, currentCamX, currentCamY);

      if (!pDone || !xDone || !yDone) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!rafId) {
        last = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const updateTargetScroll = () => {
      const maxScroll = root.scrollHeight - window.innerHeight;
      targetP = maxScroll > 0 ? clamp01(window.scrollY / maxScroll) : 0;
      wake();
    };

    const onPointerMove = (e) => {
      if (prefersReduced) return;
      targetCamX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetCamY = (e.clientY / window.innerHeight - 0.5) * 2;
      wake();
    };

    const onPointerLeave = () => {
      targetCamX = 0;
      targetCamY = 0;
      wake();
    };

    const maxScroll = root.scrollHeight - window.innerHeight;
    targetP = currentP = maxScroll > 0 ? clamp01(window.scrollY / maxScroll) : 0;
    applyValues(currentP, 0, 0);

    window.addEventListener('scroll', updateTargetScroll, { passive: true });
    window.addEventListener('resize', updateTargetScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
  }

  /* Lightweight 3D Tilt on Cards */
  function initCardTilt3D() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;

    document.querySelectorAll('.stop-card, .print-card, .page-card').forEach((card) => {
      card.classList.add('tilt-3d');
      let raf = 0;
      let rx = 0;
      let ry = 0;

      const apply = () => {
        raf = 0;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      };

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        ry = (px - 0.5) * 5;
        rx = (0.5 - py) * 4;
        if (!raf) raf = requestAnimationFrame(apply);
      }, { passive: true });

      card.addEventListener('pointerleave', () => {
        rx = 0;
        ry = 0;
        card.style.transform = '';
      }, { passive: true });
    });
  }

  /* Reveal on Scroll + Active Right-Side Rail Dots */
  function initObservers() {
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              revObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => revObs.observe(el));

      const stations = document.querySelectorAll('[data-station]');
      const railStops = document.querySelectorAll('.rail-stop');
      const secObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.dataset.station;
              railStops.forEach((st) => st.classList.toggle('is-active', st.dataset.stop === id));
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px' }
      );
      stations.forEach((s) => secObs.observe(s));
    } else {
      reveals.forEach((el) => el.classList.add('is-in'));
    }
  }

  /* Intro Curtain Animation & Replay */
  function createIntroController() {
    const curtain = document.getElementById('intro-curtain');
    const emblem = document.getElementById('intro-emblem');
    const caption = document.getElementById('intro-caption');
    const skipBtn = document.getElementById('intro-skip');
    let timer = null;

    function dismiss() {
      if (!curtain) return;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      curtain.classList.add('is-leaving');
      setTimeout(() => {
        curtain.classList.add('is-hidden');
      }, 920);
    }

    function play(theme, durationMs = 2000) {
      if (!curtain || !theme) return;
      if (timer) clearTimeout(timer);
      if (emblem) emblem.textContent = theme.introEmblem;
      if (caption) caption.textContent = theme.introCaption;

      curtain.classList.remove('is-hidden', 'is-leaving');
      curtain.classList.add('is-replaying');
      void curtain.offsetWidth; // trigger reflow to restart SVG stroke animation
      curtain.classList.remove('is-replaying');

      timer = setTimeout(dismiss, durationMs);
    }

    if (curtain) {
      curtain.addEventListener('click', dismiss);
    }
    if (skipBtn) {
      skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dismiss();
      });
    }

    return { play, dismiss };
  }

  /* Live Clock for Active Theme's City */
  function startRegionClock(getTheme) {
    const cityEl = document.getElementById('clock-city');
    const timeEl = document.getElementById('clock-time');

    const tick = () => {
      const theme = getTheme();
      if (!theme || !timeEl || !cityEl) return;
      cityEl.textContent = theme.cityCode;
      try {
        timeEl.textContent = new Intl.DateTimeFormat('en-GB', {
          timeZone: theme.timeZone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date());
      } catch (_) {
        timeEl.textContent = '--:--';
      }
    };

    tick();
    setInterval(tick, 15000);
    return tick;
  }

  function initThemeSystem(renderer, intro) {
    const themes = window.PORTFOLIO_THEMES;
    let activeTheme = themes.global;
    const updateClock = startRegionClock(() => activeTheme);

    function applyTheme(themeId, locationLabel) {
      const t = themes[themeId] || themes.global;
      activeTheme = t;

      document.documentElement.setAttribute('data-theme', t.id);
      document.documentElement.setAttribute('data-hero-dark', t.darkHero ? 'true' : 'false');
      renderer.setTheme(t.id);

      const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };

      setTxt('brand-seal', t.seal);
      setTxt('modal-seal', t.seal);
      setTxt('loc-flag', t.flag);
      setTxt('loc-label', locationLabel || t.country);
      setTxt('hero-eyebrow', t.greeting);
      setTxt('tate-primary', t.tatePrimary);
      setTxt('tate-secondary', t.tateSecondary);
      setTxt('hero-cartouche', t.cartouche);
      setTxt('hero-landmark-note', t.landmark);
      setTxt('hero-coords', t.coords);
      setTxt('footer-motto', t.footerMotto);
      setTxt('footer-region', `${t.country} Theme · ${t.landmark}`);

      setTxt('big-journey', t.big.journey);
      setTxt('big-highlights', t.big.highlights);
      setTxt('big-craft', t.big.craft);
      setTxt('big-stamps', t.big.stamps);
      setTxt('big-lanterns', t.big.lanterns);

      document.querySelectorAll('[data-nav]').forEach((el) => {
        const k = el.dataset.nav;
        if (t.nav[k]) el.textContent = t.nav[k];
      });

      document.querySelectorAll('[data-rail]').forEach((el) => {
        const k = el.dataset.rail;
        if (t.rail[k]) el.textContent = t.rail[k];
      });

      document.querySelectorAll('[data-stop-glyph]').forEach((el) => {
        el.textContent = t.stopGlyphs[Number(el.dataset.stopGlyph)] || '•';
      });

      document.querySelectorAll('[data-skill-glyph]').forEach((el) => {
        el.textContent = t.skillGlyphs[Number(el.dataset.skillGlyph)] || '✦';
      });

      document.querySelectorAll('[data-print-cartouche]').forEach((el) => {
        el.textContent = t.printCartouches[Number(el.dataset.printCartouche)] || t.seal;
      });

      document.querySelectorAll('[data-print-seal]').forEach((el) => {
        el.textContent = t.seal;
      });

      document.querySelectorAll('[data-lantern]').forEach((el) => {
        el.textContent = t.lanternGlyphs[Number(el.dataset.lantern)] || '✦';
      });

      updateClock();
    }

    function initPrivateTester() {
      let panel = null;

      const renderPanel = () => {
        if (panel) {
          panel.hidden = !panel.hidden;
          return;
        }
        panel = document.createElement('aside');
        panel.className = 'tester-panel';
        panel.setAttribute('aria-label', 'Private Location Theme Tester');

        const list = Object.values(themes);
        panel.innerHTML = `
          <div class="tester-head">
            <span>Tester Mode (Private)</span>
            <button type="button" class="tester-close">✕</button>
          </div>
          <div class="tester-grid">
            ${list
              .map(
                (t) => `<button type="button" class="tester-btn ${t.id === activeTheme.id ? 'active' : ''}" data-test-theme="${t.id}">${t.flag} ${t.cityCode} · ${t.landmark.split('·')[0].split('&')[0].trim()}</button>`
              )
              .join('')}
          </div>
          <div class="tester-foot">
            <span>Shortcut: Ctrl+Shift+L</span>
            <button type="button" class="tester-btn" data-test-auto>↻ Auto-Detect</button>
          </div>
        `;

        panel.querySelector('.tester-close').addEventListener('click', () => {
          panel.hidden = true;
        });

        panel.querySelector('.tester-grid').addEventListener('click', (e) => {
          const btn = e.target.closest('[data-test-theme]');
          if (!btn) return;
          const id = btn.dataset.testTheme;
          const t = themes[id] || themes.global;
          applyTheme(t.id, `${t.cityCode} · ${t.country} (Test)`);
          intro.play(t, 1400);
          panel.querySelectorAll('[data-test-theme]').forEach((b) => {
            b.classList.toggle('active', b.dataset.testTheme === t.id);
          });
        });

        panel.querySelector('[data-test-auto]').addEventListener('click', () => {
          runDetection();
        });

        document.body.appendChild(panel);
      };

      // Secret keyboard shortcut (Ctrl+Shift+L or Alt+Shift+L)
      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.altKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
          e.preventDefault();
          renderPanel();
        }
      });

      // Or open via ?test=1 or ?test=in_blr
      const params = new URLSearchParams(window.location.search);
      const testVal = params.get('test');
      if (testVal) {
        const key = testVal.toLowerCase();
        if (themes[key]) {
          applyTheme(key, `${themes[key].cityCode} · ${themes[key].country} (Test)`);
          intro.play(themes[key], 1600);
        }
        renderPanel();
      }
    }

    async function runDetection() {
      // Clear any legacy manual override if previously stored
      try { localStorage.removeItem('portfolio_theme_override'); } catch (_) {}

      const params = new URLSearchParams(window.location.search);
      const testVal = (params.get('test') || '').toLowerCase();
      if (testVal && themes[testVal]) {
        return;
      }

      // Immediately apply timezone match so the intro curtain shows the right emblem with zero flicker
      const tzGuess = window.detectFromTimezone ? window.detectFromTimezone() : { themeId: 'global' };
      const initialTheme = themes[tzGuess.themeId] || themes.global;
      applyTheme(initialTheme.id, initialTheme.country);
      intro.play(initialTheme, 1850);

      // Refine via IP geolocation in the background based on visitor's actual location
      const result = await window.detectVisitorLocation();
      const detected = themes[result.themeId] || themes.global;
      const label = result.city ? `${result.city}, ${detected.country}` : detected.country;
      applyTheme(detected.id, label);
    }

    initPrivateTester();
    runDetection();
  }

  /* In-Page Resume Preview Modal */
  function initResumeModal() {
    const modal = document.getElementById('resume-modal');
    const frame = document.getElementById('resume-frame');
    if (!modal || !frame) return;

    const open = (e) => {
      if (e && (e.metaKey || e.ctrlKey || e.shiftKey)) return; // allow open in new tab
      if (e) e.preventDefault();
      if (!frame.getAttribute('src')) {
        frame.setAttribute('src', frame.dataset.src || 'resume.html');
      }
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    };

    const close = () => {
      modal.hidden = true;
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-open-resume]').forEach((el) => {
      el.addEventListener('click', open);
    });
    modal.querySelectorAll('[data-close-resume]').forEach((el) => {
      el.addEventListener('click', close);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderResume();
    const renderer = new window.SceneRenderer('scene-canvas', 'scene-img-a', 'scene-img-b', 'stars-layer');
    const intro = createIntroController();
    initThemeSystem(renderer, intro);
    initScrollAndCameraEngine(renderer);
    initObservers();
    initCardTilt3D();
    initResumeModal();
  });
})();
