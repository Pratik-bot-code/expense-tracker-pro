function showTab(tabId){

const tabs=document.querySelectorAll(".tab-content");

tabs.forEach(tab=>{

tab.style.display="none";

});

document.getElementById(tabId).style.display="block";

const buttons=document.querySelectorAll(".tab-btn");

buttons.forEach(btn=>{

btn.classList.remove("active");

});

event.currentTarget.classList.add("active");

}
/* FAQ */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if(faq !== item){

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});