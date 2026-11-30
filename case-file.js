(() => {
    "use strict";

    const CASE_FILE_HASH = "#about-case-file";
    const aboutSection = document.getElementById("About");

    if (!aboutSection) return;

    let header = null;
    let footer = null;
    let closeButton = null;
    let isOpen = false;

    let backgroundInertState = [];

    // =========================================
    // BACKGROUND INTERACTION CONTROL
    // =========================================

    function setBackgroundInert(shouldBeInert) {

        if (shouldBeInert) {

            backgroundInertState =
                Array.from(document.body.children)

                    .filter(element =>
                        element !== aboutSection
                    )

                    .map(element => ({
                        element,
                        wasInert: element.inert
                    }));

            backgroundInertState.forEach(({ element }) => {
                element.inert = true;
            });

            return;
        }

        backgroundInertState.forEach(({ element, wasInert }) => {
            element.inert = wasInert;
        });

        backgroundInertState = [];
    }

    // =========================================
    // CREATE CASE FILE HEADER AND FOOTER
    // =========================================

    function buildCaseFileFurniture() {

        if (header) return;

        header = document.createElement("header");

        header.className = "case-file-header";

        header.innerHTML = `
            <div class="case-file-heading">

                <p class="case-file-kicker">
                    CONFIDENTIAL // PERSONNEL DOSSIER
                </p>

                <h2
                    class="case-file-title"
                    id="case-file-title"
                >
                    SUBJECT: CHRISTOPHER LABRA
                </h2>

                <p class="case-file-meta">
                    FILE NO. CL-001
                    &nbsp;&nbsp;•&nbsp;&nbsp;
                    STATUS: OPEN
                </p>

            </div>

            <div class="case-file-actions">

                <span class="case-file-stamp">
                    ARCHIVE COPY
                </span>

                <button
                    class="case-file-close"
                    type="button"
                >
                    Close file ×
                </button>

            </div>
        `;

        footer = document.createElement("div");

        footer.className = "case-file-footer";

        footer.innerHTML = `
            <span>
                END OF SUBJECT SUMMARY
            </span>

            <span>
                INVESTIGATION STATUS: ONGOING
            </span>
        `;

        closeButton = header.querySelector(
            ".case-file-close"
        );

        closeButton.addEventListener(
            "click",
            closeCaseFile
        );

        aboutSection.prepend(header);
        aboutSection.append(footer);

        aboutSection.setAttribute("role", "dialog");

        aboutSection.setAttribute(
            "aria-modal",
            "true"
        );

        aboutSection.setAttribute(
            "aria-labelledby",
            "case-file-title"
        );
    }

    // =========================================
    // OPEN CASE FILE
    // =========================================

    function openCaseFile() {

        if (isOpen) return;

        buildCaseFileFurniture();

        isOpen = true;

        document.body.classList.add(
            "case-file-active"
        );

        aboutSection.classList.add(
            "case-file-open"
        );

        setBackgroundInert(true);

        // Give keyboard focus to the close button.
        window.requestAnimationFrame(() => {
            closeButton?.focus();
        });
    }

    // =========================================
    // CLOSE CASE FILE
    // =========================================

    function closeCaseFile() {

        if (!isOpen) return;

        isOpen = false;

        document.body.classList.remove(
            "case-file-active"
        );

        aboutSection.classList.remove(
            "case-file-open"
        );

        setBackgroundInert(false);

        aboutSection.removeAttribute("role");

        aboutSection.removeAttribute(
            "aria-modal"
        );

        aboutSection.removeAttribute(
            "aria-labelledby"
        );

        // Remove dynamically generated elements.
        header?.remove();
        footer?.remove();

        header = null;
        footer = null;
        closeButton = null;

        // Remove the hash without reloading the page.
        if (window.location.hash === CASE_FILE_HASH) {

            window.history.replaceState(
                null,
                document.title,
                window.location.pathname +
                window.location.search
            );
        }
    }

    // =========================================
    // KEYBOARD CONTROLS
    // =========================================

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            isOpen
        ) {
            closeCaseFile();
        }

    });

    // =========================================
    // URL HASH ACTIVATION
    // =========================================

    window.addEventListener("hashchange", () => {

        if (window.location.hash === CASE_FILE_HASH) {

            openCaseFile();

        } else if (isOpen) {

            closeCaseFile();

        }

    });

    // Open automatically when arriving with the hash.
    if (window.location.hash === CASE_FILE_HASH) {
        openCaseFile();
    }

})();
