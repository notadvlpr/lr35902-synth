// LR35902 Synth — Cmajor Custom WebView UI (index.js)
// Handheld DMG-inspired layout: periwinkle shell, olive LCD, two red bank buttons
// (switching Oscillators / Envelopes per tab), two grey pill tab buttons, and side D-pad.

const TABS = [
    {
        name: "PULSE",
        banks: [
            {
                name: "OSC 1",
                params: [
                    { id: "duty1_base",  label: "DTY1", min: 0, max: 3, step: 1, def: 1, fmt: v => ["12%", "25%", "50%", "75%"][Math.round(v)] ?? "25%" },
                    { id: "lvl1",        label: "LVL1", min: 0, max: 1, step: 0.01, def: 1.0, fmt: v => `${Math.round(v * 100)}` },
                    { id: "sweep_shift", label: "SWP",  min: -3, max: 3, step: 1, def: 0, fmt: v => `${Math.round(v)}` },
                    { id: "sweep_pace",  label: "PACE", min: 1, max: 7, step: 1, def: 3, fmt: v => `${Math.round(v)}` },
                    { id: "hw_quantize", label: "11BT", min: 0, max: 1, step: 1, def: 1, fmt: v => Math.round(v) ? "ON" : "OFF" }
                ]
            },
            {
                name: "OSC 2",
                params: [
                    { id: "duty2_base",  label: "DTY2", min: 0, max: 3, step: 1, def: 2, fmt: v => ["12%", "25%", "50%", "75%"][Math.round(v)] ?? "50%" },
                    { id: "osc2_semi",   label: "SEMI", min: -24, max: 24, step: 1, def: 7, fmt: v => `${Math.round(v)}` },
                    { id: "lvl2",        label: "LVL2", min: 0, max: 1, step: 0.01, def: 0.75, fmt: v => `${Math.round(v * 100)}` },
                    { id: "hw_quantize", label: "11BT", min: 0, max: 1, step: 1, def: 1, fmt: v => Math.round(v) ? "ON" : "OFF" },
                    { id: "lfo_duty_m",  label: "PWM",  min: 0, max: 1, step: 1, def: 0, fmt: v => Math.round(v) ? "ON" : "OFF" }
                ]
            }
        ]
    },
    {
        name: "WAV/NS",
        banks: [
            {
                name: "WAVE",
                params: [
                    { id: "wave_preset",  label: "WAVE", min: 0, max: 3, step: 1, def: 0, fmt: v => ["TRI", "SAW", "ORG", "SYN"][Math.round(v)] ?? "TRI" },
                    { id: "wave_shift_m", label: "WVOL", min: 0, max: 3, step: 1, def: 0, fmt: v => ["MUTE", "100", "50", "25"][Math.round(v)] ?? "MUTE" },
                    { id: "hw_quantize",  label: "11BT", min: 0, max: 1, step: 1, def: 1, fmt: v => Math.round(v) ? "ON" : "OFF" }
                ]
            },
            {
                name: "NOISE",
                params: [
                    { id: "noise_7bit", label: "LFSR", min: 0, max: 1, step: 1, def: 0, fmt: v => Math.round(v) ? "7BT" : "15BT" },
                    { id: "noise_r",    label: "NDIV", min: 0, max: 7, step: 1, def: 2, fmt: v => `${Math.round(v)}` },
                    { id: "noise_s",    label: "NSHF", min: 0, max: 13, step: 1, def: 4, fmt: v => `${Math.round(v)}` },
                    { id: "lvl4",       label: "NLVL", min: 0, max: 1, step: 0.01, def: 0.0, fmt: v => `${Math.round(v * 100)}` }
                ]
            }
        ]
    },
    {
        name: "303 FLT",
        banks: [
            {
                name: "FILTER",
                params: [
                    { id: "flt_cutoff",  label: "CUT",  min: 40, max: 14000, step: 10, def: 950, log: true, fmt: v => v >= 1000 ? `${(v / 1000).toFixed(1)}K` : `${Math.round(v)}` },
                    { id: "flt_res",     label: "RES",  min: 0, max: 0.98, step: 0.01, def: 0.45, fmt: v => `${Math.round(v * 100)}` },
                    { id: "flt_24db",    label: "SLPE", min: 0, max: 1, step: 1, def: 0, fmt: v => Math.round(v) ? "24DB" : "18DB" }
                ]
            },
            {
                name: "ENV/AC",
                params: [
                    { id: "flt_env_mod", label: "EMOD", min: 0, max: 12000, step: 50, def: 5500, fmt: v => v >= 1000 ? `${(v / 1000).toFixed(1)}K` : `${Math.round(v)}` },
                    { id: "accent_amt",  label: "ACC",  min: 0, max: 1, step: 0.01, def: 0.65, fmt: v => `${Math.round(v * 100)}` },
                    { id: "lfo_flt_d",   label: "LFLT", min: 0, max: 1, step: 0.01, def: 0.25, fmt: v => `${Math.round(v * 100)}` }
                ]
            }
        ]
    },
    {
        name: "ENV/LFO",
        banks: [
            {
                name: "ADSR",
                params: [
                    { id: "env_atk_ms", label: "ATK", min: 1, max: 2000, step: 1, def: 5, log: true, fmt: v => v >= 1000 ? `${(v / 1000).toFixed(1)}S` : `${Math.round(v)}` },
                    { id: "env_dec_ms", label: "DEC", min: 1, max: 4000, step: 5, def: 260, log: true, fmt: v => v >= 1000 ? `${(v / 1000).toFixed(1)}S` : `${Math.round(v)}` },
                    { id: "env_sus",    label: "SUS", min: 0, max: 1, step: 0.01, def: 0.35, fmt: v => `${Math.round(v * 100)}` },
                    { id: "env_rel_ms", label: "REL", min: 1, max: 4000, step: 5, def: 240, log: true, fmt: v => v >= 1000 ? `${(v / 1000).toFixed(1)}S` : `${Math.round(v)}` },
                    { id: "vca_gate_m", label: "VCA", min: 0, max: 1, step: 1, def: 0, fmt: v => Math.round(v) ? "GATE" : "ADSR" }
                ]
            },
            {
                name: "LFO",
                params: [
                    { id: "lfo_rate",     label: "RATE", min: 0.1, max: 20, step: 0.1, def: 5.5, fmt: v => `${v.toFixed(1)}` },
                    { id: "lfo_delay_ms", label: "DLY",  min: 0, max: 3000, step: 10, def: 400, fmt: v => v >= 1000 ? `${(v / 1000).toFixed(1)}S` : `${Math.round(v)}` },
                    { id: "lfo_pitch_d",  label: "PTCH", min: 0, max: 1, step: 0.01, def: 0.08, fmt: v => `${Math.round(v * 100)}` },
                    { id: "lfo_flt_d",    label: "FLTR", min: 0, max: 1, step: 0.01, def: 0.25, fmt: v => `${Math.round(v * 100)}` },
                    { id: "lfo_duty_m",   label: "PWM",  min: 0, max: 1, step: 1, def: 0, fmt: v => Math.round(v) ? "ON" : "OFF" }
                ]
            }
        ]
    },
    {
        name: "JUNO FX",
        banks: [
            {
                name: "CHORUS",
                params: [
                    { id: "hpf_mode",    label: "HPF",  min: 0, max: 3, step: 1, def: 1, fmt: v => ["+6DB", "FLAT", "240", "520"][Math.round(v)] ?? "FLAT" },
                    { id: "chorus_mode", label: "CHOR", min: 0, max: 3, step: 1, def: 1, fmt: v => ["OFF", "I", "II", "I+II"][Math.round(v)] ?? "I" },
                    { id: "master_db",   label: "OUT",  min: -36, max: 6, step: 0.5, def: -6, fmt: v => `${v > 0 ? "+" : ""}${Math.round(v)}` }
                ]
            },
            {
                name: "OUTPUT",
                params: [
                    { id: "master_db",   label: "OUT",  min: -36, max: 6, step: 0.5, def: -6, fmt: v => `${v > 0 ? "+" : ""}${Math.round(v)}` },
                    { id: "hpf_mode",    label: "HPF",  min: 0, max: 3, step: 1, def: 1, fmt: v => ["+6DB", "FLAT", "240", "520"][Math.round(v)] ?? "FLAT" },
                    { id: "chorus_mode", label: "CHOR", min: 0, max: 3, step: 1, def: 1, fmt: v => ["OFF", "I", "II", "I+II"][Math.round(v)] ?? "I" }
                ]
            }
        ]
    }
];

