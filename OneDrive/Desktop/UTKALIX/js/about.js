
/* =====================================================
                    UTKALIX
                  ABOUT PAGE JS
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =================================================
                    NAVBAR SCROLL
    ================================================= */

    const header = document.querySelector("header");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });


    /* =================================================
                    SMOOTH SCROLL
    ================================================= */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =================================================
                    SERVICES DROPDOWN
    ================================================= */

    const dropdown = document.querySelector(".dropdown");

    if (dropdown) {

        const dropdownLink = dropdown.querySelector(":scope > a");

        dropdownLink.addEventListener("click", function (event) {

            /*
                On desktop, services.html can open normally.

                On smaller screens, clicking Services
                toggles the dropdown.
            */

            if (window.innerWidth <= 992) {

                event.preventDefault();

                dropdown.classList.toggle("active");

            }

        });

    }


    /* =================================================
                    CLOSE DROPDOWN
                    WHEN CLICKING OUTSIDE
    ================================================= */

    document.addEventListener("click", function (event) {

        if (
            dropdown &&
            !dropdown.contains(event.target)
        ) {

            dropdown.classList.remove("active");

        }

    });


    /* =================================================
                    REVEAL ANIMATION
    ================================================= */

    const revealElements = document.querySelectorAll(
        ".about-left, .about-right, .story-image, .story-content, .experience-card"
    );


    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );


    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });


    /* =================================================
                    BUTTON CLICK EFFECT
    ================================================= */

    const buttons = document.querySelectorAll(
        ".btn-primary, .btn-secondary, .btn-nav"
    );

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            this.classList.add("button-clicked");

            setTimeout(() => {

                this.classList.remove("button-clicked");

            }, 250);

        });

    });


    /* =================================================
                    COUNTER ANIMATION
    ================================================= */

    const counters = document.querySelectorAll(".hero-info h3");

    counters.forEach(function (counter) {

        const originalText = counter.innerText;

        const number = parseInt(
            originalText.replace(/\D/g, "")
        );

        const suffix = originalText.replace(/[0-9]/g, "");

        if (isNaN(number)) {
            return;
        }

        let current = 0;

        const duration = 1200;

        const increment = Math.max(
            1,
            Math.ceil(number / (duration / 20))
        );


        function updateCounter() {

            current += increment;

            if (current >= number) {

                current = number;

                counter.innerText =
                    current + suffix;

                return;

            }

            counter.innerText =
                current + suffix;

            requestAnimationFrame(updateCounter);

        }

        counter.innerText = "0" + suffix;

        updateCounter();

    });


    /* =================================================
                    CONSOLE MESSAGE
    ================================================= */

    console.log(
        "UTKALIX About Page Loaded Successfully 🚀"
    );

});
