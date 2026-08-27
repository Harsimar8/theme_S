import { toolActions } from './action.js';
window.toolActions = toolActions;

import ms from "milsymbol";
window.ms = ms; // Expose globally



/* =====================================================
   SECTIONS & SEARCH
===================================================== */
function switchSection(sectionId, btn) {
    const dock = document.querySelector(".tactical-menu-dock");
    const clickedButton = btn || document.querySelector(`.rail-btn[data-id="${CSS.escape(sectionId)}"]`);
    const target = document.getElementById(`section-${sectionId}`);

    if (!target) return;

    document.querySelectorAll(".rail-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".drawer-section").forEach(sec => sec.style.display = "none");

    if (clickedButton) clickedButton.classList.add("active");
    target.style.display = "flex";
    if (dock) dock.classList.add("panel-open");

    setStatus(`Opened ${sectionId.toUpperCase()}`);
}

function filterCards() {
    const input = document.getElementById("symbolSearch");
    if (!input) return;
    const query = input.value.toLowerCase().trim();
    const cards = document.querySelectorAll(".tactical-symbol-card");

    cards.forEach(card => {
        const name = (card.getAttribute("data-name") || card.dataset.name || "").toLowerCase();
        const category = (card.getAttribute("data-category") || card.dataset.category || "").toLowerCase();
        card.style.display = name.includes(query) || category.includes(query) ? "flex" : "none";
    });
}

function filterCategory(catId, pill) {
    document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
    if (pill) pill.classList.add("active");

    const cards = document.querySelectorAll(".tactical-symbol-card");
    cards.forEach(card => {
        const category = card.getAttribute("data-category") || card.dataset.category;
        if (catId === "all" || category === catId) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

function selectSymbolCard(card, name, sidc) {
    const wasActive = card.classList.contains("selected");
    
    document.querySelectorAll(".tactical-symbol-card.selected").forEach(c => c.classList.remove("selected"));

    if (wasActive) {
        window.selectedTacticalSymbol = null;
        hideNotification();
        setStatus(`${name} deselected`);
        broadcastTool({ id: "symbol", name, sidc, selected: false, toolType: "symbol" });
        return;
    }

    card.classList.add("selected");
    window.selectedTacticalSymbol = { name, sidc: sidc || card.dataset.sidc || card.dataset.toolSidc };
    showNotification(name);
    setStatus(`Armed: ${name}`);
    broadcastTool({ id: "symbol", name, sidc: window.selectedTacticalSymbol.sidc, selected: true, toolType: "symbol" });
}

/* =====================================================
   LIVE GRADIENT SLIDER HANDLERS
===================================================== */
function sliderChange(id, value, unit) {
    const numEl = document.getElementById(`${id}Value`);
    if (numEl) numEl.textContent = `${value} ${unit}`;
    
    setStatus(`${id}: ${value} ${unit}`);
    broadcastTool({ id, name: `${id}: ${value} ${unit}`, value, unit, toolType: "number" });

    if (window.toolActions && typeof window.toolActions[id] === "function") {
        window.toolActions[id](value);
    }
}

function stepValue(id, delta, unit) {
    const slider = document.getElementById(`${id}Slider`) || document.querySelector(`input[data-tool-id="${CSS.escape(id)}"]`);
    if (!slider) return;

    let newVal = Number(slider.value) + delta;
    newVal = Math.max(Number(slider.min), Math.min(Number(slider.max), newVal));
    newVal = Math.round(newVal * 10) / 10;

    slider.value = newVal;
    sliderChange(id, newVal, unit);
}

/* =====================================================
   TOGGLE MASK FUNCTION
===================================================== */
function toggleMaskSetting(button, id, onText, offText) {
    const isEnabled = button.dataset.enabled === "true";
    const nextState = !isEnabled;

    button.dataset.enabled = String(nextState);
    button.classList.toggle("active", nextState);

    const labelSpan = button.querySelector(".toggle-text");
    if (labelSpan) labelSpan.textContent = nextState ? onText : offText;

    const message = nextState ? onText : offText;
    showNotification(message);
    setStatus(`${id}: ${nextState ? "ENABLED" : "DISABLED"}`);

    window.maskSettings = window.maskSettings || {};
    window.maskSettings[id] = nextState;

    broadcastTool({ id, name: message, selected: nextState, enabled: nextState, toolType: "toggle" });

    if (window.toolActions && typeof window.toolActions[id] === "function") {
        window.toolActions[id](nextState);
    }
}

/* =====================================================
   DRAG-TO-RESIZE DOCK CONTROLLER
===================================================== */
function initDockResizer() {
    const dock = document.querySelector(".tactical-menu-dock");
    if (!dock) return;

    let isResizing = false, startX = 0, startY = 0, startWidth = 0, startHeight = 0;
    const MIN_WIDTH = 320, MAX_WIDTH = 800, MIN_HEIGHT = 280;

    function isResizeGrip(e) {
        const rect = dock.getBoundingClientRect();
        return e.target.id === "dockResizeHandle" || (e.clientX >= rect.right - 24 && e.clientY >= rect.bottom - 24);
    }

    dock.addEventListener("pointerdown", (e) => {
        if (!isResizeGrip(e)) return;
        isResizing = true;
        startX = e.clientX; startY = e.clientY;
        startWidth = dock.offsetWidth; startHeight = dock.offsetHeight;
        dock.classList.add("resizing");
        dock.setPointerCapture(e.pointerId);
        e.preventDefault();
    });

    dock.addEventListener("pointermove", (e) => {
        if (!isResizing) return;
        const maxH = window.innerHeight * 0.92;
        dock.style.width = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, startWidth + (e.clientX - startX))) + "px";
        dock.style.height = Math.min(maxH, Math.max(MIN_HEIGHT, startHeight + (e.clientY - startY))) + "px";
    });

    const stopResize = (e) => {
        if (isResizing) {
            isResizing = false;
            dock.classList.remove("resizing");
            try { dock.releasePointerCapture(e.pointerId); } catch (_) {}
            setStatus(`Panel resized: ${dock.offsetWidth}×${dock.offsetHeight}px`);
        }
    };
    dock.addEventListener("pointerup", stopResize);
    dock.addEventListener("pointercancel", stopResize);
}

/* =====================================================
   BUTTON SELECTION & ACTIONS
===================================================== */
function selectOption(button, id, name) {
    const wasSelected = button.classList.contains("selected");
    const parent = button.closest(".drawer-section");
    
    if (parent) parent.querySelectorAll(".tool-button.selected").forEach(btn => btn.classList.remove("selected"));

    if (wasSelected) {
        button.classList.remove("selected");
        hideNotification();
        setStatus(`${name} deselected`);
        broadcastTool({ id, name, selected: false, toolType: button.dataset.toolType || "button" });
        return;
    }

    button.classList.add("selected");
    showNotification(name);
    setStatus(`${name} selected`);
    broadcastTool({ id, name, selected: true, toolType: button.dataset.toolType || "button" });

    if (window.toolActions && typeof window.toolActions[id] === "function") {
        window.toolActions[id](true);
    }
}

function performAction(id, name) {
    document.querySelectorAll(".tool-button.selected").forEach(btn => btn.classList.remove("selected"));
    showNotification(name);
    setStatus(`Action: ${name}`);
    broadcastTool({ id, name, selected: true, action: true, toolType: "button" });

    if (window.toolActions && typeof window.toolActions[id] === "function") {
        window.toolActions[id]();
    }
}

/* =====================================================
   STATUS & TOAST NOTIFICATIONS
===================================================== */
let statusTimer, notifTimer;

function showNotification(name) {
    const notif = document.getElementById("toolNotification");
    const text = document.getElementById("notificationText");
    if (!notif || !text) return;
    text.textContent = name;
    notif.classList.add("show");
    clearTimeout(notifTimer);
    notifTimer = setTimeout(() => notif.classList.remove("show"), 1500);
}

function hideNotification() {
    const notif = document.getElementById("toolNotification");
    if (notif) notif.classList.remove("show");
}

function setStatus(message) {
    const status = document.getElementById("statusText");
    if (!status) return;
    status.textContent = message;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { status.textContent = "Terrain editor ready"; }, 2500);
}

// =====================================================
// MAP CLICK LISTENER FOR SYMBOL PLACEMENT
// =====================================================
function initMapClickListener() {
    const checkMapInterval = setInterval(() => {
        if (window.tacticalMap) {
            clearInterval(checkMapInterval);
            window.tacticalMap.on("click", event => {
                if (!window.selectedTacticalSymbol) return;
                if (window.toolActions && typeof window.toolActions["symbol"] === "function") {
                    window.toolActions["symbol"]({
                        map: window.tacticalMap,
                        latlng: event.latlng,
                        symbol: window.selectedTacticalSymbol
                    });
                }
            });
        }
    }, 300);
}

// =====================================================
// PANEL CONTROLS & BROADCAST COMMUNICATIONS
// =====================================================
const isToolsWindow = window.location.href.includes("tools.html");
const toolsChannel = new BroadcastChannel("tactical-tools-channel");
window.toolsChannel = toolsChannel;
let toolsWindow = null;

toolsChannel.onmessage = event => {
    const data = event.data;
    if (!data || !data.type) return;

    if (data.type === "TOOLS_WINDOW_READY") {
        if (!isToolsWindow) {
            const dock = document.querySelector(".tactical-menu-dock");
            if (dock) dock.style.display = "none";
        }
        return;
    }

    if (data.type === "TOOL_SELECTED") {
        applyRemoteToolState(data);

        if (!isToolsWindow) {
            window.selectedToolState = data;
            if (window.toolActions && typeof window.toolActions[data.id] === "function") {
                const actionValue = data.value !== undefined ? data.value : (data.enabled !== undefined ? data.enabled : true);
                window.toolActions[data.id](actionValue);
            }

            if (data.toolType === "symbol" || data.id === "symbol") {
                window.selectedTacticalSymbol = data.selected !== false ? { name: data.name, sidc: data.sidc } : null;
            }
            if (data.enabled !== undefined) {
                window.maskSettings = window.maskSettings || {};
                window.maskSettings[data.id] = data.enabled;
            }
        }
    }
};

function applyRemoteToolState(data) {
    if (data.toolType === "symbol" || data.id === "symbol") {
        document.querySelectorAll(".tactical-symbol-card").forEach(card => {
            const sidc = card.dataset.sidc || card.dataset.toolSidc;
            if (sidc === data.sidc) {
                if (data.selected === false) {
                    card.classList.remove("selected");
                } else {
                    document.querySelectorAll(".tactical-symbol-card.selected").forEach(c => c.classList.remove("selected"));
                    card.classList.add("selected");
                }
            }
        });
    } else if (data.toolType === "toggle") {
        const toggle = document.querySelector(`[data-tool-id="${CSS.escape(data.id)}"]`) || document.querySelector(`[id*="${CSS.escape(data.id)}"]`);
        if (toggle) {
            toggle.dataset.enabled = String(data.enabled);
            toggle.classList.toggle("active", data.enabled);
            const label = toggle.querySelector(".toggle-text");
            if (label) label.textContent = data.name;
        }
    } else {
        const btn = document.querySelector(`.tool-button[data-tool-id="${CSS.escape(data.id)}"]`) || document.querySelector(`[id*="${CSS.escape(data.id)}"]`);
        if (btn) {
            if (data.selected === false) {
                btn.classList.remove("selected");
            } else {
                const section = btn.closest(".drawer-section");
                if (section) section.querySelectorAll(".tool-button.selected").forEach(b => b.classList.remove("selected"));
                btn.classList.add("selected");
            }
        }
    }
}

function broadcastTool(payload) {
    toolsChannel.postMessage({
        type: "TOOL_SELECTED",
        timestamp: Date.now(),
        ...payload
    });
}

function openToolsWindow() {
    if (toolsWindow && !toolsWindow.closed) {
        toolsWindow.focus();
        return;
    }

    const dock = document.querySelector(".tactical-menu-dock");
    if (!dock) return;

    toolsWindow = window.open("tools.html", "TacticalToolsWindow", "width=420,height=700,resizable=yes");

    if (!toolsWindow) {
        alert("Please allow popups for this browser window.");
        return;
    }

    dock.style.display = "none";

    const checkClosed = setInterval(() => {
        if (!toolsWindow || toolsWindow.closed) {
            clearInterval(checkClosed);
            toolsWindow = null;
            dock.style.display = "";
            dock.classList.add("panel-open");
            setStatus("Terrain editor ready");
        }
    }, 500);
}

function closeTacticalPanel() {
    const dock = document.querySelector(".tactical-menu-dock");
    if (dock) {
        dock.style.display = "none";
        setStatus("Tactical panel closed");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initMapClickListener();
    initDockResizer();

    const openButton = document.getElementById("openToolsButton");
    if (openButton) {
        openButton.addEventListener("click", openToolsWindow);
    }

    if (isToolsWindow) {
        setTimeout(() => {
            toolsChannel.postMessage({ type: "TOOLS_WINDOW_READY" });
        }, 300);
    }
});

// Global Window Exports
window.switchSection = switchSection;
window.filterCards = filterCards;
window.filterCategory = filterCategory;
window.selectSymbolCard = selectSymbolCard;
window.selectOption = selectOption;
window.performAction = performAction;
window.sliderChange = sliderChange;
window.stepValue = stepValue;
window.toggleMaskSetting = toggleMaskSetting;
window.closeTacticalPanel = closeTacticalPanel;
window.openToolsWindow = openToolsWindow;
window.showNotification = showNotification;
window.hideNotification = hideNotification;
window.setStatus = setStatus;