const PIXEL_FONT = {
    "0": ["111", "101", "101", "101", "111"],
    "1": ["010", "110", "010", "010", "111"],
    "2": ["111", "001", "111", "100", "111"],
    "3": ["111", "001", "111", "001", "111"],
    "4": ["101", "101", "111", "001", "001"],
    "5": ["111", "100", "111", "001", "111"],
    "6": ["111", "100", "111", "101", "111"],
    "7": ["111", "001", "001", "010", "010"],
    "8": ["111", "101", "111", "101", "111"],
    "9": ["111", "101", "111", "001", "111"],
    "A": ["010", "101", "111", "101", "101"],
    "B": ["110", "101", "110", "101", "110"],
    "C": ["111", "100", "100", "100", "111"],
    "D": ["110", "101", "101", "101", "110"],
    "E": ["111", "100", "110", "100", "111"],
    "F": ["111", "100", "110", "100", "100"],
    "G": ["111", "100", "101", "101", "111"],
    "H": ["101", "101", "111", "101", "101"],
    "I": ["111", "010", "010", "010", "111"],
    "J": ["001", "001", "001", "101", "111"],
    "K": ["101", "101", "110", "101", "101"],
    "L": ["100", "100", "100", "100", "111"],
    "M": ["101", "111", "111", "101", "101"],
    "N": ["101", "111", "111", "111", "101"],
    "O": ["111", "101", "101", "101", "111"],
    "P": ["111", "101", "111", "100", "100"],
    "Q": ["111", "101", "101", "111", "001"],
    "R": ["110", "101", "110", "101", "101"],
    "S": ["111", "100", "111", "001", "111"],
    "T": ["111", "010", "010", "010", "010"],
    "U": ["101", "101", "101", "101", "111"],
    "V": ["101", "101", "101", "101", "010"],
    "W": ["101", "101", "111", "111", "101"],
    "X": ["101", "101", "010", "101", "101"],
    "Y": ["101", "101", "010", "010", "010"],
    "Z": ["111", "001", "010", "100", "111"],
    "<": ["001", "010", "100", "010", "001"],
    ">": ["100", "010", "001", "010", "100"],
    "+": ["000", "010", "111", "010", "000"],
    "-": ["000", "000", "111", "000", "000"],
    "/": ["001", "001", "010", "100", "100"],
    "%": ["101", "001", "010", "100", "101"],
    ".": ["000", "000", "000", "000", "010"],
    " ": ["000", "000", "000", "000", "000"]
};

