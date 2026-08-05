// ==============================
// Portfolio Nicolas GOALEC
// app.js
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    // Défilement fluide du menu
    const liens = document.querySelectorAll('a[href^="#"]');

    liens.forEach(lien => {

        lien.addEventListener("click", function(e) {

            e.preventDefault();

            const cible = document.querySelector(this.getAttribute("href"));

            if (cible) {
                cible.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

    // Apparition progressive des cartes
    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    }, {
        threshold: 0.2
    });

    document.querySelectorAll(".card, .contact-card").forEach(card => {

        observer.observe(card);

    });

});