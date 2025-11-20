/**
 * Automatic Door Locker Simulation
 * Implements SR Flip-Flop Logic
 */

// State Variable (Q)
// 0 = Unlocked (Reset state)
// 1 = Locked (Set state)
let Q = 0;

// DOM Elements
const door = document.getElementById('door');
const lockIcon = document.getElementById('lockIcon');
const statusText = document.getElementById('statusText');
const qValueDisplay = document.getElementById('qValue');
const ledRed = document.getElementById('ledRed');
const ledGreen = document.getElementById('ledGreen');
const btnSet = document.getElementById('btnSet');
const btnReset = document.getElementById('btnReset');

// Truth Table Rows
const rowLock = document.getElementById('row-lock');
const rowUnlock = document.getElementById('row-unlock');
const rowHold = document.getElementById('row-hold');

/**
 * Updates the UI based on the current state Q
 */
function updateUI() {
    // Update Q Display
    qValueDisplay.textContent = Q;

    // Update LEDs
    if (Q === 1) {
        ledRed.classList.add('active');
        ledGreen.classList.remove('active');
        statusText.textContent = "DOOR LOCKED";
        statusText.style.color = "var(--accent-red)";
        
        // Door Visuals
        door.classList.add('locked');
        door.classList.remove('open');
    } else {
        ledRed.classList.remove('active');
        ledGreen.classList.add('active');
        statusText.textContent = "DOOR UNLOCKED";
        statusText.style.color = "var(--accent-green)";
        
        // Door Visuals
        door.classList.remove('locked');
        // Optional: visually open the door slightly to show it's unlocked
        // door.classList.add('open'); 
    }
}

/**
 * Highlights the active row in the truth table
 * @param {string} rowId - The ID of the row to highlight
 */
function highlightRow(rowId) {
    [rowLock, rowUnlock, rowHold].forEach(row => row.classList.remove('active-row'));
    if (rowId) {
        const row = document.getElementById(rowId);
        if (row) row.classList.add('active-row');
    }
}

/**
 * SR Flip-Flop Logic Function
 * @param {number} S - Set input (0 or 1)
 * @param {number} R - Reset input (0 or 1)
 */
function srFlipFlop(S, R) {
    // Logic Table
    // S=1, R=0 -> Q=1 (Set)
    // S=0, R=1 -> Q=0 (Reset)
    // S=0, R=0 -> Q=Q (Hold)
    // S=1, R=1 -> Invalid (Ignored in this sim or treated as Hold/Invalid)

    if (S === 1 && R === 0) {
        Q = 1;
        highlightRow('row-lock');
    } else if (S === 0 && R === 1) {
        Q = 0;
        highlightRow('row-unlock');
    } else if (S === 0 && R === 0) {
        // Hold state
        highlightRow('row-hold');
    } else {
        // Invalid state (1, 1) - For safety we can ignore or alert
        console.warn("Invalid State S=1, R=1");
    }

    updateUI();
}

// Event Listeners
btnSet.addEventListener('click', () => {
    srFlipFlop(1, 0);
    
    // Reset inputs visually after a short delay to simulate "pulse" or button release
    // In a real latch, inputs might stay high, but for buttons we simulate a press
    setTimeout(() => {
        highlightRow('row-hold'); // Return to hold state visualization
    }, 500);
});

btnReset.addEventListener('click', () => {
    srFlipFlop(0, 1);
    
    setTimeout(() => {
        highlightRow('row-hold');
    }, 500);
});

// Initialize
updateUI();
highlightRow('row-hold');
