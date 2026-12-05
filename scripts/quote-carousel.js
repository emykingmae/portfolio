// Quote carousel: shows one customer quote at a time, with arrows either side
// to step through the rest. It wraps around at both ends.
//
// Listens on the whole document instead of on each carousel, so it also works
// on locked case studies, where the carousel only appears after unlocking.
(function () {
    function show(carousel, step) {
        const slides = carousel.querySelectorAll(".quote-carousel__slide");
        if (!slides.length) return;

        let current = 0;
        slides.forEach(function (slide, index) {
            if (slide.classList.contains("is-active")) current = index;
        });
        const next = (current + step + slides.length) % slides.length;

        slides[current].classList.remove("is-active", "from-prev", "from-next");
        slides[next].classList.remove("from-prev", "from-next");
        slides[next].classList.add("is-active", step < 0 ? "from-prev" : "from-next");

        const count = carousel.querySelector(".quote-carousel__current");
        if (count) count.textContent = String(next + 1);
    }

    document.addEventListener("click", function (event) {
        const arrow = event.target.closest(".quote-carousel__arrow");
        if (!arrow) return;
        const carousel = arrow.closest(".quote-carousel");
        if (!carousel) return;
        show(carousel, arrow.classList.contains("quote-carousel__arrow--prev") ? -1 : 1);
    });

    // Left and right arrow keys work while focus is anywhere in the carousel.
    document.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        const carousel = event.target.closest && event.target.closest(".quote-carousel");
        if (!carousel) return;
        event.preventDefault();
        show(carousel, event.key === "ArrowLeft" ? -1 : 1);
    });
})();
