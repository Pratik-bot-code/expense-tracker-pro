
/* =====================================================
                UTKALIX CONTACT JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", function(){


    /* =================================================
                    ELEMENTS
    ================================================= */

    const contactForm =
        document.getElementById("contactForm");

    const backToTop =
        document.getElementById("backToTop");



    /* =================================================
                CONTACT FORM
    ================================================= */

    if(contactForm){

        contactForm.addEventListener(
            "submit",
            function(event){

                event.preventDefault();


                const name =
                    document.getElementById("name").value.trim();

                const email =
                    document.getElementById("email").value.trim();

                const phone =
                    document.getElementById("phone").value.trim();

                const service =
                    document.getElementById("service").value;

                const subject =
                    document.getElementById("subject").value.trim();

                const message =
                    document.getElementById("message").value.trim();



                /* =========================================
                        BASIC VALIDATION
                ========================================= */

                if(name === ""){

                    showMessage(
                        "Please enter your full name.",
                        "error"
                    );

                    document.getElementById("name").focus();

                    return;
                }


                if(email === ""){

                    showMessage(
                        "Please enter your email address.",
                        "error"
                    );

                    document.getElementById("email").focus();

                    return;
                }


                /* =========================================
                        EMAIL VALIDATION
                ========================================= */

                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                if(!emailPattern.test(email)){

                    showMessage(
                        "Please enter a valid email address.",
                        "error"
                    );

                    document.getElementById("email").focus();

                    return;
                }


                /* =========================================
                        SERVICE VALIDATION
                ========================================= */

                if(service === ""){

                    showMessage(
                        "Please select a service.",
                        "error"
                    );

                    document.getElementById("service").focus();

                    return;
                }


                /* =========================================
                        MESSAGE VALIDATION
                ========================================= */

                if(message === ""){

                    showMessage(
                        "Please enter your message.",
                        "error"
                    );

                    document.getElementById("message").focus();

                    return;
                }



                /* =========================================
                    TEMPORARY SUCCESS
                ========================================= */

                const submitButton =
                    contactForm.querySelector(
                        ".form-submit"
                    );


                const originalButtonText =
                    submitButton.innerHTML;


                submitButton.disabled = true;


                submitButton.innerHTML =

                    '<i class="fas fa-spinner fa-spin"></i> Sending...';



                /*
                    NOTE:

                    This currently simulates submission.

                    Later we can connect this form
                    to Django/PHP/backend/email service.
                */


                setTimeout(function(){


                    showMessage(
                        "Thank you, " +
                        name +
                        "! Your message has been received. Our team will contact you soon.",
                        "success"
                    );


                    contactForm.reset();


                    submitButton.disabled = false;


                    submitButton.innerHTML =
                        originalButtonText;


                },1000);

            }
        );

    }



    /* =================================================
                MESSAGE FUNCTION
    ================================================= */

    function showMessage(message,type){

        /* Remove existing message */

        const oldMessage =
            document.querySelector(".form-message");

        if(oldMessage){

            oldMessage.remove();

        }


        /* Create message */

        const messageBox =
            document.createElement("div");

        messageBox.className =
            "form-message " + type;


        messageBox.innerHTML =

            `
                <i class="fas ${
                    type === "success"
                    ? "fa-circle-check"
                    : "fa-circle-exclamation"
                }"></i>

                <span>${message}</span>
            `;


        /* Insert before form */

        if(contactForm){

            contactForm.parentNode.insertBefore(
                messageBox,
                contactForm
            );

        }


        /* Auto remove */

        setTimeout(function(){

            messageBox.classList.add("hide");

            setTimeout(function(){

                messageBox.remove();

            },300);

        },5000);

    }



    /* =================================================
                BACK TO TOP
    ================================================= */

    if(backToTop){

        window.addEventListener(
            "scroll",
            function(){

                if(window.scrollY > 500){

                    backToTop.classList.add("show");

                }else{

                    backToTop.classList.remove("show");

                }

            }
        );


        backToTop.addEventListener(
            "click",
            function(){

                window.scrollTo({

                    top:0,

                    behavior:"smooth"

                });

            }
        );

    }



    /* =================================================
                SCROLL REVEAL
    ================================================= */

    const revealElements =
        document.querySelectorAll(
            ".contact-card, .service-item, .business-card, .social-card, .contact-form-card"
        );


    revealElements.forEach(function(element){

        element.classList.add("scroll-hidden");

    });



    const observer =
        new IntersectionObserver(
            function(entries){

                entries.forEach(function(entry){

                    if(entry.isIntersecting){

                        entry.target.classList.add(
                            "scroll-visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold:0.12
            }
        );


    revealElements.forEach(function(element){

        observer.observe(element);

    });



    /* =================================================
                INPUT FOCUS EFFECT
    ================================================= */

    const inputs =
        document.querySelectorAll(
            ".input-wrapper input, .input-wrapper select, .textarea-wrapper textarea"
        );


    inputs.forEach(function(input){

        input.addEventListener(
            "focus",
            function(){

                const parent =
                    this.closest(
                        ".input-wrapper, .textarea-wrapper"
                    );


                if(parent){

                    parent.classList.add(
                        "input-focused"
                    );

                }

            }
        );


        input.addEventListener(
            "blur",
            function(){

                const parent =
                    this.closest(
                        ".input-wrapper, .textarea-wrapper"
                    );


                if(parent){

                    parent.classList.remove(
                        "input-focused"
                    );

                }

            }
        );

    });



    /* =================================================
                PHONE NUMBER FORMATTING
    ================================================= */

    const phoneInput =
        document.getElementById("phone");


    if(phoneInput){

        phoneInput.addEventListener(
            "input",
            function(){

                let value =
                    this.value.replace(
                        /[^0-9+ ]/g,
                        ""
                    );


                this.value = value;

            }
        );

    }



    /* =================================================
                SMOOTH ANCHOR SCROLL
    ================================================= */

    const anchorLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    anchorLinks.forEach(function(link){

        link.addEventListener(
            "click",
            function(event){

                const targetId =
                    this.getAttribute("href");


                if(
                    targetId === "#" ||
                    !targetId
                ){

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if(target){

                    event.preventDefault();


                    const header =
                        document.querySelector(
                            ".site-header"
                        );


                    const headerHeight =
                        header
                        ? header.offsetHeight
                        : 0;


                    const position =
                        target.getBoundingClientRect().top +
                        window.scrollY -
                        headerHeight -
                        20;


                    window.scrollTo({

                        top:position,

                        behavior:"smooth"

                    });

                }

            }
        );

    });



    /* =================================================
                PAGE LOAD ANIMATION
    ================================================= */

    const heroContent =
        document.querySelector(
            ".contact-hero-content"
        );


    if(heroContent){

        heroContent.classList.add(
            "hero-loaded"
        );

    }

});