function renderPixelText(text, pxSize = 3, color = "#0f140d") {
    const str = String(text).toUpperCase();
    const charW = 3 * pxSize;
    const gap = pxSize;
    const h = 5 * pxSize;
    const totalW = Math.max(1, str.length * (charW + gap) - gap);

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", `${totalW}`);
    svg.setAttribute("height", `${h}`);
    svg.setAttribute("viewBox", `0 0 ${totalW} ${h}`);
    svg.style.display = "block";
    svg.style.shapeRendering = "crispEdges";

    for (let c = 0; c < str.length; c++) {
        const glyph = PIXEL_FONT[str[c]] || PIXEL_FONT[" "];
        const xOff = c * (charW + gap);
        for (let r = 0; r < 5; r++) {
            for (let col = 0; col < 3; col++) {
                if (glyph[r][col] === "1") {
                    const rect = document.createElementNS(svgNS, "rect");
                    rect.setAttribute("x", `${xOff + col * pxSize}`);
                    rect.setAttribute("y", `${r * pxSize}`);
                    rect.setAttribute("width", `${pxSize}`);
                    rect.setAttribute("height", `${pxSize}`);
                    rect.setAttribute("fill", color);
                    svg.appendChild(rect);
                }
            }
        }
    }
    return svg;
}

