// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});

// Scroll-based background logo fade, propagating flame streaks, and VEGA letter gradient shift
document.addEventListener('DOMContentLoaded', () => {
    const bgLogo = document.getElementById('bg-logo');
    const heroBg = document.getElementById('hero-bg-container');
    const vegaLetters = document.querySelectorAll('.vega-letter');

    // Get SVG gradient stop elements
    const gradStops = [];
    for (let i = 1; i <= 4; i++) {
        gradStops.push({
            s1: document.getElementById(`stop${i}-1`),
            s2: document.getElementById(`stop${i}-2`),
            s3: document.getElementById(`stop${i}-3`),
            s4: document.getElementById(`stop${i}-4`)
        });
    }

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // 1. Dynamic Opacity for background logo (subtle opacity for optimal text readability)
        if (bgLogo) {
            const opacity = Math.max(0, 0.2 - (scrollY / 1000));
            bgLogo.style.opacity = opacity;
        }

        // Parallax depth shift for background container
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrollY * 0.2}px)`;
        }

        // 2. Symmetric flame streaks propagation (smooth fade in)
        const streakOpacity = Math.min(1, Math.max(0, (scrollY - 10) / 100)); // Smooth fade in over 100px
        const pulseProgress = scrollY > 10 ? ((scrollY - 10) * 0.2) % 130 : 0;
        
        // Strict Purple/Violet Theme for Streaks: Hue 260° to 300°
        const purpleBaseHue = 260 + ((scrollY * 0.12) % 40);

        gradStops.forEach((stops, idx) => {
            if (stops.s1 && stops.s2 && stops.s3 && stops.s4) {
                if (streakOpacity <= 0) {
                    stops.s1.setAttribute('offset', '0%');
                    stops.s2.setAttribute('offset', '0%');
                    stops.s3.setAttribute('offset', '0%');
                    stops.s4.setAttribute('offset', '0%');
                    stops.s2.setAttribute('stop-opacity', '0');
                    stops.s3.setAttribute('stop-opacity', '0');
                    return;
                }

                // Symmetrical pairs
                const pairIdx = (idx === 0 || idx === 3) ? 0 : 1;
                const lineOffset = (pulseProgress + pairIdx * 15) % 130;
                
                stops.s1.setAttribute('offset', `${Math.max(0, lineOffset - 25)}%`);
                stops.s2.setAttribute('offset', `${Math.min(100, Math.max(0, lineOffset))}%`);
                stops.s3.setAttribute('offset', `${Math.min(100, Math.max(0, lineOffset + 25))}%`);
                stops.s4.setAttribute('offset', `${Math.min(100, Math.max(0, lineOffset + 45))}%`);

                // Smooth fade-in
                stops.s2.setAttribute('stop-opacity', streakOpacity * 0.95);
                stops.s3.setAttribute('stop-opacity', streakOpacity * 0.95);

                // Purple/Violet stop colors for the flame streaks
                const hue = 260 + ((purpleBaseHue + pairIdx * 12) % 40);
                stops.s2.setAttribute('stop-color', `hsl(${hue}, 95%, 78%)`);
                stops.s3.setAttribute('stop-color', `hsl(${hue + 20}, 100%, 68%)`);
            }
        });

        // 3. Scroll-dynamic STRICT BLOOD RED gradient shift for each letter of VEGA
        if (vegaLetters.length > 0) {
            // Smooth red oscillation using a sine wave (avoids abrupt modulo wrapping)
            const redWave = Math.sin(scrollY * 0.005) * 6; 
            
            vegaLetters.forEach((letter, index) => {
                const hueStart = (360 + 2 + redWave + index * 3) % 360; // Sweeps smoothly within blood red zone
                const hueEnd = (hueStart + 8) % 360;
                letter.style.backgroundImage = `linear-gradient(135deg, hsl(${hueStart}, 100%, 60%), hsl(${hueEnd}, 100%, 35%))`;
            });
        }
    }, { passive: true });
});


