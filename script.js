
/* ==========================================
   BIRTHDAY SURPRISE WEBSITE
   STEP 4 - JAVASCRIPT BRAIN
========================================== */


/* ------------------------------------------
   1. TEMPORARY LOGIN DETAILS
   Replace these later with your own details.
------------------------------------------ */

const LOGIN_ID = "Indumathi@1234";
const LOGIN_PASSWORD = "QueenBee@2025";

// Temporary secret code for testing
const SECRET_CODE = "ashok";


/* ------------------------------------------
   2. BIRTHDAY CONTENT
   Replace names, photos and wishes later.
------------------------------------------ */

const birthdayContent = {

    welcomeWish: "A beautiful day, a beautiful soul and seven hearts filled with love. Today is all about celebrating you!",

    groupWish: "",

    members: [

        {
            name: "Member One",
            photo: "assets/person-1.jpg",
            wish: "Your first personal birthday wish will be added here. ❤️"
        },

        {
            name: "Member Two",
            photo: "assets/person-2.jpg",
            wish: "Your second personal birthday wish will be added here. ❤️"
        },

        {
            name: "Member Three",
            photo: "assets/person-3.jpg",
            wish: "Your third personal birthday wish will be added here. ❤️"
        },

        {
            name: "Member Four",
            photo: "assets/person-4.jpg",
            wish: "Your fourth personal birthday wish will be added here. ❤️"
        },

        {
            name: "Member Five",
            photo: "assets/person-5.jpg",
            wish: "Your fifth personal birthday wish will be added here. ❤️"
        },

        {
            name: "Member Six",
            photo: "assets/person-6.jpg",
            wish: "Your sixth personal birthday wish will be added here. ❤️"
        },
{
    name: "Member Seven",
    photo: "assets/person-7.jpg",
    wish: "Your seventh personal birthday wish will be added here. ❤️"
}

    ]

};


/* ------------------------------------------
   3. PAGE ELEMENTS
------------------------------------------ */

const pages = document.querySelectorAll(".page");

const loginForm = document.getElementById("login-form");

const welcomeMessage = document.getElementById("welcome-message");

const groupWishes = document.getElementById("group-wishes");

const wishesGrid = document.getElementById("wishes-grid");

const wishDetailContent =
    document.getElementById("individual-wish-content");

const secretPopup = document.getElementById("secret-popup");

const backgroundMusic =
    document.getElementById("background-music");

const birthdayVideo =
    document.getElementById("birthday-video");


/* ------------------------------------------
   4. PAGE NAVIGATION
------------------------------------------ */

function showPage(pageId) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const targetPage = document.getElementById(pageId);

    if (targetPage) {

        targetPage.classList.add("active");
        // Welcome page entrance animation
if (pageId === "welcome-page" && typeof gsap !== "undefined") {

    const welcomeElements = targetPage.querySelectorAll(
        "h1, h2, p, img, button"
    );

    gsap.fromTo(
        welcomeElements,
        {
            opacity: 0,
            y: 35,
            scale: 0.95
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            delay: 0.3
        }
    );
}

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        if (typeof gsap !== "undefined") {

            gsap.fromTo(
                targetPage,
                {
                    opacity: 0,
                    y: 25
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out"
                }
            );

        }

    }

}


/* ------------------------------------------
   5. SOUND EFFECTS
------------------------------------------ */

let audioContext;

function playCelebrationSound() {

    try {

        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) return;

        if (!audioContext) {
            audioContext = new AudioContext();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const notes = [523.25, 659.25, 783.99, 1046.50];

        notes.forEach((frequency, index) => {

            const oscillator =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();

            oscillator.type = "sine";

            oscillator.frequency.value = frequency;

            oscillator.connect(gain);

            gain.connect(audioContext.destination);

            const startTime =
                audioContext.currentTime + index * 0.13;

            gain.gain.setValueAtTime(0, startTime);

            gain.gain.linearRampToValueAtTime(
                0.12,
                startTime + 0.04
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                startTime + 0.55
            );

            oscillator.start(startTime);

            oscillator.stop(startTime + 0.6);

        });

    } catch (error) {

        console.log("Sound unavailable:", error);

    }

}


/* ------------------------------------------
   6. BACKGROUND MUSIC
------------------------------------------ */

