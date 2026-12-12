
/* =================================
   NASIBA & ALIYU WEDDING WEBSITE
   KHALEED GRAPHIC'S
================================= */

// OPEN WEDDING INVITATION

const openButton = document.getElementById("openInvitation");

const openingScreen = document.getElementById("opening");

const mainContent = document.getElementById("mainContent");


openButton.addEventListener("click", function () {

    openingScreen.style.opacity = "0";

    openingScreen.style.transition = "opacity 1s ease";

    setTimeout(function () {

        openingScreen.style.display = "none";

        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1000);

});


// WEDDING COUNTDOWN

// 25 December 2026, after Jumu'ah prayer.
// Exact prayer time will be confirmed separately.

const weddingDate = new Date(
    "2026-12-25T14:00:00+01:00"
).getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const difference = weddingDate - now;


    if (difference <= 0) {

        document.getElementById("days").textContent = "00";

        document.getElementById("hours").textContent = "00";

        document.getElementById("minutes").textContent = "00";

        document.getElementById("seconds").textContent = "00";

        document.querySelector(".countdown-section h2").textContent =
            "The Wedding Day Has Arrived!";

        return;

    }


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );


    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


// START COUNTDOWN

updateCountdown();

setInterval(updateCountdown, 1000);
