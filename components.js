document.addEventListener('DOMContentLoaded', () => {
    const scriptTag = document.querySelector('script[src*="components.js"]');
    const basePath = scriptTag ? (scriptTag.getAttribute('data-base') || '') : '';

    const navbarHTML = `
        <nav class="navbar">
            <div class="nav-container">
                <a href="${basePath}index.html" class="logo" style="text-decoration: none; color: inherit; display: flex; align-items: center; gap: 0.6rem;"><img src="${basePath}Media and Material/VEGA Logo Vector III.png" alt="Vega Logo" style="height: 32px; width: auto;">TEAM <span>VEGA</span></a>
                
                <div class="mobile-menu-btn">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul class="nav-links">
                    <li><a href="${basePath}index.html">Home</a></li>
                    <li><a href="${basePath}projects.html">Projects</a></li>
                    <li><a href="${basePath}events.html">Events</a></li>
                    <li><a href="${basePath}gallery.html">Gallery</a></li>
                    <li><a href="${basePath}sponsors.html">Sponsors</a></li>
                    <li><a href="${basePath}team.html">Team</a></li>
                    <li><a href="${basePath}contact.html">Contact Us</a></li>
                </ul>
            </div>
        </nav>
    `;

    const footerHTML = `
        <footer id="contact">
            <div class="footer-content">
                <h2>TEAM VEGA</h2>
                <p>Contact us at: <a href="mailto:media.teamvega@gmail.com">media.teamvega@gmail.com</a></p>
                <div class="social-links">
                    <a href="https://www.instagram.com/team._.vega/">Instagram</a>
                    <a href="https://www.linkedin.com/company/team-vega-iitkgp">LinkedIn</a>
                </div>
                <p class="copyright">&copy; 2026 Team Vega</p>
            </div>
        </footer>
    `;

    const navPlaceholder = document.getElementById('navbar-placeholder');
    if (navPlaceholder) {
        navPlaceholder.innerHTML = navbarHTML;

        // Mobile Menu Toggle
        const mobileBtn = navPlaceholder.querySelector('.mobile-menu-btn');
        const navLinks = navPlaceholder.querySelector('.nav-links');

        if (mobileBtn && navLinks) {
            mobileBtn.addEventListener('click', () => {
                mobileBtn.classList.toggle('active');
                navLinks.classList.toggle('active');
            });

            // Close menu when a link is clicked
            const links = navLinks.querySelectorAll('a');
            links.forEach(link => {
                link.addEventListener('click', () => {
                    mobileBtn.classList.remove('active');
                    navLinks.classList.remove('active');
                });
            });
        }
    }

    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) footerPlaceholder.innerHTML = footerHTML;
});