function startBackgroundMusic() {

    backgroundMusic.volume = 0.35;

    backgroundMusic.play().catch(() => {

        console.log(
            "Music will start after browser permission."
        );

    });

}

/* ------------------------------------------
   7. LOGIN VALIDATION
-------
----------------------------------- */

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredId =
        document.getElementById("login-id").value.trim();

    const enteredPassword =
        document.getElementById("login-password").value;

    const errorMessage =
        document.getElementById("login-error");

    if (
        enteredId === LOGIN_ID &&
        enteredPassword === LOGIN_PASSWORD
    ) {

        errorMessage.textContent = "";

        playCelebrationSound();

        startBackgroundMusic();

        showPage("queen-landing-page");

        welcomeMessage.textContent =
            birthdayContent.welcomeWish;

        groupWishes.querySelector("p").textContent =
            birthdayContent.groupWish;

        

    } else {

        errorMessage.textContent =
            "Oops! Incorrect Login ID or Password. Try again. ❤️";

    }

});


/* ------------------------------------------
   8. FLOATING BACKGROUND PARTICLES
------------------------------------------ */


function createParticle() {

    const container =
        document.getElementById("background-effects");

    const particle = document.createElement("div");

    particle.className = "floating-particle";

    const decorations = [
        "✦",
        "♡",
        "✿",
        "✨",
        "♥",
        "❀",
        "🌸",
        "❋"
    ];

    particle.textContent =
        decorations[
            Math.floor(Math.random() * decorations.length)
        ];

    particle.style.left = Math.random() * 100 + "%";

    particle.style.fontSize =
        (14 + Math.random() * 22) + "px";

    particle.style.color = [
        "#590907",
        "#A5A79B",
        "#FFFFFF",
        "#B58B55"
    ][Math.floor(Math.random() * 4)];

    const duration = 8 + Math.random() * 7;

    particle.style.animationDuration = duration + "s";

    container.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, duration * 1000);

}

let particleInterval;

function startParticles() {

    if (particleInterval) return;

    particleInterval = setInterval(createParticle, 500);

}



/* ------------------------------------------
   9. WELCOME PAGE BUTTON
------------------------------------------ */

document.getElementById("continue-to-wishes")
    .addEventListener("click", function() {

        playCelebrationSound();

        showPage("gallery-page");

        startParticles();

    });






/* ------------------------------------------
   14. SECRET CODE UNLOCK
------------------------------------------ */

document.getElementById("unlock-surprise")
    .addEventListener("click", function() {

        const enteredCode =
            document.getElementById("secret-code").value.trim();

        const error =
            document.getElementById("secret-error");

        if (
            enteredCode.toLowerCase() ===
            SECRET_CODE.toLowerCase()
        ) {

            error.textContent = "";

            secretPopup.classList.remove("show");

            document.getElementById("secret-code").value = "";

            showPage("video-page");

            birthdayVideo.src = "assets/final-surprise/final-surprise.mp4";

            playCelebrationSound();

        } else {

            error.textContent =
                "Not quite! Try again with the special hint. ❤️";
                // Wrong code shake animation
const codeInput = document.getElementById("secret-code");

if (typeof gsap !== "undefined") {

    gsap.fromTo(
        codeInput,
        {
            x: -10
        },
        {
            x: 10,
            duration: 0.08,
            repeat: 5,
            yoyo: true,
            clearProps: "x"
        }
    );

}

        }

    });


/* ------------------------------------------
   15. VIDEO ORIENTATION INSTRUCTION
------------------------------------------ */

document.getElementById("orientation-continue")
    .addEventListener("click", async function() {

        const message =
            document.getElementById("orientation-message");

        const videoContainer =
            document.getElementById("video-container");

        message.style.display = "none";

        videoContainer.style.display = "block";

        if (screen.orientation &&
            screen.orientation.lock) {

            try {

                await screen.orientation.lock("landscape");

            } catch (error) {

                console.log(
                    "Please rotate your device manually."
                );

            }

        }

    });


/* ------------------------------------------
   16. INITIALIZE WEBSITE
------------------------------------------ */


startParticles();

showPage("login-page");

console.log(
    "Birthday Surprise Website Initialized ❤️"
);
// QUEEN BEE - EXPLORE MORE BUTTON

document.getElementById("explore-more")
    .addEventListener("click", function() {

        playCelebrationSound();

        showPage("welcome-page");

        startParticles();

    });
    
