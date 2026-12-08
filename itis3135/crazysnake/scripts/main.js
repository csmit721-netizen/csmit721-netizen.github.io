document.addEventListener("DOMContentLoaded", function () {

    // FEATURE 1: Homepage image slideshow

    const slideImage = document.getElementById("slide-image");
    const nextButton = document.getElementById("next-slide");
    const previousButton = document.getElementById("previous-slide");

    if (slideImage && nextButton && previousButton) {

        const slideImages = [
            {
                src: "images/snake-home-photo.png",
                alt: "A ball python resting on a branch"
            },
            {
                src: "images/snake-coiled.png",
                alt: "A coiled ball python"
            },
            {
                src: "images/snake-mascot-sticker.png",
                alt: "The Crazy Snake mascot"
            }
        ];

        let currentSlide = 0;

        function showSlide() {
            slideImage.src = slideImages[currentSlide].src;
            slideImage.alt = slideImages[currentSlide].alt;
        }

        nextButton.addEventListener("click", function () {
            currentSlide = (currentSlide + 1) % slideImages.length;
            showSlide();
        });

        previousButton.addEventListener("click", function () {
            currentSlide =
                (currentSlide - 1 + slideImages.length) %
                slideImages.length;

            showSlide();
        });
    }


    // FEATURE 2: Product filtering

    const filterButtons = document.querySelectorAll(".filter-button");
    const productCards = document.querySelectorAll(".product-card");
    const filterMessage = document.getElementById("filter-message");

    if (filterButtons.length > 0 && productCards.length > 0) {

        filterButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const selectedFilter = button.dataset.filter;
                let visibleProducts = 0;

                productCards.forEach(function (card) {

                    const category = card.dataset.category;

                    if (selectedFilter === "all" ||
                        category === selectedFilter) {

                        card.classList.remove("hidden");
                        visibleProducts++;

                    } else {
                        card.classList.add("hidden");
                    }
                });

                filterButtons.forEach(function (filterButton) {
                    filterButton.classList.remove("active");
                });

                button.classList.add("active");

                if (filterMessage) {
                    filterMessage.textContent =
                        "Showing " + visibleProducts + " product(s).";
                }
            });
        });
    }


    // FEATURE 3: FAQ accordion

    const faqButtons = document.querySelectorAll(".faq-question");

    faqButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const answer = button.nextElementSibling;
            const isExpanded =
                button.getAttribute("aria-expanded") === "true";

            answer.hidden = isExpanded;

            button.setAttribute(
                "aria-expanded",
                String(!isExpanded)
            );

            button.querySelector("span").textContent =
                isExpanded ? "+" : "−";
        });
    });


    // Demonstration contact form

    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const customerName =
                document.getElementById("customer-name").value.trim();

            if (customerName.length === 0) {
                formMessage.textContent =
                    "Please enter your name.";

                return;
            }

            formMessage.textContent =
                "Thanks, " + customerName +
                "! Your demonstration message is ready.";

            contactForm.reset();
        });
    }

});