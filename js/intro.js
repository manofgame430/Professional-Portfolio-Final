/* =========================================
   NOIR PORTFOLIO INTRO
   ========================================= */

(() => {

    "use strict";


    /* -----------------------------------------
       ELEMENT REFERENCES
       ----------------------------------------- */

    const intro = document.querySelector("#noir-intro");

    const caseText =
        document.querySelector("#intro-case");

    const details =
        document.querySelector("#intro-details");

    const subjectText =
        document.querySelector("#intro-subject");

    const statusText =
        document.querySelector("#intro-status");

    const tagline =
        document.querySelector("#intro-tagline");

    const enterButton =
        document.querySelector("#intro-enter");

    const skipButton =
        document.querySelector("#intro-skip");

    const audioButton =
        document.querySelector("#intro-audio-toggle");

    const music =
        document.querySelector("#noir-music");


    /* -----------------------------------------
       SAFETY CHECK
       ----------------------------------------- */

    if (
        !intro ||
        !caseText ||
        !details ||
        !subjectText ||
        !statusText ||
        !tagline ||
        !enterButton ||
        !skipButton ||
        !audioButton ||
        !music
    ) {
        console.warn(
            "Noir intro: required elements are missing."
        );

        return;
    }


    /* -----------------------------------------
       SETTINGS
       ----------------------------------------- */

    const INTRO_DURATION = 8500;

    const MUSIC_VOLUME = 0.28;

    let introStarted = false;

    let introFinished = false;


    /* -----------------------------------------
       MUSIC
       ----------------------------------------- */

    music.volume = MUSIC_VOLUME;

    function updateAudioButton() {
        const isPlaying = !music.paused;

        audioButton.textContent =
            `AUDIO: ${isPlaying ? "ON" : "OFF"}`;

        audioButton.setAttribute(
            "aria-label",
            isPlaying
                ? "Pause background music"
                : "Play background music"
        );

        audioButton.setAttribute(
            "aria-pressed",
            String(isPlaying)
        );
    }

    music.addEventListener("play", updateAudioButton);
    music.addEventListener("pause", updateAudioButton);
    updateAudioButton();


    async function startMusic() {

        try {

            await music.play();

            updateAudioButton();

        } catch (error) {

            /*
             * This normally means the browser prevented
             * playback. Because startMusic() is called from
             * a user click, this should rarely happen.
             */

            if (error.name !== "AbortError") {
                console.warn(
                    "Background music could not start:",
                    error
                );
            }

            updateAudioButton();

        }

    }


    function toggleMusic() {

        if (music.paused) {

            startMusic();

        } else {

            music.pause();
            updateAudioButton();

        }

    }


    /* -----------------------------------------
       TYPEWRITER
       ----------------------------------------- */

    function typeText(
        element,
        text,
        speed = 55
    ) {

        return new Promise(resolve => {

            element.textContent = "";

            let index = 0;

            const typeNextCharacter = () => {

                if (index >= text.length) {

                    resolve();

                    return;

                }

                element.textContent +=
                    text[index];

                index++;

                window.setTimeout(
                    typeNextCharacter,
                    speed
                );

            };

            typeNextCharacter();

        });

    }


    /* -----------------------------------------
       REVEAL ELEMENT
       ----------------------------------------- */

    function reveal(element) {

        element.classList.add(
            "is-visible"
        );

    }


    /* -----------------------------------------
       START INTRO
       ----------------------------------------- */

    async function startIntro() {
    if (introStarted || introFinished) {
        return;
    }

    introStarted = true;
    enterButton.disabled = true;
    enterButton.textContent = "INVESTIGATING...";

    await startMusic();

    await typeText(caseText, "CASE FILE #001", 80);
    await wait(700);

    reveal(details);

    await typeText(
        subjectText,
        "SUBJECT: CHRISTOPHER LABRA",
        45
    );

    await wait(500);

    await typeText(
        statusText,
        "OCCUPATION: SOFTWARE DEVELOPER",
        45
    );

    await wait(900);

    reveal(tagline);

    await wait(1800);

    enterButton.textContent = "ENTER CASE FILE";
    reveal(enterButton);
    enterButton.disabled = false;
}
    

    /* -----------------------------------------
       FINISH INTRO
       ----------------------------------------- */

    function finishIntro(skipAnimation = false) {
    if (introFinished) {
        return;
    }

    introFinished = true;

    intro.classList.add("is-finished");

    window.dispatchEvent(
        new CustomEvent("portfolio:intro-complete")
    );

    if (skipAnimation) {
        intro.hidden = true;
        intro.setAttribute("aria-hidden", "true");
    } else {
        window.setTimeout(() => {
            intro.hidden = true;
            intro.setAttribute("aria-hidden", "true");
        }, 1450);
    }
}


    /* -----------------------------------------
       WAIT HELPER
       ----------------------------------------- */

    function wait(milliseconds) {

        return new Promise(resolve => {

            window.setTimeout(
                resolve,
                milliseconds
            );

        });

    }


    /* -----------------------------------------
       EVENT LISTENERS
       ----------------------------------------- */

    enterButton.addEventListener("click", () => {
    if (!introStarted) {
        startIntro();
    } else {
        finishIntro();
    }
    });


    skipButton.addEventListener(
        "click",
        () => {

            /*
             * Starting music here is useful because
             * the visitor has explicitly interacted
             * with the page.
             */

            startMusic();

            finishIntro();

        }
    );


    audioButton.addEventListener(
        "click",
        toggleMusic
    );


    /* -----------------------------------------
       KEYBOARD ACCESS
       ----------------------------------------- */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                !introFinished
            ) {

                finishIntro();

            }

        }
    );


    /* -----------------------------------------
       INITIAL STATE
       ----------------------------------------- */

    /*
     * The intro begins with the ENTER button
     * visible, rather than immediately playing
     * anything. This respects browser audio
     * restrictions and gives the visitor control.
     */

    if (sessionStorage.getItem("skipPortfolioIntro") === "true") {
        sessionStorage.removeItem("skipPortfolioIntro");
        startMusic();
        finishIntro(true);
    } else {
        reveal(enterButton);
    }

})();