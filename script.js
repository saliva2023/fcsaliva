window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});
const cards = document.querySelectorAll(".about-card");

window.addEventListener("scroll", function () {

    cards.forEach(card => {

        const position = card.getBoundingClientRect().top;

        const screen = window.innerHeight;

        if(position < screen - 100){

            card.classList.add("show");

        }

    });

});