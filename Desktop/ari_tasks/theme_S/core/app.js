import {
    loadTheme
} from "./themeManager.js";


// =====================================================
// TEMPORARY SECTION SWITCHING
// =====================================================

window.switchSection =
    function (
        sectionId,
        clickedButton
    ) {

        console.log(
            "[App] Switching section:",
            sectionId
        );


        // Hide every section
        document
            .querySelectorAll(
                ".drawer-section"
            )
            .forEach(
                section => {

                    section.style.display =
                        "none";

                }
            );


        // Remove active state
        document
            .querySelectorAll(
                ".rail-btn"
            )
            .forEach(
                button => {

                    button.classList.remove(
                        "active"
                    );

                }
            );


        // Show requested section
        const targetSection =
            document.getElementById(
                `section-${sectionId}`
            );


        if (targetSection) {

            targetSection.style.display =
                "block";

        }


        // Activate rail button
        if (clickedButton) {

            clickedButton.classList.add(
                "active"
            );

        }

    };


// =====================================================
// APP START
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    async () => {

        console.log(
            "[App] Starting Tactical Tools"
        );


        const savedTheme =
            localStorage.getItem(
                "activeTheme"
            )
            || "theme1";


        await loadTheme(
            savedTheme
        );

    }
);