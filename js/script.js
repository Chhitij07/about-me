document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animated in
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => scrollObserver.observe(el));


    // 2. Contextual Drawer (Deep Dives) Logic
    const drawerOverlay = document.getElementById('side-drawer');
    const drawerBody = document.getElementById('drawer-body');
    const drawerCloseBtn = document.querySelector('.drawer-close');
    const impactCards = document.querySelectorAll('.impact-card');

    // Function to open drawer and inject content
    const openDrawer = (modalId) => {
        const template = document.getElementById(`data-${modalId}`);
        if(template) {
            drawerBody.innerHTML = template.innerHTML;
            drawerOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
            
            // Re-trigger slideUp animation on content inject
            const content = drawerBody.querySelector('.deep-dive-content');
            if(content) {
                content.style.animation = 'none';
                content.offsetHeight; /* trigger reflow */
                content.style.animation = null; 
            }
        }
    };

    // Function to close drawer
    const closeDrawer = () => {
        drawerOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
        // Clear content after animation
        setTimeout(() => {
            drawerBody.innerHTML = '';
        }, 400); // matches CSS transition duration
    };

    // Attach listeners to cards
    impactCards.forEach(card => {
        card.addEventListener('click', () => {
            const modalId = card.getAttribute('data-modal');
            openDrawer(modalId);
        });
    });

    // Attach listeners to close button and overlay background
    drawerCloseBtn.addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', (e) => {
        // If the click is strictly on the dark overlay (not the drawer content)
        if(e.target === drawerOverlay) {
            closeDrawer();
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if(e.key === 'Escape' && drawerOverlay.classList.contains('active')) {
            closeDrawer();
        }
    });

    // 3. Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // Allow default for empty href or non-id links
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    // 4. DNA Interactive Showcase
    const dnaTabs = document.querySelectorAll('.dna-tab');
    const dnaPanes = document.querySelectorAll('.dna-visual-pane');
    let dnaAutoPlay;

    const switchDnaTab = (targetId) => {
        // Remove active class from all
        dnaTabs.forEach(t => t.classList.remove('active'));
        dnaPanes.forEach(p => p.classList.remove('active'));
        
        // Add to target
        const btn = document.querySelector(`.dna-tab[data-target="${targetId}"]`);
        const pane = document.getElementById(targetId);
        if(btn && pane) {
            btn.classList.add('active');
            pane.classList.add('active');
        }
    };

    dnaTabs.forEach(tab => {
        tab.addEventListener('mouseenter', () => {
             clearInterval(dnaAutoPlay); // Stop auto loop on interaction
             const target = tab.getAttribute('data-target');
             switchDnaTab(target);
        });
        // Added focus for accessibility / keyboard nav
        tab.addEventListener('focus', () => {
             clearInterval(dnaAutoPlay);
             const target = tab.getAttribute('data-target');
             switchDnaTab(target);
        });
    });

    // Auto-loop
    let currentDnaIndex = 0;
    const tabTargets = ['dna-dev', 'dna-prod', 'dna-biz'];
    dnaAutoPlay = setInterval(() => {
        if(window.innerWidth <= 768) return; // Disable tab loop on mobile
        currentDnaIndex = (currentDnaIndex + 1) % tabTargets.length;
        switchDnaTab(tabTargets[currentDnaIndex]);
    }, 4000);
});
