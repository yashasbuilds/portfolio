document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('navbar');
    const progressBar = document.createElement('div');
    progressBar.id = 'progress-bar';
    document.body.appendChild(progressBar);

    // --- 1. CUSTOM CURSOR LOGIC (Desktop Focus) ---
    const cursorFollower = document.querySelector('.cursor-follower');

    /** Handles moving the follower to follow the actual mouse position */
    function handleMouseMove(e) {
        // Only execute complex logic if screen width is large enough for "desktop" feel
        if (window.innerWidth > 768) {
            cursorFollower.style.left = `${e.clientX}px`;
            cursorFollower.style.top = `${e.clientY}px`;
        } else {
             // On mobile, the cursor follower is usually disruptive or unnecessary.
             cursorFollower.style.opacity = '0';
        }
    }

    document.addEventListener('mousemove', handleMouseMove);


    // --- 2. TYPEWRITER EFFECT (Hero Section) ---
    const typedElement = document.getElementById('tagline-typed');
    const phrases = [
        "Clean, Functional Digital experiences.",
        "Polished User Interfaces and Systems.",
        "Solutions that scale and perform."
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        let text = '';

        if (isDeleting) {
            // Deleting characters
            text = currentPhrase.substring(0, Math.max(0, charIndex - 1));
            charIndex--;
        } else {
            // Typing characters
            text = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        typedElement.textContent = text;

        let typeSpeed = isDeleting ? 80 : 120;

        if (!isDeleting && charIndex === phrases[phraseIndex].length) {
            // Pause when finished typing a phrase
            typeSpeed = 2000;
            setTimeout(() => isDeleting = true, typeSpeed);
        } else if (isDeleting && charIndex === 0) {
            // Move to next phrase
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500; // Short pause before starting next phrase
        }

        setTimeout(type, typeSpeed);
    }

    // Start the typing animation after a slight delay
    setTimeout(() => {
        type();
    }, 500);


    // --- 3. SCROLL PROGRESS BAR & ANIMATIONS ---

    /** Updates the progress bar based on scroll position */
    window.addEventListener('scroll', () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        let scrolled = window.scrollY;
        let progress = (scrolled / totalHeight) * 100;

        progressBar.style.width = `${progress}%`;
    });


    /** Sticky Navbar Blur Effect */
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });


    /** Scroll Reveal Animation for Elements */
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null, // viewport as the root
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of element is visible
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the delay class if it exists in data attribute for staggering
                let delayClass = entry.target.getAttribute('data-animation-delay') ? `delay-${entry.target.dataset.animationDelay}` : '';

                // Manually trigger fade-in logic by adding a temporary class (since CSS handles the animation)
                 if (entry.target.classList.contains('animated-card')) {
                     setTimeout(() => {
                        entry.target.style.opacity = 1;
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);

                 } else {
                    // For general section headers/containers, the CSS :nth-child or JS handles it, but for safety:
                     entry.target.style.opacity = 1;
                 }


                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all elements that need fade-in effect (general sections)
    document.querySelectorAll('.fade-in').forEach(el => {
         observer.observe(el);
    });

     // Also observe project cards and skills for initial load animation
    const cardElements = document.querySelectorAll('.animated-card');
     cardElements.forEach((el, index) => {
        // Manually apply delay styles if the data attribute is missing or needs calculation
         if (index > 0 && !el.getAttribute('data-animation-delay')) {
            const delaySeconds = Math.min(2, index * 0.1); // Staggering up to 2 seconds total
             el.style.setProperty('--animation-delay', `${delaySeconds}s`);
         } else if (index === 0) {
              // First item starts immediately visible or slightly delayed
              el.style.opacity = 1; 
         }
        observer.observe(el);
    });

});
