/* =========================================================
   HUSTLE INTELLIGENCE
   MASTER JAVASCRIPT
   ========================================================= */

'use strict';


/* =========================================================
   DOM READY
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

    initCursorGlow();
    initMagneticButtons();
    initCardTilt();
    initReadingProgress();
    initScrollReveal();
    initSmoothScrolling();
    initMobileNavigation();
    initSearchOverlay();
    initActiveNavigation();
    initNewsletter();
    initArticleReactions();
    initHeaderScroll();
    initCurrentYear();

});


/* =========================================================
   REDUCED MOTION
   ========================================================= */

const prefersReducedMotion =
    window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;


/* =========================================================
   CURSOR GLOW
   ========================================================= */

function initCursorGlow() {

    if (prefersReducedMotion) return;

    if (
        window.matchMedia(
            '(pointer: coarse)'
        ).matches
    ) {
        return;
    }


    const glow =
        document.createElement('div');

    glow.className =
        'cursor-glow';

    document.body.appendChild(glow);


    let mouseX = 0;
    let mouseY = 0;

    let glowX = 0;
    let glowY = 0;


    document.addEventListener(
        'mousemove',
        event => {

            mouseX =
                event.clientX;

            mouseY =
                event.clientY;

        },
        {
            passive: true
        }
    );


    function animate() {

        glowX +=
            (mouseX - glowX) * 0.12;

        glowY +=
            (mouseY - glowY) * 0.12;


        glow.style.transform =
            `translate3d(
                ${glowX}px,
                ${glowY}px,
                0
            )`;


        requestAnimationFrame(
            animate
        );

    }


    animate();


    const interactive =
        document.querySelectorAll(
            'a, button, .article-card'
        );


    interactive.forEach(element => {

        element.addEventListener(
            'mouseenter',
            () => {

                glow.classList.add(
                    'cursor-glow-active'
                );

            }
        );


        element.addEventListener(
            'mouseleave',
            () => {

                glow.classList.remove(
                    'cursor-glow-active'
                );

            }
        );

    });

}


/* =========================================================
   MAGNETIC BUTTONS
   ========================================================= */

function initMagneticButtons() {

    if (prefersReducedMotion) return;


    const buttons =
        document.querySelectorAll(
            '.magnetic'
        );


    buttons.forEach(button => {

        button.addEventListener(
            'mousemove',
            event => {

                const rect =
                    button.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;


                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;


                button.style.transform =
                    `translate(
                        ${x * 0.12}px,
                        ${y * 0.12}px
                    )`;

            }
        );


        button.addEventListener(
            'mouseleave',
            () => {

                button.style.transform =
                    '';

            }
        );

    });

}


/* =========================================================
   3D CARD TILT
   ========================================================= */

