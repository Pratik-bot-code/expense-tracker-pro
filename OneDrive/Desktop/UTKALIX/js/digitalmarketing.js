/*==================================================
            UTKALIX DIGITAL MARKETING
==================================================*/

document.addEventListener("DOMContentLoaded", function () {

    /*==============================
            STICKY HEADER
    ==============================*/

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.style.background = "rgba(255,255,255,.97)";
            header.style.boxShadow = "0 10px 35px rgba(0,0,0,.08)";
            header.style.backdropFilter = "blur(18px)";

        } else {

            header.style.background = "rgba(255,255,255,.85)";
            header.style.boxShadow = "none";

        }

    });

    /*==============================
            SMOOTH SCROLL
    ==============================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    /*==============================
            FAQ
    ==============================*/

    /* FAQ */

const faqs = document.querySelectorAll(".faq-item");

faqs.forEach(faq => {

    const question = faq.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqs.forEach(item => {

            if(item !== faq){

                item.classList.remove("active");

            }

        });

        faq.classList.toggle("active");

    });

});

    /*==============================
            COUNTER
    ==============================*/

    const counters = document.querySelectorAll(".stat-card h2");

    const animateCounter = (counter) => {

        const target = parseInt(counter.innerText);

        let count = 0;

        const speed = target / 100;

        const update = () => {

            count += speed;

            if (count < target) {

                counter.innerText = Math.ceil(count) + "+";

                requestAnimationFrame(update);

            } else {

                counter.innerText = target + "+";

            }

        };

        update();

    };

    const counterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                counterObserver.unobserve(entry.target);

            }

        });

    });

    counters.forEach(counter => {

        counterObserver.observe(counter);

    });

    /*==============================
            SCROLL REVEAL
    ==============================*/

    const revealItems = document.querySelectorAll(

        ".service-card,.why-card,.process-card,.tool-card,.portfolio-card,.testimonial-card,.price-card"

    );

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {

        threshold: 0.15

    });

    revealItems.forEach(item => {

        item.style.opacity = "0";

        item.style.transform = "translateY(40px)";

        item.style.transition = ".7s ease";

        revealObserver.observe(item);

    });

    /*==============================
            ACTIVE NAV
    ==============================*/

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 150;

            if (window.scrollY >= top) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

});

/*==============================
        BACK TO TOP BUTTON
==============================*/

const topBtn = document.createElement("button");

topBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';

topBtn.className = "backToTop";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.opacity = "1";
        topBtn.style.visibility = "visible";

    } else {

        topBtn.style.opacity = "0";
        topBtn.style.visibility = "hidden";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}); 