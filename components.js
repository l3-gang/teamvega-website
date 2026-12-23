document.addEventListener('DOMContentLoaded', () => {
    const scriptTag = document.querySelector('script[src*="components.js"]');
    const basePath = scriptTag ? (scriptTag.getAttribute('data-base') || '') : '';

    const path = window.location.pathname.replace(/\\/g, '/').toLowerCase();
    const isCurrent = (slug) => {
        if (slug === 'index.html') {
            return (path.endsWith('/') || path.endsWith('/index.html')) && !path.includes('/projects/');
        }
        if (slug === 'projects.html') {
            return path.endsWith('/projects.html') || path.includes('/projects/');
        }
        return path.endsWith('/' + slug);
    };

    const navItems = [
        { href: 'index.html', label: 'Home' },
        { href: 'projects.html', label: 'Projects' },
        { href: 'events.html', label: 'Events' },
        { href: 'gallery.html', label: 'Gallery' },
        { href: 'sponsors.html', label: 'Sponsors' },
        { href: 'team.html', label: 'Team' },
        { href: 'contact.html', label: 'Contact Us' }
    ];

    const navLinksHTML = navItems
        .map((item) => {
            const active = isCurrent(item.href);
            return `<li><a href="${basePath}${item.href}"${active ? ' class="active" aria-current="page"' : ''}>${item.label}</a></li>`;
        })
        .join('');

    const navbarHTML = `
        <nav class="navbar" aria-label="Primary navigation">
            <div class="nav-container">
                <a href="${basePath}index.html" class="logo">
                    <img src="${basePath}Media and Material/VEGA Logo Vector III.png" alt="Team Vega emblem">
                    <span>TEAM <span class="logo-accent">VEGA</span></span>
                </a>

                <button type="button" class="mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <ul class="nav-links">
                    ${navLinksHTML}
                </ul>
            </div>
        </nav>
    `;

    const footerHTML = `
        <footer id="contact">
            <div class="container">
                <div class="footer-grid">
                    <div>
                        <div class="footer-brand">
                            <img src="${basePath}Media and Material/VEGA Logo Vector III.png" alt="Team Vega emblem">
                            <h2>TEAM <span>VEGA</span></h2>
                        </div>
                        <p class="footer-desc">Interdisciplinary collegiate rocketry team at IIT Kharagpur designing, building, and launching high-powered sounding rockets.</p>
                    </div>
                    <div class="footer-col">
                        <h3>Navigation</h3>
                        <ul>
                            <li><a href="${basePath}projects.html">Projects</a></li>
                            <li><a href="${basePath}events.html">Events</a></li>
                            <li><a href="${basePath}sponsors.html">Sponsors</a></li>
                            <li><a href="${basePath}sponsorship.html">Become a Sponsor</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h3>Connect</h3>
                        <ul>
                            <li><a href="mailto:media.teamvega@gmail.com">media.teamvega@gmail.com</a></li>
                            <li><a href="https://www.instagram.com/team._.vega/" target="_blank" rel="noopener noreferrer">Instagram (@team._.vega)</a></li>
                            <li><a href="https://www.linkedin.com/company/team-vega-iitkgp" target="_blank" rel="noopener noreferrer">LinkedIn (Team Vega)</a></li>
                        </ul>
                    </div>
                </div>
                <div class="footer-bottom">
                    <span>&copy; 2026 Team Vega, IIT Kharagpur</span>
                    <span>Contact us at <a href="mailto:media.teamvega@gmail.com">media.teamvega@gmail.com</a></span>
                </div>
            </div>
        </footer>
    `;

    const navPlaceholder = document.getElementById('navbar-placeholder');
    if (navPlaceholder) {
        navPlaceholder.innerHTML = navbarHTML;

        const mobileBtn = navPlaceholder.querySelector('.mobile-menu-btn');
        const navLinks = navPlaceholder.querySelector('.nav-links');

        if (mobileBtn && navLinks) {
            mobileBtn.addEventListener('click', () => {
                const isOpen = mobileBtn.classList.toggle('active');
                navLinks.classList.toggle('active', isOpen);
                mobileBtn.setAttribute('aria-expanded', String(isOpen));
            });

            navLinks.querySelectorAll('a').forEach((link) => {
                link.addEventListener('click', () => {
                    mobileBtn.classList.remove('active');
                    navLinks.classList.remove('active');
                    mobileBtn.setAttribute('aria-expanded', 'false');
                });
            });
        }
    }

    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = footerHTML;
    }
});
