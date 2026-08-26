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