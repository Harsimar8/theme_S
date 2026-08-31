export const appState = {

    activeTheme:
        localStorage.getItem("activeTheme") || "theme1",

    activeSection: null,

    selectedTool: null,

    selectedSymbol: null,

    toolValues: {},

    map: null,

    toolsWindow: null

};