function initCardTilt() {

    if (prefersReducedMotion) return;

    if (
        window.matchMedia(
            '(pointer: coarse)'
        ).matches
    ) {
        return;
    }


    const cards =
        document.querySelectorAll(
            '.article-card'
        );


    cards.forEach(card => {

        card.addEventListener(
            'mousemove',
            event => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;


                const rotateX =
                    ((y - centerY) /
                    centerY) * -3;


                const rotateY =
                    ((x - centerX) /
                    centerX) * 3;


                card.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-10px)`;

            }
        );


        card.addEventListener(
            'mouseleave',
            () => {

                card.style.transform =
                    '';

            }
        );

    });

}


/* =========================================================
   READING PROGRESS
   ========================================================= */

function initReadingProgress() {

    const progress =
        document.querySelector(
            '.reading-progress'
        );


    if (!progress) return;


    let ticking = false;


    function update() {

        const documentHeight =
            document.documentElement
                .scrollHeight -
            window.innerHeight;


        if (documentHeight <= 0) {

            progress.style.width =
                '0%';

            return;

        }


        const percentage =
            (
                window.scrollY /
                documentHeight
            ) * 100;


        progress.style.width =
            `${Math.min(
                100,
                Math.max(0, percentage)
            )}%`;


        ticking = false;

    }


    window.addEventListener(
        'scroll',
        () => {

            if (!ticking) {

                requestAnimationFrame(
                    update
                );

                ticking = true;

            }

        },
        {
            passive: true
        }
    );


    update();

}


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

function initScrollReveal() {

    const elements =
        document.querySelectorAll(
            '.reveal, .reveal-up, .reveal-left, .reveal-right'
        );


    if (!elements.length) return;


    if (prefersReducedMotion) {

        elements.forEach(element => {

            element.classList.add(
                'is-visible'
            );

        });

        return;

    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        !entry.isIntersecting
                    ) {
                        return;
                    }


                    entry.target.classList.add(
                        'is-visible'
                    );


                    observer.unobserve(
                        entry.target
                    );

                });

            },
            {
                threshold: 0.12,
                rootMargin:
                    '0px 0px -60px 0px'
            }
        );


    elements.forEach(element => {

        observer.observe(
            element
        );

    });

}


/* =========================================================
   SMOOTH SCROLLING
   ========================================================= */

function initSmoothScrolling() {

    const links =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    links.forEach(link => {

        link.addEventListener(
            'click',
            event => {

                const targetID =
                    link.getAttribute(
                        'href'
                    );


                if (
                    !targetID ||
                    targetID === '#'
                ) {
                    return;
                }


                const target =
                    document.querySelector(
                        targetID
                    );


                if (!target) return;


                event.preventDefault();


                target.scrollIntoView({
                    behavior:
                        prefersReducedMotion
                            ? 'auto'
                            : 'smooth',

                    block:
                        'start'
                });

            }
        );

    });

}


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

function initMobileNavigation() {

    const menuButton =
        document.querySelector(
            '.menu-toggle'
        );


    const navigation =
        document.querySelector(
            '.main-navigation'
        );


    if (
        !menuButton ||
        !navigation
    ) {
        return;
    }


    menuButton.addEventListener(
        'click',
        () => {

            const isOpen =
                navigation.classList.toggle(
                    'is-open'
                );


            menuButton.classList.toggle(
                'is-active',
                isOpen
            );


            menuButton.setAttribute(
                'aria-expanded',
                String(isOpen)
            );


            document.body.classList.toggle(
                'menu-open',
                isOpen
            );

        }
    );


    navigation
        .querySelectorAll('a')
        .forEach(link => {

            link.addEventListener(
                'click',
                () => {

                    navigation.classList.remove(
                        'is-open'
                    );


                    menuButton.classList.remove(
                        'is-active'
                    );


                    menuButton.setAttribute(
                        'aria-expanded',
                        'false'
                    );


                    document.body.classList.remove(
                        'menu-open'
                    );

                }
            );

        });

}


/* =========================================================
   SEARCH
   ========================================================= */

function initSearchOverlay() {

    const openButton =
        document.querySelector(
            '[data-search-open]'
        );


    const overlay =
        document.querySelector(
            '.search-overlay'
        );


    const closeButton =
        document.querySelector(
            '[data-search-close]'
        );


    const input =
        document.querySelector(
            '.search-input'
        );


    if (
        !openButton ||
        !overlay
    ) {
        return;
    }


    function openSearch() {

        overlay.classList.add(
            'is-open'
        );


        overlay.setAttribute(
            'aria-hidden',
            'false'
        );


        document.body.classList.add(
            'search-open'
        );


        if (input) {

            setTimeout(
                () => input.focus(),
                150
            );

        }

    }


    function closeSearch() {

        overlay.classList.remove(
            'is-open'
        );


        overlay.setAttribute(
            'aria-hidden',
            'true'
        );


        document.body.classList.remove(
            'search-open'
        );

    }


    openButton.addEventListener(
        'click',
        openSearch
    );


    if (closeButton) {

        closeButton.addEventListener(
            'click',
            closeSearch
        );

    }


    document.addEventListener(
        'keydown',
        event => {

            if (
                event.key === 'Escape' &&
                overlay.classList.contains(
                    'is-open'
                )
            ) {

                closeSearch();

            }

        }
    );

}


/* =========================================================
   ACTIVE NAVIGATION
   ========================================================= */

function initActiveNavigation() {

    const sections =
        document.querySelectorAll(
            'section[id]'
        );


    const links =
        document.querySelectorAll(
            '.main-navigation a[href^="#"]'
        );


    if (
        !sections.length ||
        !links.length
    ) {
        return;
    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        !entry.isIntersecting
                    ) {
                        return;
                    }


                    const id =
                        entry.target.id;


                    links.forEach(link => {

                        link.classList.remove(
                            'active'
                        );


                        if (
                            link.getAttribute(
                                'href'
                            ) === `#${id}`
                        ) {

                            link.classList.add(
                                'active'
                            );

                        }

                    });

                });

            },
            {
                threshold:
                    0.35
            }
        );


    sections.forEach(section => {

        observer.observe(
            section
        );

    });

}


