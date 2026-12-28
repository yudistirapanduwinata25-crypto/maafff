
/* SOFT RAIN ANIMATION */

const rain = document.getElementById("rain");

for (let i = 0; i < 42; i++) {

    const drop = document.createElement("span");

    drop.className = "drop";

    drop.style.left =
        Math.random() * 100 + "%";

    drop.style.animationDuration =
        (1 + Math.random() * 1.8) + "s";

    drop.style.animationDelay =
        Math.random() * 3 + "s";

    drop.style.opacity =
        0.10 + Math.random() * 0.25;

    rain.appendChild(drop);

}


/* REVEAL ANIMATION */

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.14
    }

);


document.querySelectorAll(
    ".message-card, .ending"
).forEach((item) => {

    observer.observe(item);

});
