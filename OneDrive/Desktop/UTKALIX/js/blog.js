
/*=====================================================
                UTKALIX BLOG JAVASCRIPT
======================================================*/

document.addEventListener("DOMContentLoaded", function () {


    /*=================================================
                    ELEMENTS
    =================================================*/

    const searchInput = document.getElementById("blogSearch");

    const searchButton = document.getElementById("searchButton");

    const categoryButtons =
        document.querySelectorAll(".category-btn");

    const blogCards =
        document.querySelectorAll(".blog-card");

    const noResults =
        document.getElementById("noResults");

    const backToTop =
        document.getElementById("backToTop");

    const newsletterForm =
        document.querySelector(".newsletter-form");


    /*=================================================
                BLOG FILTER FUNCTION
    =================================================*/

    function filterBlogs() {

        const searchText =
            searchInput
                ? searchInput.value.toLowerCase().trim()
                : "";

        const activeCategory =
            document
                .querySelector(".category-btn.active")
                ?.getAttribute("data-category") || "all";


        let visibleBlogs = 0;


        blogCards.forEach(function (card) {

            const category =
                card.getAttribute("data-category")
                ?.toLowerCase() || "";

            const title =
                card.getAttribute("data-title")
                ?.toLowerCase() || "";

            const content =
                card.querySelector(".blog-content")
                    ?.innerText
                    .toLowerCase() || "";


            const categoryMatch =
                activeCategory === "all" ||
                category === activeCategory;


            const searchMatch =
                searchText === "" ||
                title.includes(searchText) ||
                content.includes(searchText) ||
                category.includes(searchText);


            if (categoryMatch && searchMatch) {

                card.style.display = "block";

                visibleBlogs++;

                setTimeout(function () {

                    card.style.opacity = "1";

                    card.style.transform =
                        "translateY(0)";

                }, 20);

            } else {

                card.style.opacity = "0";

                card.style.transform =
                    "translateY(20px)";

                setTimeout(function () {

                    card.style.display = "none";

                }, 250);

            }

        });


        /*=============================================
                    NO RESULTS MESSAGE
        =============================================*/

        if (noResults) {

            if (visibleBlogs === 0) {

                noResults.style.display = "block";

            } else {

                noResults.style.display = "none";

            }

        }

    }


    /*=================================================
                CATEGORY BUTTONS
    =================================================*/

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            /* Remove active */

            categoryButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });


            /* Add active */

            this.classList.add("active");


            /* Filter */

            filterBlogs();


        });

    });


    /*=================================================
                    SEARCH INPUT
    =================================================*/

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterBlogs
        );

    }


    /*=================================================
                    SEARCH BUTTON
    =================================================*/

    if (searchButton) {

        searchButton.addEventListener(
            "click",
            filterBlogs
        );

    }


    /*=================================================
                    ENTER KEY SEARCH
    =================================================*/

    if (searchInput) {

        searchInput.addEventListener(
            "keydown",
            function (event) {

                if (event.key === "Enter") {

                    event.preventDefault();

                    filterBlogs();

                }

            }
        );

    }


    /*=================================================
                SCROLL REVEAL ANIMATION
    =================================================*/

    const revealElements =
        document.querySelectorAll(
            ".blog-card, .featured-blog, .newsletter-box, .cta-content"
        );


    revealElements.forEach(function (element) {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(35px)";

        element.style.transition =
            "opacity .7s ease, transform .7s ease";

    });


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(function (element) {

        observer.observe(element);

    });


    /*=================================================
                BACK TO TOP BUTTON
    =================================================*/

    if (backToTop) {

        window.addEventListener(
            "scroll",
            function () {

                if (window.scrollY > 500) {

                    backToTop.classList.add("show");

                } else {

                    backToTop.classList.remove("show");

                }

            }
        );


        backToTop.addEventListener(
            "click",
            function () {

                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );

    }


    /*=================================================
                NEWSLETTER FORM
    =================================================*/

    if (newsletterForm) {

        newsletterForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const emailInput =
                    newsletterForm.querySelector(
                        'input[type="email"]'
                    );


                if (!emailInput) {

                    return;

                }


                const email =
                    emailInput.value.trim();


                if (email === "") {

                    alert(
                        "Please enter your email address."
                    );

                    return;

                }


                /* Simple email validation */

                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                if (!emailPattern.test(email)) {

                    alert(
                        "Please enter a valid email address."
                    );

                    return;

                }


                alert(
                    "Thank you for subscribing to the UTKALIX newsletter!"
                );


                newsletterForm.reset();

            }
        );

    }


    /*=================================================
                BLOG CARD HOVER EFFECT
    =================================================*/

    blogCards.forEach(function (card) {

        card.addEventListener(
            "mouseenter",
            function () {

                this.style.transition =
                    "transform .35s ease, box-shadow .35s ease";

            }
        );

    });


    /*=================================================
                INITIAL BLOG LOAD
    =================================================*/

    filterBlogs();


});

