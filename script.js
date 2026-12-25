document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for in-page anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                window.scrollTo({
                    top: targetEl.offsetTop - 72,
                    behavior: 'smooth'
                });
            }
        });
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 3-Window Scroll-Choreographed Opening Hero + Lyra Constellation (Vega Last) + Radiating Blob Tips
    const heroDomain = document.getElementById('hero-domain');
    const heroStage = document.getElementById('hero-stage');
    const ambientWash = document.getElementById('hero-ambient-wash');
    const wordLeft = document.getElementById('hero-word-left');
    const wordWe = document.getElementById('hero-word-we');
    const wordAre = document.getElementById('hero-word-are');
    const wordRight = document.getElementById('hero-word-right');
    const emblem = document.getElementById('hero-emblem');
    const subtitle = document.getElementById('hero-subtitle');
    const sponsorBtn = document.getElementById('hero-btn-sponsor');
    const sponsorBtnBg = document.getElementById('hero-btn-sponsor-bg');
    const exploreBtn = document.getElementById('hero-btn-explore');
    const airframeImg = document.getElementById('overview-airframe-img');

    const vegaStarHalo = document.getElementById('vega-star-halo');
    const vegaStarMid = document.getElementById('vega-star-mid');
    const vegaStarCore = document.getElementById('vega-star-core');

    // Stars appear sequentially; namesake Star Vega (alpha) is strictly LAST (0.40 -> 0.42)
    const lyraStars = [
        { el: document.getElementById('lyra-star-gamma'), start: 0.14, end: 0.18 },
        { el: document.getElementById('lyra-star-beta'), start: 0.19, end: 0.23 },
        { el: document.getElementById('lyra-star-zeta'), start: 0.24, end: 0.28 },
        { el: document.getElementById('lyra-star-delta'), start: 0.29, end: 0.33 },
        { el: document.getElementById('lyra-star-epsilon'), start: 0.34, end: 0.38 },
        { el: document.getElementById('lyra-star-vega'), start: 0.40, end: 0.42 }
    ];

    // 7 sequential lines finishing right as VEGA wave + Star Vega illumination start at 0.42
    const lyraLines = [
        { el: document.getElementById('lyra-line-1'), start: 0.16, end: 0.21 },
        { el: document.getElementById('lyra-line-2'), start: 0.21, end: 0.26 },
        { el: document.getElementById('lyra-line-3'), start: 0.26, end: 0.31 },
        { el: document.getElementById('lyra-line-4'), start: 0.30, end: 0.34 },
        { el: document.getElementById('lyra-line-5'), start: 0.32, end: 0.36 },
        { el: document.getElementById('lyra-line-6'), start: 0.36, end: 0.40 },
        { el: document.getElementById('lyra-line-7'), start: 0.38, end: 0.42 }
    ];

    const trails = [
        {
            group: document.getElementById('trail-group-1'),
            aura: document.getElementById('trail-1-aura'),
            core: document.getElementById('trail-1-core'),
            spark: document.getElementById('trail-spark-1'),
            start: 0.28,
            end: 0.56
        },
        {
            group: document.getElementById('trail-group-2'),
            aura: document.getElementById('trail-2-aura'),
            core: document.getElementById('trail-2-core'),
            spark: document.getElementById('trail-spark-2'),
            start: 0.40,
            end: 0.66
        },
        {
            group: document.getElementById('trail-group-3'),
            aura: document.getElementById('trail-3-aura'),
            core: document.getElementById('trail-3-core'),
            spark: document.getElementById('trail-spark-3'),
            start: 0.50,
            end: 0.76
        }
    ];

    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    const win = (p, start, end) => clamp01((p - start) / (end - start));
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const mixHex = (a, b, t) => {
        const pa = parseInt(a.slice(1), 16);
        const pb = parseInt(b.slice(1), 16);
        const ra = (pa >> 16) & 255;
        const ga = (pa >> 8) & 255;
        const ba = pa & 255;
        const rb = (pb >> 16) & 255;
        const gb = (pb >> 8) & 255;
        const bb = pb & 255;
        const r = Math.round(ra + (rb - ra) * t);
        const g = Math.round(ga + (gb - ga) * t);
        const bl = Math.round(ba + (bb - ba) * t);
        return `rgb(${r}, ${g}, ${bl})`;
    };

    if (heroDomain && heroStage && !prefersReducedMotion) {
        document.documentElement.classList.add('js-hero-staged');

        trails.forEach((t) => {
            [t.aura, t.core].forEach((path) => {
                if (path && path.getTotalLength) {
                    const len = path.getTotalLength();
                    path.dataset.len = String(len);
                    path.style.strokeDasharray = `${len}`;
                    path.style.strokeDashoffset = `${len}`;
                }
            });
        });

        lyraLines.forEach((line) => {
            if (line.el && line.el.getTotalLength) {
                const len = line.el.getTotalLength();
                line.el.dataset.len = String(len);
                line.el.style.strokeDasharray = `${len}`;
                line.el.style.strokeDashoffset = `${len}`;
            }
        });
    } else {
        // Reduced-motion fallback: ensure Star Vega renders illuminated immediately
        if (vegaStarHalo) {
            vegaStarHalo.setAttribute('opacity', '0.85');
            vegaStarHalo.setAttribute('transform', 'scale(1.2)');
        }
        if (vegaStarMid) {
            vegaStarMid.setAttribute('opacity', '0.95');
            vegaStarMid.setAttribute('transform', 'scale(1.15)');
        }
        if (vegaStarCore) {
            vegaStarCore.setAttribute('fill', '#ffffff');
            vegaStarCore.setAttribute('transform', 'scale(1.65)');
        }
    }

    let ticking = false;

    // Intro autoscroll: gently plays the hero choreography from the top until the user interacts
    if (!prefersReducedMotion && heroDomain && heroStage && window.scrollY < 5) {
        const AUTOSCROLL_SECONDS = 13;
        let autoActive = true;
        let autoPos = 0;
        let lastTs = null;

        const stopAutoscroll = () => {
            if (!autoActive) return;
            autoActive = false;
            ['wheel', 'touchstart', 'touchmove', 'mousedown', 'keydown'].forEach((evt) => {
                window.removeEventListener(evt, stopAutoscroll);
            });
        };
        ['wheel', 'touchstart', 'touchmove', 'mousedown', 'keydown'].forEach((evt) => {
            window.addEventListener(evt, stopAutoscroll, { passive: true });
        });

        const autoStep = (ts) => {
            if (!autoActive) return;
            const maxScroll = Math.max(1, heroDomain.offsetHeight - heroStage.offsetHeight);
            if (lastTs === null) lastTs = ts;
            const dt = Math.min(0.05, (ts - lastTs) / 1000);
            lastTs = ts;
            autoPos += (maxScroll / AUTOSCROLL_SECONDS) * dt;
            if (autoPos >= maxScroll) {
                window.scrollTo({ top: maxScroll, behavior: 'instant' });
                stopAutoscroll();
                return;
            }
            window.scrollTo({ top: autoPos, behavior: 'instant' });
            window.requestAnimationFrame(autoStep);
        };
        // Short beat of pitch black before the intro starts moving
        window.setTimeout(() => {
            if (autoActive) window.requestAnimationFrame(autoStep);
        }, 600);
    }
    const updateOnScroll = () => {
        const scrollY = window.scrollY;

        if (!prefersReducedMotion && heroDomain && heroStage) {
            const maxScroll = Math.max(1, heroDomain.offsetHeight - heroStage.offsetHeight);
            const p = clamp01(scrollY / maxScroll);

            // 1. Pitch black during first short window (0.00 -> 0.05), then shifts to deep obsidian (#090b14)
            const bgP = easeOut(win(p, 0.05, 0.85));
            const r = Math.round(bgP * 9);
            const g = Math.round(bgP * 11);
            const b = Math.round(bgP * 20);
            const bgColor = `rgb(${r}, ${g}, ${b})`;
            heroStage.style.backgroundColor = bgColor;
            heroDomain.style.backgroundColor = bgColor;

            if (ambientWash) {
                ambientWash.style.opacity = `${(easeOut(win(p, 0.28, 0.76)) * 0.95).toFixed(3)}`;
            }

            // 2. Logo fades in first (0.05 -> 0.13), then distinct sequential left-to-right WE -> ARE -> VEGA (~180px each)
            const logoP = easeOut(win(p, 0.05, 0.13));
            const weP = easeOut(win(p, 0.13, 0.21));
            const areP = easeOut(win(p, 0.21, 0.29));
            const vegaFadeP = easeOut(win(p, 0.29, 0.37));

            // 3. Static text/logo hold while Lyra finishes forming at 0.42 & VEGA gradient wave + Star Vega illumination run (0.42 -> 0.56)
            // 4. Word expansion (0.56 -> 0.76) starts right after wave & illumination complete and finishes WITH Trail 3 at 0.76
            const expandP = easeInOut(win(p, 0.56, 0.76));
            const isDesktop = window.innerWidth > 640;

            if (emblem) {
                const scale = 0.94 + logoP * 0.06 + expandP * 0.06;
                const lift = -expandP * 16;
                emblem.style.opacity = `${logoP.toFixed(3)}`;
                emblem.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
            }

            if (wordWe) {
                wordWe.style.opacity = `${weP.toFixed(3)}`;
            }

            if (wordAre) {
                wordAre.style.opacity = `${areP.toFixed(3)}`;
            }

            if (wordLeft) {
                const shiftX = isDesktop ? -expandP * 68 : 0;
                wordLeft.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
            }

            if (wordRight) {
                const shiftX = isDesktop ? expandP * 68 : 0;
                wordRight.style.opacity = `${vegaFadeP.toFixed(3)}`;
                wordRight.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;

                // Seamless left-to-right gradient wave across fixed VEGA wordmark (0.42 -> 0.56, zero vertical jumping)
                const waveP = win(p, 0.42, 0.56);
                if (waveP > 0 && waveP < 1) {
                    const pos = -20 + waveP * 140;
                    wordRight.classList.add('is-waving');
                    wordRight.style.backgroundImage = `linear-gradient(105deg, #e64980 0%, #e64980 ${(pos - 20).toFixed(1)}%, #ff9ac5 ${(pos - 7).toFixed(1)}%, #ffffff ${pos.toFixed(1)}%, #d8c2ff ${(pos + 7).toFixed(1)}%, #e64980 ${(pos + 20).toFixed(1)}%, #e64980 100%)`;
                } else {
                    wordRight.classList.remove('is-waving');
                    wordRight.style.backgroundImage = '';
                }
            }

            // Lyra constellation sequential star reveal (Vega appears strictly LAST at 0.40 -> 0.42)
            lyraStars.forEach((s) => {
                if (!s.el) return;
                const sp = easeOut(win(p, s.start, s.end));
                s.el.style.opacity = `${sp.toFixed(3)}`;
            });

            // Lyra constellation connecting lines drawn one-by-one (finishes at 0.42 right as wave begins)
            lyraLines.forEach((line) => {
                if (!line.el || !line.el.dataset.len) return;
                const lp = easeInOut(win(p, line.start, line.end));
                const len = parseFloat(line.el.dataset.len);
                line.el.style.strokeDashoffset = `${(len * (1 - lp)).toFixed(1)}`;
            });

            // Pure circular illumination on Star Vega synchronized with VEGA gradient wave (0.42 -> 0.56)
            const vegaHighlight = easeOut(win(p, 0.42, 0.56));
            if (vegaStarHalo) {
                const haloScale = 0.5 + vegaHighlight * 0.7;
                vegaStarHalo.setAttribute('opacity', `${(vegaHighlight * 0.85).toFixed(3)}`);
                vegaStarHalo.setAttribute('transform', `scale(${haloScale.toFixed(3)})`);
            }
            if (vegaStarMid) {
                const midScale = 0.6 + vegaHighlight * 0.55;
                vegaStarMid.setAttribute('opacity', `${(vegaHighlight * 0.95).toFixed(3)}`);
                vegaStarMid.setAttribute('transform', `scale(${midScale.toFixed(3)})`);
            }
            if (vegaStarCore) {
                const coreScale = 1 + vegaHighlight * 0.65;
                vegaStarCore.setAttribute('fill', mixHex('#f2f6ff', '#ffffff', vegaHighlight));
                vegaStarCore.setAttribute('transform', `scale(${coreScale.toFixed(3)})`);
            }

            // Thinner filled glowing streaks + color-matched radiating circular blob tips
            trails.forEach((t) => {
                const tp = easeOut(win(p, t.start, t.end));
                if (t.group) {
                    t.group.style.opacity = `${Math.min(1, tp * 1.35).toFixed(3)}`;
                }
                [t.aura, t.core].forEach((path) => {
                    if (path && path.dataset.len) {
                        const len = parseFloat(path.dataset.len);
                        path.style.strokeDashoffset = `${(len * (1 - tp)).toFixed(1)}`;
                    }
                });
                if (t.spark && t.core && t.core.dataset.len && t.core.getPointAtLength) {
                    const len = parseFloat(t.core.dataset.len);
                    const pt = t.core.getPointAtLength(len * tp);
                    t.spark.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);

                    // Fade in cleanly after launch (0.01 -> 0.08) and fade out before edge exit (0.90 -> 0.99)
                    let sparkOpacity = 0;
                    if (tp > 0.01 && tp < 0.99) {
                        if (tp < 0.08) {
                            sparkOpacity = (tp - 0.01) / 0.07;
                        } else if (tp > 0.90) {
                            sparkOpacity = (0.99 - tp) / 0.09;
                        } else {
                            sparkOpacity = 1;
                        }
                    }
                    t.spark.style.opacity = `${clamp01(sparkOpacity).toFixed(3)}`;
                }
            });

            // Subtitle reveals as expansion completes (0.66 -> 0.77)
            if (subtitle) {
                const subP = easeOut(win(p, 0.66, 0.77));
                subtitle.style.opacity = `${subP.toFixed(3)}`;
                subtitle.style.transform = `translate3d(0, ${((1 - subP) * 14).toFixed(1)}px, 0)`;
                subtitle.style.pointerEvents = subP > 0.5 ? 'auto' : 'none';
            }

            // 5. Become a Sponsor appears first (0.79 -> 0.87) with slower background fill fade-in (0.82 -> 0.95)
            if (sponsorBtn) {
                const spP = easeOut(win(p, 0.79, 0.87));
                sponsorBtn.style.opacity = `${spP.toFixed(3)}`;
                sponsorBtn.style.transform = `translate3d(0, ${((1 - spP) * 12).toFixed(1)}px, 0)`;
                sponsorBtn.style.pointerEvents = spP > 0.4 ? 'auto' : 'none';
            }
            if (sponsorBtnBg) {
                const bgFillP = easeOut(win(p, 0.82, 0.95));
                sponsorBtnBg.style.opacity = `${bgFillP.toFixed(3)}`;
            }

            // Explore Projects appears slightly later (0.89 -> 0.97) with side arrow
            if (exploreBtn) {
                const exP = easeOut(win(p, 0.89, 0.97));
                exploreBtn.style.opacity = `${exP.toFixed(3)}`;
                exploreBtn.style.transform = `translate3d(0, ${((1 - exP) * 12).toFixed(1)}px, 0)`;
                exploreBtn.style.pointerEvents = exP > 0.4 ? 'auto' : 'none';
            }
        }

        if (!prefersReducedMotion && airframeImg) {
            const rect = airframeImg.getBoundingClientRect();
            const viewH = window.innerHeight || 800;
            const rel = Math.max(-1, Math.min(1, (rect.top - viewH * 0.5) / viewH));
            airframeImg.style.transform = `translate3d(${(-rel * 14).toFixed(1)}px, 0, 0)`;
        }

        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }, { passive: true });
    updateOnScroll();

    // Scroll-triggered settle on overview columns
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    if (revealEls.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
        document.documentElement.classList.add('js-scroll-ready');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach((el) => observer.observe(el));
    }

    // Keyboard support for simulation lightbox modals
    const modal = document.getElementById('lightboxModal');
    if (modal) {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
            }
        });
    }

    /* ==========================================================================
       Reusable Expandable Showcase Block (Configurable Color, Tint, Image, Copy)
       Usage: window.TeamVega.renderExpandableShowcase(containerOrSelector, items)
       Each item: { name, href, image, description, color, tintIntensity? }
       ========================================================================== */
    const hexToHsl = (hex) => {
        const clean = String(hex || '#ff7ae0').replace('#', '').trim();
        const full = clean.length === 3
            ? clean.split('').map((c) => c + c).join('')
            : clean.padEnd(6, '0').slice(0, 6);
        const r = parseInt(full.slice(0, 2), 16) / 255;
        const g = parseInt(full.slice(2, 4), 16) / 255;
        const b = parseInt(full.slice(4, 6), 16) / 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const l = (max + min) / 2;
        let h = 0;
        let s = 0;
        if (max !== min) {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
            else if (max === g) h = ((b - r) / d + 2) / 6;
            else h = ((r - g) / d + 4) / 6;
        }
        return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
    };

    const deriveShowcaseTheme = (hexColor) => {
        const { h, s } = hexToHsl(hexColor);
        const sat = Math.max(42, Math.min(96, s));
        const shiftH = (h + 340) % 360; // subtle analogous shift for gradual gradient richness
        return {
            theme: `hsl(${h}, ${Math.min(100, sat + 8)}%, 80%)`,
            inkRest: `hsl(${shiftH}, ${Math.round(sat * 0.36)}%, 22%)`,
            tint: `hsl(${h}, ${Math.min(100, sat + 12)}%, 64%)`,
            // Contracted: much lighter, soft mid-tone gradient (slightly darker on top -> lighter on bottom)
            bgTop: `hsl(${shiftH}, ${Math.round(sat * 0.34)}%, 80%)`,
            bgMid: `hsl(${shiftH}, ${Math.round(sat * 0.35)}%, 85%)`,
            bgLow: `hsl(${h}, ${Math.round(sat * 0.36)}%, 90%)`,
            bgBase: `hsl(${h}, ${Math.round(sat * 0.38)}%, 94%)`,
            // Expanded: unchanged richer directional gradient (darker behind left text -> luminous behind right rocket)
            hoverStart: `hsl(${shiftH}, ${Math.round(sat * 0.42)}%, 31%)`,
            hoverMid: `hsl(${shiftH}, ${Math.round(sat * 0.44)}%, 42%)`,
            hoverEnd: `hsl(${shiftH}, ${Math.round(sat * 0.52)}%, 68%)`,
            hoverGlow: `hsl(${h}, ${Math.round(sat * 0.60)}%, 85%)`
        };
    };

    const renderExpandableShowcase = (target, items) => {
        const container = typeof target === 'string' ? document.querySelector(target) : target;
        if (!container || !Array.isArray(items) || items.length === 0) return null;

        container.classList.add('rocket-showcase');
        container.innerHTML = '';

        const firstTheme = deriveShowcaseTheme(items[0].color || '#ff7ae0');
        container.style.setProperty('--showcase-base', firstTheme.bgBase);

        items.forEach((item) => {
            const palette = deriveShowcaseTheme(item.color || '#ff7ae0');
            const tintStrength = typeof item.tintIntensity === 'number' ? item.tintIntensity : 0.52;
            const imgPath = item.image || '';
            const safeCssUrl = encodeURI(imgPath).replace(/'/g, '%27');

            const tab = document.createElement('a');
            tab.className = 'rocket-tab';
            tab.href = item.href || '#';
            tab.style.setProperty('--rocket-theme', item.themeColor || palette.theme);
            tab.style.setProperty('--rocket-ink-rest', item.inkRest || palette.inkRest);
            tab.style.setProperty('--rocket-tint', item.tintColor || palette.tint);
            tab.style.setProperty('--rocket-tint-strength', String(tintStrength));
            tab.style.setProperty('--rocket-bg-top', item.bgTop || palette.bgTop);
            tab.style.setProperty('--rocket-bg-mid', item.bgMid || palette.bgMid);
            tab.style.setProperty('--rocket-bg-low', item.bgLow || palette.bgLow);
            tab.style.setProperty('--rocket-bg-base', item.bgBase || palette.bgBase);
            tab.style.setProperty('--rocket-hover-start', item.hoverStart || palette.hoverStart);
            tab.style.setProperty('--rocket-hover-mid', item.hoverMid || palette.hoverMid);
            tab.style.setProperty('--rocket-hover-end', item.hoverEnd || palette.hoverEnd);
            tab.style.setProperty('--rocket-hover-glow', item.hoverGlow || palette.hoverGlow);
            if (item.spriteHeight) {
                tab.style.setProperty('--rocket-sprite-height', item.spriteHeight);
            }
            if (item.hoverShift) {
                tab.style.setProperty('--rocket-hover-shift', item.hoverShift);
            }

            const visual = document.createElement('div');
            visual.className = 'rocket-tab-visual';
            visual.setAttribute('aria-hidden', 'true');

            const sprite = document.createElement('div');
            sprite.className = 'rocket-tab-sprite';
            sprite.style.setProperty('--rocket-img', `url('${safeCssUrl}')`);

            const img = document.createElement('img');
            img.src = imgPath;
            img.alt = '';

            const tint = document.createElement('span');
            tint.className = 'rocket-tab-tint';

            sprite.appendChild(img);
            sprite.appendChild(tint);
            visual.appendChild(sprite);

            const content = document.createElement('div');
            content.className = 'rocket-tab-content';

            const heading = document.createElement('h2');
            heading.className = 'rocket-tab-name';
            heading.textContent = item.name || '';

            const details = document.createElement('div');
            details.className = 'rocket-tab-details';

            const desc = document.createElement('p');
            desc.textContent = item.description || '';

            details.appendChild(desc);
            content.appendChild(heading);
            content.appendChild(details);

            tab.appendChild(visual);
            tab.appendChild(content);
            container.appendChild(tab);
        });

        return container;
    };

    window.TeamVega = window.TeamVega || {};
    window.TeamVega.renderExpandableShowcase = renderExpandableShowcase;
    window.TeamVega.deriveShowcaseTheme = deriveShowcaseTheme;

    // Homepage Vehicles & Payloads Showcase config (add future vehicles V2, V3, ... here)
    const homeRocketShowcase = document.getElementById('rocket-showcase');
    if (homeRocketShowcase) {
        renderExpandableShowcase(homeRocketShowcase, [
            {
                name: 'V1',
                href: 'projects/inspace-2026.html',
                image: 'Media and Material/V1_viz_cutout.png',
                description: 'High-powered sounding rocket engineered for a 1000m target apogee, presented at IN-SPACe 2026 and BSX 2026.',
                color: '#ff6ed4',
                tintIntensity: 0.48,
                spriteHeight: '224px',
                hoverShift: '132px'
            },
            {
                name: 'Guided Parafoil CanSat',
                href: 'projects/inspace-2026.html',
                image: 'Media and Material/Guidedparafoil_cutout.png',
                description: '1 kg steerable parafoil CAN-7U-SAT payload (deployed from V1) for autonomous guided descent',
                color: '#1e5eff',
                tintIntensity: 0.56,
                spriteHeight: '140px',
                hoverShift: '112px'
            },
            {
                name: 'More Projects',
                href: 'projects.html',
                image: 'Media and Material/Supersonic_cutout.png',
                description: 'Coming Soon™',
                color: '#ff7b1c',
                tintIntensity: 0.48,
                spriteHeight: '220px',
                hoverShift: '132px'
            }
        ]);
    }
});
