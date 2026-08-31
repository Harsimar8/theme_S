import { appState } from "./state.js";

const themes = {
    theme1: {
        css: "/themes/theme1/style.css"
    },

    theme2: {
        css: "/themes/theme2/style.css"
    }
};


// ==========================================
// LOAD THEME RENDERER
// ==========================================

async function loadThemeRenderer(themeName) {

    if (themeName === "theme1") {

        return await import(
            "../themes/theme1/render.js"
        );

    }

    if (themeName === "theme2") {

        return await import(
            "../themes/theme2/render.js"
        );

    }

    throw new Error(
        `Unknown theme renderer: ${themeName}`
    );
}


// ==========================================
// LOAD THEME
// ==========================================

export async function loadTheme(themeName) {

    const theme =
        themes[themeName];


    if (!theme) {

        console.error(
            "[ThemeManager] Theme not found:",
            themeName
        );

        return;

    }


    console.log(
        "[ThemeManager] Loading:",
        themeName
    );


    // ==========================================
    // SAVE ACTIVE THEME
    // ==========================================

    appState.activeTheme =
        themeName;


    localStorage.setItem(
        "activeTheme",
        themeName
    );


    // ==========================================
    // REMOVE OLD CSS
    // ==========================================

    const oldStyle =
        document.getElementById(
            "active-theme-style"
        );


    if (oldStyle) {

        oldStyle.remove();

    }


    // ==========================================
    // LOAD NEW CSS
    // ==========================================

    const newStyle =
        document.createElement("link");


    newStyle.id =
        "active-theme-style";


    newStyle.rel =
        "stylesheet";


    newStyle.href =
        theme.css;


    document.head.appendChild(
        newStyle
    );


    // Wait for CSS
    await new Promise(
        (resolve) => {

            newStyle.onload =
                resolve;

            newStyle.onerror =
                () => {

                    console.error(
                        "[ThemeManager] CSS failed:",
                        theme.css
                    );

                    resolve();

                };

        }
    );


    // ==========================================
    // CLEAR OLD THEME UI
    // ==========================================

    const header =
        document.getElementById(
            "panelHeaderContainer"
        );

    const rail =
        document.getElementById(
            "categoryRail"
        );

    const content =
        document.getElementById(
            "dynamicPanelContent"
        );


    if (header) {

        header.innerHTML = "";

    }

    if (rail) {

        rail.innerHTML = "";

    }

    if (content) {

        content.innerHTML = "";

    }


    // ==========================================
    // LOAD THEME RENDERER
    // ==========================================

    try {

        const module =
            await loadThemeRenderer(
                themeName
            );


        if (
            typeof module.renderTheme ===
            "function"
        ) {

            await module.renderTheme();

        }

        else {

            console.error(
                `[ThemeManager] ${themeName} does not export renderTheme()`
            );

        }

    }

    catch (error) {

        console.error(
            "[ThemeManager] Theme loading error:",
            error
        );

    }


    // ==========================================
    // THEME CHANGED EVENT
    // ==========================================

    window.dispatchEvent(

        new CustomEvent(
            "themeChanged",
            {
                detail: {
                    theme: themeName
                }
            }
        )

    );

}


// ==========================================
// GET CURRENT THEME
// ==========================================

export function getCurrentTheme() {

    return appState.activeTheme;

}


// ==========================================
// GET ALL THEMES
// ==========================================

export function getThemes() {

    return Object.keys(
        themes
    );

}