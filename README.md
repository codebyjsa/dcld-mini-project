# Automatic Door Locker Simulation Using SR Flip-Flop

## 📖 Introduction
Welcome to the **Automatic Door Locker Simulation**! This project is a web-based demonstration of a fundamental concept in Digital Circuits and Logic Design (DCLD): the **SR Flip-Flop (Set-Reset Latch)**.

Imagine a digital door lock. You have one button to **Lock** it and another to **Unlock** it.
- When you lock it, it *stays* locked even if you stop pressing the button.
- When you unlock it, it *stays* unlocked.
This "memory" of the last state is exactly what an SR Flip-Flop does in digital electronics. This project simulates that hardware behavior using software.

---

## 🎯 Aim & Objective
The main goal of this project is to visually demonstrate how a digital latch works without needing physical wires or breadboards.
**We aim to show:**
1.  **SET Operation (S=1):** How the system enters a "Locked" state.
2.  **RESET Operation (R=1):** How the system enters an "Unlocked" state.
3.  **Memory/Hold State (S=0, R=0):** How the system *remembers* its last state when no buttons are pressed.

---

## 🧠 DCLD Concepts Explained
### What is an SR Flip-Flop?
An **SR Flip-Flop** (or SR Latch) is a basic digital memory circuit. It has two inputs and two outputs:
- **Inputs:**
    - **S (Set):** Sets the output to High (1).
    - **R (Reset):** Resets the output to Low (0).
- **Outputs:**
    - **Q:** The current state (1 = Locked, 0 = Unlocked).
    - **Q' (Q-bar):** The inverse of Q (not used in this simple simulation, but always opposite to Q).

### Why is it called a "Latch"?
Because it "latches" onto a piece of data (0 or 1). Once you set it to 1, it stays at 1 until you explicitly reset it. This is the building block of computer memory (RAM)!

---

## ⚙️ Working Principle
This simulation maps the hardware logic directly to the web interface:

| Hardware Concept | Web Simulation Equivalent | Action |
| :--- | :--- | :--- |
| **SET Input (S)** | **"SET (Lock)" Button** | Pressing this sends a "1" to the S input. |
| **RESET Input (R)** | **"RESET (Unlock)" Button** | Pressing this sends a "1" to the R input. |
| **Output (Q)** | **Door Status / LED** | Q=1 means Locked (Red LED). Q=0 means Unlocked (Green LED). |

### The Logic Flow (Step-by-Step)
1.  **Initial State:** The door starts **Unlocked** (Green LED ON, Q=0).
2.  **User Clicks SET:**
    - Input S becomes **1**. Input R is **0**.
    - The Logic Rule says: **"If S=1, make Q=1"**.
    - **Result:** Red LED turns ON, Door Locks.
3.  **User Releases Button:**
    - Input S becomes **0**. Input R is **0**.
    - The Logic Rule says: **"If S=0 and R=0, Keep Q as it is"**.
    - **Result:** The door *stays* Locked. (Memory!)
4.  **User Clicks RESET:**
    - Input S is **0**. Input R becomes **1**.
    - The Logic Rule says: **"If R=1, make Q=0"**.
    - **Result:** Green LED turns ON, Door Unlocks.

---

## 📊 Truth Table
This is the mathematical rulebook for the SR Flip-Flop used in this project:

| **S (Set)** | **R (Reset)** | **Q (Next State)** | **Description** |
| :---: | :---: | :---: | :--- |
| **1** | **0** | **1** | **Locked (Set)** |
| **0** | **1** | **0** | **Unlocked (Reset)** |
| **0** | **0** | **Q (Previous)** | **No Change (Memory)** |
| **1** | **1** | **Invalid** | *Forbidden State (Not used)* |

---

## 💻 Tech Stack
We used standard web technologies to recreate this hardware behavior:

- **HTML5 (HyperText Markup Language):**
    - Acts like the **PCB (Printed Circuit Board)**. It provides the structure: the buttons, the LED divs, and the door container.
- **CSS3 (Cascading Style Sheets):**
    - Acts like the **Casing & Aesthetics**. It makes the LEDs glow neon, gives the glass-like effect to the panels, and handles the smooth door animations.
- **JavaScript (Vanilla JS):**
    - Acts like the **Integrated Circuit (IC) / Logic Gate**. It contains the "brain" of the flip-flop. It checks the button clicks (inputs) and decides which LED to turn on (output) based on the Truth Table rules.

---

## 🚀 Features
- **Visual Door Animation:** See the door physically lock and unlock.
- **Real-time LED Indicators:**
    - 🔴 **Red Glow:** Danger/Closed/Locked.
    - 🟢 **Green Glow:** Safe/Open/Unlocked.
- **Interactive Truth Table:** The table highlights the active row in real-time so you can learn the logic as you click.
- **Premium UI:** Modern "Glassmorphism" design that looks great on any device.

---

## 🛠️ System Design
```mermaid
graph TD
    User[User] -->|Clicks SET| S_Input[Input S=1]
    User -->|Clicks RESET| R_Input[Input R=1]
    
    subgraph "SR Flip-Flop Logic (JavaScript)"
    S_Input --> Logic{Check Inputs}
    R_Input --> Logic
    Logic -->|S=1, R=0| State_Set[State Q = 1]
    Logic -->|S=0, R=1| State_Reset[State Q = 0]
    Logic -->|S=0, R=0| State_Hold[Keep Previous Q]
    end
    
    State_Set -->|Update UI| Red_LED[🔴 Red LED ON]
    State_Set -->|Update UI| Door_Locked[🔒 Door Locked]
    
    State_Reset -->|Update UI| Green_LED[🟢 Green LED ON]
    State_Reset -->|Update UI| Door_Unlocked[🔓 Door Unlocked]
```

---

## 🏁 Conclusion
This project successfully bridges the gap between **Digital Electronics theory** and **Software implementation**. By using a web application, we can visualize invisible electrical signals and understand exactly how digital memory works in real-world devices like automatic door locks.

---

## 👥 Contributors
- **Jasdeep Singh** (243556)
- **Jai Kishan Soni** (2435551)

