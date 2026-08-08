# Modern Responsive Calculator 🧮

A modern, responsive calculator web application designed with a sleek **Glassmorphism UI**, smooth ambient glow animations, dynamic theme toggling (Dark/Light mode), and full keyboard shortcut support.

Built strictly using pure **HTML5, CSS3, and Vanilla JavaScript** with clean, modular, beginner-friendly code without any third-party frameworks or external JavaScript dependencies.

---

## ✨ Features

- **Modern Glassmorphism UI**: Backdrop blur filter, semi-transparent frosted surfaces, and vibrant ambient background shapes.
- **Dual-Line Display**: Real-time expression line showing calculation history above the main output display.
- **Dark & Light Mode Toggle**: Smooth theme switching with `localStorage` persistence.
- **Full Keyboard Support**: Supports numerical entry, standard operators (`+`, `-`, `*`, `/`), `Enter` (`=`), `Backspace` (`⌫`), `Escape` (`AC`), and `Delete` (`C`).
- **Interactive Button Ripples**: Custom CSS & JS ripple animations on key presses and touch clicks.
- **Comprehensive Math & Error Safety**:
  - Addition (`+`), Subtraction (`-`), Multiplication (`×`), Division (`÷`), and Percentage (`%`).
  - Floating point precision error correction (e.g. `0.1 + 0.2` outputs `0.3`).
  - Division by zero detection (`Cannot divide by 0`).
  - Prevents multiple decimal entries (`.`) in a single operand.
  - Distinguishes **All Clear (AC)** from **Clear Entry (C)**.
- **Fully Responsive**: Optimized for mobile touchscreens, tablets, and desktop devices.

---

## 🛠️ Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic structure and accessibility markup |
| **CSS3** | Glassmorphism styling, CSS variables, flexbox, grid, keyframe animations |
| **Vanilla JavaScript** | Event listeners, mathematical evaluation, theme persistence, DOM manipulation |
| **Google Fonts** | *Outfit* (ui font) & *JetBrains Mono* (digits font) |

---

## 📁 Folder Structure

```text
Calculator/
│── index.html    # Core markup structure & layout
│── style.css     # CSS custom properties, glassmorphism design system & responsiveness
│── script.js     # Modular state machine, event listeners & math evaluation logic
└── README.md     # Comprehensive project documentation
```

---

## 🚀 How to Run the Project

1. **Clone or Download** the repository to your local computer:
   ```bash
   git clone https://github.com/your-username/calculator.git
   ```
2. **Open directly in browser**:
   - Double-click on `index.html` to open it in any modern browser (Chrome, Firefox, Edge, Safari).
3. **Alternatively (Live Server)**:
   - If using VS Code, right-click `index.html` and select **"Open with Live Server"**, or run a standard python server:
   ```bash
   python -m http.server 8000
   ```

---

## ⌨️ Keyboard Shortcuts Reference

| Keyboard Key | Action | Button Equivalent |
| :--- | :--- | :--- |
| `0` – `9` | Input Number Digits | `0` – `9` |
| `.` | Input Decimal | `.` |
| `+` | Addition | `+` |
| `-` | Subtraction | `-` |
| `*` | Multiplication | `×` |
| `/` | Division | `÷` |
| `%` | Percentage | `%` |
| `Enter` or `=` | Calculate Result | `=` |
| `Backspace` | Erase Last Digit | `⌫` |
| `Delete` | Clear Current Entry | `C` |
| `Escape` | All Clear (Reset) | `AC` |

---

## 🔮 Future Improvements

- [ ] History Log panel to view past calculations.
- [ ] Scientific calculator functions (Square root `√`, Power `x^y`, Sin/Cos/Tan, Pi `π`).
- [ ] Customizable background gradient color themes.
- [ ] Sound effect toggle for button feedback.

---

## 📄 License

This project is open-source and free to use under the MIT License.