/* ELEGANT POLAROID MEMORY WALL */

(function createMemoryWall() {

    const welcomePage = document.getElementById("welcome-page");

    if (!welcomePage || welcomePage.querySelector(".memory-wall")) {
        return;
    }

    const wall = document.createElement("div");
    wall.className = "memory-wall";
    wall.setAttribute("aria-hidden", "true");

    const members = birthdayContent.members;

    for (let i = 0; i < 15; i++) {

        const member = members[i % members.length];

        const frame = document.createElement("div");
        frame.className = "memory-polaroid";

        const photo = document.createElement("img");
        photo.src = member.photo;
        photo.alt = "";

        frame.appendChild(photo);
        wall.appendChild(frame);
    }

    welcomePage.prepend(wall);

})();


/* ------------------------------------------
   17. MEMORIES GALLERY
------------------------------------------ */

const memories = [
    // 14 PHOTOS
    { type: "image", src: "assets/memories/photo-01.jpeg" },
    { type: "image", src: "assets/memories/photo-02.jpg" },
    { type: "image", src: "assets/memories/photo-03.jpg" },
    { type: "image", src: "assets/memories/photo-04.jpg" },
    { type: "image", src: "assets/memories/photo-05.jpg" },
    { type: "image", src: "assets/memories/photo-06.jpg" },
    { type: "image", src: "assets/memories/photo-07.jpg" },
    { type: "image", src: "assets/memories/photo-08.jpg" },
    { type: "image", src: "assets/memories/photo-09.jpg" },
    { type: "image", src: "assets/memories/photo-10.jpg" },
    { type: "image", src: "assets/memories/photo-11.jpg" },
    { type: "image", src: "assets/memories/photo-12.jpg" },
    { type: "image", src: "assets/memories/photo-13.jpeg" },
    { type: "image", src: "assets/memories/photo-14.jpg" },

    // 11 VIDEOS
    { type: "video", src: "assets/memories/memory-video-01.MP4" },
    { type: "video", src: "assets/memories/memory-video-02.MP4" },
    { type: "video", src: "assets/memories/memory-video-03.mp4" },
    { type: "video", src: "assets/memories/memory-video-04.mp4" },
    { type: "video", src: "assets/memories/memory-video-05.mp4" },
    { type: "video", src: "assets/memories/memory-video-06.mp4" },
    { type: "video", src: "assets/memories/memory-video-07.mp4" },
    { type: "video", src: "assets/memories/memory-video-08.mp4" },
    { type: "video", src: "assets/memories/memory-video-09.MP4" },
    { type: "video", src: "assets/memories/memory-video-10.mp4" },
    { type: "video", src: "assets/memories/memory-video-11.mp4" }
];

const memoriesGrid = document.getElementById("memories-grid");

function createMemoriesGallery() {

    memoriesGrid.innerHTML = "";

    memories.forEach((memory, index) => {

        const item = document.createElement("div");
        item.className = "memory-item";

        if (memory.type === "image") {

            const img = document.createElement("img");
            img.src = memory.src;
            img.alt = `Memory ${index + 1}`;
            img.loading = "lazy";

            item.appendChild(img);

        } else if (memory.type === "video") {

            const video = document.createElement("video");
            video.src = memory.src;
            video.controls = true;
            video.preload = "metadata";
            video.setAttribute("preload", "auto");
            video.playsInline = true;

            item.appendChild(video);
        }

        memoriesGrid.appendChild(item);

    });

}

createMemoriesGallery();

/* ------------------------------------------
   18. GALLERY BOTTOM - SECRET POPUP
------------------------------------------ */

const galleryEnd = document.getElementById("gallery-end");
const galleryPage = document.getElementById("gallery-page");
let secretPopupOpened = false;

const galleryObserver = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (
                entry.isIntersecting &&
                galleryPage.classList.contains("active")
            ) {

                if (!secretPopupOpened) {
                    secretPopupOpened = true;
                    secretPopup.classList.add("show");
                    playCelebrationSound();
                }

            } else {
                secretPopupOpened = false;
            }

        });

    },
    {
        threshold: 0.5
    }
);

galleryObserver.observe(galleryEnd);


// Close popup by clicking empty background
secretPopup.addEventListener("click", function(event) {

    if (event.target === secretPopup) {
        secretPopup.classList.remove("show");
    }

});