export default function createPatchView(patchConnection) {
    // Full-viewport host container (prevents any black bottom bar or wrapping)
    const root = document.createElement("div");
    root.style.cssText = `
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        background: #e0e0e0;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        user-select: none;
        font-family: monospace;
        outline: none;
    `;
    root.tabIndex = 0;

    // Fixed-aspect horizontal stage holding Console Shell (left) + D-Pad (right)
    const stage = document.createElement("div");
    stage.style.cssText = `
        width: 720px;
        height: 340px;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        align-items: center;
        justify-content: center;
        gap: 48px;
        flex-shrink: 0;
        transform-origin: center center;
    `;
    root.appendChild(stage);

    function updateScale() {
        const w = root.clientWidth || 780;
        const h = root.clientHeight || 370;
        const scale = Math.min(w / 720, h / 340, 1.4);
        stage.style.transform = `scale(${scale})`;
    }
    if (typeof ResizeObserver !== "undefined") {
        new ResizeObserver(updateScale).observe(root);
    }
    window.addEventListener("resize", updateScale);
    requestAnimationFrame(updateScale);

    // State
    let currentTab = 0;
    let currentBank = 0; // 0 = Top Red Button (Bank A), 1 = Bottom Red Button (Bank B)
    let selectedSlot = 0;
    const paramValues = {};
    const paramMetaMap = {};

    TABS.forEach(tab => {
        tab.banks.forEach(bank => {
            bank.params.forEach(p => {
                if (p) {
                    paramValues[p.id] = p.def;
                    paramMetaMap[p.id] = p;
                }
            });
        });
    });

    // Left Handheld Console Housing (periwinkle blue shell)
    const consoleShell = document.createElement("div");
    consoleShell.style.cssText = `
        width: 472px;
        height: 296px;
        flex-shrink: 0;
        background: #8d98cb;
        border-radius: 22px;
        padding: 18px 18px 14px 18px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.22);
    `;

    // Upper row inside blue shell: Olive LCD + 2 Red/Magenta Bank Buttons
    const upperRow = document.createElement("div");
    upperRow.style.cssText = `
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        align-items: flex-start;
        gap: 16px;
    `;

    // Olive DMG LCD Screen
    const lcd = document.createElement("div");
    lcd.style.cssText = `
        width: 386px;
        height: 234px;
        flex-shrink: 0;
        background: #b7c4a4;
        padding: 18px 20px 14px 20px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-shadow: inset 0 2px 4px rgba(0,0,0,0.08);
    `;

    // LCD Title Header (Title left + Active Bank badge right)
    const lcdHeader = document.createElement("div");
    lcdHeader.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
    `;
    const bankBadge = document.createElement("div");
    bankBadge.style.cssText = `
        padding: 2px 5px;
        border: 2px solid #0d120b;
        border-radius: 2px;
    `;
    lcdHeader.appendChild(renderPixelText("LR35902 SYNTH", 3, "#0d120b"));
    lcdHeader.appendChild(bankBadge);
    lcd.appendChild(lcdHeader);

    // Parameter Grid inside LCD (up to 5 params per bank, centered cleanly)
    const paramGrid = document.createElement("div");
    paramGrid.style.cssText = `
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 10px 6px;
        align-items: center;
        margin: 8px 0;
    `;
    lcd.appendChild(paramGrid);

    // Bottom Tab Selector inside LCD (< TAB >)
    const lcdFooter = document.createElement("div");
    lcdFooter.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-left: 24px;
    `;

    const tabBar = document.createElement("div");
    tabBar.style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        padding: 3px 6px;
    `;
    lcdFooter.appendChild(tabBar);
    lcd.appendChild(lcdFooter);

    upperRow.appendChild(lcd);

    // Right column inside blue shell: Two Red/Magenta Bank Switch Buttons
    const abColumn = document.createElement("div");
    abColumn.style.cssText = `
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding-top: 8px;
    `;

    function makeRedBankButton(bankIndex, onClick) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.style.cssText = `
            width: 34px;
            height: 34px;
            border-radius: 50%;
            border: none;
            background: #ff3a7d;
            cursor: pointer;
            padding: 0;
            box-sizing: border-box;
            transition: transform 0.06s ease, box-shadow 0.12s ease, filter 0.1s ease;
        `;
        btn.addEventListener("pointerdown", () => {
            btn.style.transform = "scale(0.92)";
            btn.style.filter = "brightness(0.9)";
            onClick();
        });
        const release = () => {
            btn.style.transform = "scale(1)";
            btn.style.filter = "none";
        };
        btn.addEventListener("pointerup", release);
        btn.addEventListener("pointerleave", release);
        return btn;
    }

    const btnBank0 = makeRedBankButton(0, () => setBank(0));
    const btnBank1 = makeRedBankButton(1, () => setBank(1));

    abColumn.appendChild(btnBank0);
    abColumn.appendChild(btnBank1);
    upperRow.appendChild(abColumn);
    consoleShell.appendChild(upperRow);

    // Lower row inside blue shell: Two Light-Grey Pill Start/Select Buttons (< TAB >)
    const pillRow = document.createElement("div");
    pillRow.style.cssText = `
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 16px;
        padding-top: 6px;
    `;

    function makePillButton(title, onClick) {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.title = title;
        pill.style.cssText = `
            width: 64px;
            height: 12px;
            border-radius: 999px;
            border: none;
            background: #dcdcdc;
            cursor: pointer;
            padding: 0;
            transition: transform 0.06s ease, filter 0.1s ease;
        `;
        pill.addEventListener("pointerdown", () => {
            pill.style.transform = "scale(0.95)";
            pill.style.filter = "brightness(0.9)";
            onClick();
        });
        const release = () => {
            pill.style.transform = "scale(1)";
            pill.style.filter = "none";
        };
        pill.addEventListener("pointerup", release);
        pill.addEventListener("pointerleave", release);
        return pill;
    }

    const pillPrevTab = makePillButton("Previous Tab", () => {
        setTab((currentTab - 1 + TABS.length) % TABS.length);
    });
    const pillNextTab = makePillButton("Next Tab", () => {
        setTab((currentTab + 1) % TABS.length);
    });

    pillRow.appendChild(pillPrevTab);
    pillRow.appendChild(pillNextTab);
    consoleShell.appendChild(pillRow);
    stage.appendChild(consoleShell);

    // Right External Dark Charcoal D-Pad (always positioned on the side)
    const dpadWrap = document.createElement("div");
    dpadWrap.style.cssText = `
        position: relative;
        width: 144px;
        height: 144px;
        flex-shrink: 0;
    `;

    const svgNS = "http://www.w3.org/2000/svg";
    const dpadSvg = document.createElementNS(svgNS, "svg");
    dpadSvg.setAttribute("width", "144");
    dpadSvg.setAttribute("height", "144");
    dpadSvg.setAttribute("viewBox", "0 0 144 144");
    dpadSvg.style.display = "block";

    const vertArm = document.createElementNS(svgNS, "rect");
    vertArm.setAttribute("x", "46");
    vertArm.setAttribute("y", "0");
    vertArm.setAttribute("width", "52");
    vertArm.setAttribute("height", "144");
    vertArm.setAttribute("rx", "14");
    vertArm.setAttribute("fill", "#424242");

    const horizArm = document.createElementNS(svgNS, "rect");
    horizArm.setAttribute("x", "0");
    horizArm.setAttribute("y", "46");
    horizArm.setAttribute("width", "144");
    horizArm.setAttribute("height", "52");
    horizArm.setAttribute("rx", "14");
    horizArm.setAttribute("fill", "#424242");

    dpadSvg.appendChild(vertArm);
    dpadSvg.appendChild(horizArm);
    dpadWrap.appendChild(dpadSvg);

    function makeDpadHit(x, y, w, h, title, onTrigger) {
        const hit = document.createElement("div");
        hit.title = title;
        hit.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${w}px;
            height: ${h}px;
            cursor: pointer;
        `;
        let holdTimer = null;
        let repeatTimer = null;
        const stop = () => {
            clearTimeout(holdTimer);
            clearInterval(repeatTimer);
        };
        hit.addEventListener("pointerdown", e => {
            e.preventDefault();
            onTrigger();
            holdTimer = setTimeout(() => {
                repeatTimer = setInterval(onTrigger, 75);
            }, 280);
        });
        hit.addEventListener("pointerup", stop);
        hit.addEventListener("pointerleave", stop);
        dpadWrap.appendChild(hit);
    }

    makeDpadHit(46, 0, 52, 46, "Up: Increase Value", () => nudgeSelected(1));
    makeDpadHit(46, 98, 52, 46, "Down: Decrease Value", () => nudgeSelected(-1));
    makeDpadHit(0, 46, 46, 52, "Left: Previous Parameter", () => moveCursor(-1));
    makeDpadHit(98, 46, 46, 52, "Right: Next Parameter", () => moveCursor(1));

    stage.appendChild(dpadWrap);

    // Helpers
    function getActiveBank() {
        const tab = TABS[currentTab];
        return tab.banks[currentBank] || tab.banks[0];
    }

    function clampParam(meta, val) {
        const stepped = Math.round((val - meta.min) / meta.step) * meta.step + meta.min;
        const clamped = Math.max(meta.min, Math.min(meta.max, stepped));
        return Number(clamped.toFixed(4));
    }

    function setParamValue(id, val) {
        const meta = paramMetaMap[id];
        if (!meta) return;
        const next = clampParam(meta, val);
        paramValues[id] = next;
        if (patchConnection && typeof patchConnection.sendEventOrValue === "function") {
            patchConnection.sendEventOrValue(id, next);
        }
        renderScreen();
    }

    function nudgeSelected(dir) {
        const params = getActiveBank().params;
        const meta = params[selectedSlot];
        if (!meta) return;
        const cur = paramValues[meta.id] ?? meta.def;
        if (meta.log) {
            const factor = dir > 0 ? 1.12 : (1 / 1.12);
            let next = cur * factor;
            if (Math.round(next) === Math.round(cur)) next = cur + dir * meta.step;
            setParamValue(meta.id, next);
        } else {
            const rangeSteps = Math.round((meta.max - meta.min) / meta.step);
            const jump = rangeSteps > 40 ? Math.max(1, Math.round(rangeSteps / 40)) : 1;
            setParamValue(meta.id, cur + dir * meta.step * jump);
        }
    }

    function moveCursor(dir) {
        const params = getActiveBank().params;
        if (!params.length) return;
        selectedSlot = (selectedSlot + dir + params.length) % params.length;
        renderScreen();
    }

    function setBank(bankIdx) {
        const tab = TABS[currentTab];
        currentBank = bankIdx % tab.banks.length;
        const params = getActiveBank().params;
        if (selectedSlot >= params.length) {
            selectedSlot = Math.max(0, params.length - 1);
        }
        renderScreen();
    }

    function setTab(idx) {
        currentTab = idx;
        currentBank = 0;
        selectedSlot = 0;
        renderScreen();
    }

    function renderScreen() {
        const tab = TABS[currentTab];
        const bank = getActiveBank();

        // Update active bank badge & red button tooltips/indicators
        bankBadge.innerHTML = "";
        bankBadge.appendChild(renderPixelText(bank.name, 2, "#0d120b"));

        btnBank0.title = `Bank 1: ${tab.banks[0].name}`;
        btnBank1.title = `Bank 2: ${tab.banks[1].name}`;
        btnBank0.style.boxShadow = currentBank === 0 ? "0 0 0 3px #ffffff" : "none";
        btnBank1.style.boxShadow = currentBank === 1 ? "0 0 0 3px #ffffff" : "none";

        // Render active bank's parameters
        paramGrid.innerHTML = "";
        bank.params.forEach((meta, idx) => {
            const cell = document.createElement("div");
            const isSelected = idx === selectedSlot;
            cell.style.cssText = `
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 8px;
                padding: 6px 2px;
                border-radius: 3px;
                cursor: ns-resize;
                background: ${isSelected ? "rgba(13, 18, 11, 0.14)" : "transparent"};
                outline: ${isSelected ? "2px solid #0d120b" : "none"};
            `;

            const val = paramValues[meta.id] ?? meta.def;
            const valStr = meta.fmt(val);
            cell.appendChild(renderPixelText(valStr, 3, "#0d120b"));
            cell.appendChild(renderPixelText(meta.label, 3, "#0d120b"));

            cell.addEventListener("pointerdown", e => {
                e.preventDefault();
                selectedSlot = idx;
                renderScreen();
                const startY = e.clientY;
                const startVal = paramValues[meta.id] ?? meta.def;
                const span = meta.max - meta.min;

                const onMove = ev => {
                    const dy = startY - ev.clientY;
                    const delta = (dy / 110) * span;
                    setParamValue(meta.id, startVal + delta);
                };
                const onUp = () => {
                    window.removeEventListener("pointermove", onMove);
                    window.removeEventListener("pointerup", onUp);
                };
                window.addEventListener("pointermove", onMove);
                window.addEventListener("pointerup", onUp);
            });

            cell.addEventListener("dblclick", () => {
                setParamValue(meta.id, meta.def);
            });

            cell.addEventListener("wheel", e => {
                e.preventDefault();
                selectedSlot = idx;
                nudgeSelected(e.deltaY < 0 ? 1 : -1);
            }, { passive: false });

            paramGrid.appendChild(cell);
        });

        // Render < TAB_NAME >
        tabBar.innerHTML = "";
        const leftArrow = renderPixelText("<", 3, "#0d120b");
        const tabTitle = renderPixelText(tab.name, 3, "#0d120b");
        const rightArrow = renderPixelText(">", 3, "#0d120b");

        leftArrow.addEventListener("click", e => {
            e.stopPropagation();
            setTab((currentTab - 1 + TABS.length) % TABS.length);
        });
        rightArrow.addEventListener("click", e => {
            e.stopPropagation();
            setTab((currentTab + 1) % TABS.length);
        });
        tabBar.onclick = () => setTab((currentTab + 1) % TABS.length);

        tabBar.appendChild(leftArrow);
        tabBar.appendChild(tabTitle);
        tabBar.appendChild(rightArrow);
    }

    // Keyboard navigation support
    root.addEventListener("keydown", e => {
        if (e.key === "ArrowUp") { e.preventDefault(); nudgeSelected(1); }
        else if (e.key === "ArrowDown") { e.preventDefault(); nudgeSelected(-1); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); moveCursor(-1); }
        else if (e.key === "ArrowRight") { e.preventDefault(); moveCursor(1); }
        else if (e.key === "1" || e.key.toLowerCase() === "a") { setBank(0); }
        else if (e.key === "2" || e.key.toLowerCase() === "b") { setBank(1); }
        else if (e.key === "Tab") { e.preventDefault(); setTab((currentTab + 1) % TABS.length); }
    });

    // Subscribe to Cmajor host parameter updates
    if (patchConnection && typeof patchConnection.addParameterListener === "function") {
        Object.keys(paramMetaMap).forEach(id => {
            patchConnection.addParameterListener(id, value => {
                paramValues[id] = value;
                renderScreen();
            });
            if (typeof patchConnection.requestParameterValue === "function") {
                patchConnection.requestParameterValue(id);
            }
        });
    }

    renderScreen();
    return root;
}