/* =========================================================
   HEADER SCROLL
   ========================================================= */

function initHeaderScroll() {

    const header =
        document.querySelector(
            '.site-header'
        );


    if (!header) return;


    let previousScroll =
        window.scrollY;


    let ticking =
        false;


    function update() {

        const currentScroll =
            window.scrollY;


        if (
            currentScroll > 80
        ) {

            header.classList.add(
                'header-scrolled'
            );

        } else {

            header.classList.remove(
                'header-scrolled'
            );

        }


        if (
            currentScroll >
                previousScroll &&
            currentScroll >
                150
        ) {

            header.classList.add(
                'header-hidden'
            );

        } else {

            header.classList.remove(
                'header-hidden'
            );

        }


        previousScroll =
            Math.max(
                currentScroll,
                0
            );


        ticking =
            false;

    }


    window.addEventListener(
        'scroll',
        () => {

            if (!ticking) {

                requestAnimationFrame(
                    update
                );

                ticking = true;

            }

        },
        {
            passive: true
        }
    );

}


/* =========================================================
   NEWSLETTER
   ========================================================= */

function initNewsletter() {

    const forms =
        document.querySelectorAll(
            '.newsletter-form'
        );


    forms.forEach(form => {

        form.addEventListener(
            'submit',
            event => {

                event.preventDefault();


                const email =
                    form.querySelector(
                        'input[type="email"]'
                    );


                const message =
                    form.querySelector(
                        '.form-message'
                    );


                if (
                    !email ||
                    !email.value.trim()
                ) {

                    if (message) {

                        message.textContent =
                            'Enter your email address.';

                    }

                    return;

                }


                if (
                    !email.checkValidity()
                ) {

                    if (message) {

                        message.textContent =
                            'Please enter a valid email address.';

                    }

                    return;

                }


                if (message) {

                    message.textContent =
                        'You are on the list. Welcome to the movement.';

                }


                form.classList.add(
                    'submitted'
                );

            }
        );

    });

}


/* =========================================================
   ARTICLE REACTIONS
   ========================================================= */

function initArticleReactions() {

    const buttons =
        document.querySelectorAll(
            '.reaction-button'
        );


    buttons.forEach(button => {

        button.addEventListener(
            'click',
            () => {

                const reaction =
                    button.dataset.reaction;


                const counter =
                    button.querySelector(
                        'strong'
                    );


                const storageKey =
                    `hi-reaction-${reaction}`;


                if (
                    sessionStorage.getItem(
                        storageKey
                    )
                ) {

                    return;

                }


                let count =
                    Number(
                        counter.textContent
                    ) || 0;


                count++;


                counter.textContent =
                    count;


                button.classList.add(
                    'reaction-selected'
                );


                sessionStorage.setItem(
                    storageKey,
                    'true'
                );

            }
        );

    });

}


/* =========================================================
   CURRENT YEAR
   ========================================================= */

function initCurrentYear() {

    const elements =
        document.querySelectorAll(
            '[data-current-year]'
        );


    elements.forEach(element => {

        element.textContent =
            new Date()
                .getFullYear();

    });

}


/* =========================================================
   PAGE LOADED
   ========================================================= */

window.addEventListener(
    'load',
    () => {

        document.body.classList.add(
            'page-loaded'
        );

    }
);
