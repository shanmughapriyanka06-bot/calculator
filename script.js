/**
 * ==========================================================================
 * MODERN RESPONSIVE CALCULATOR - JAVASCRIPT LOGIC
 * Beginner-friendly, modular Vanilla JS implementation.
 * ==========================================================================
 */

// Wait for the DOM to fully load before initializing the calculator
document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------------------
       1. DOM Element References
       ---------------------------------------------------------------------- */
    const displayElement = document.getElementById('display');
    const expressionElement = document.getElementById('expression');
    const keypadElement = document.querySelector('.calculator-keypad');
    const themeToggleBtn = document.getElementById('theme-toggle');

    /* ----------------------------------------------------------------------
       2. Calculator Application State
       ---------------------------------------------------------------------- */
    let currentInput = '0';      // Active number being typed
    let previousInput = '';     // Stored first operand
    let operator = null;         // Selected mathematical operator (+, -, ×, ÷)
    let isCalculated = false;    // Tracks if result was just evaluated
    let isErrorState = false;    // Tracks error mode (e.g. Division by zero)

    /* ----------------------------------------------------------------------
       3. Theme Management (Light / Dark Mode with LocalStorage)
       ---------------------------------------------------------------------- */
    function initTheme() {
        const savedTheme = localStorage.getItem('calculator-theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('calculator-theme', newTheme);
    }

    /* ----------------------------------------------------------------------
       4. Display Renderer
       ---------------------------------------------------------------------- */
    function updateDisplay() {
        // Render main display value
        displayElement.textContent = currentInput;

        // Dynamic font sizing if string is long
        if (currentInput.length > 10) {
            displayElement.style.fontSize = '1.5rem';
        } else if (currentInput.length > 7) {
            displayElement.style.fontSize = '1.8rem';
        } else {
            displayElement.style.fontSize = '2.2rem';
        }

        // Render upper expression line
        if (operator && previousInput !== '') {
            expressionElement.textContent = `${previousInput} ${operator}`;
        } else {
            expressionElement.textContent = '';
        }
    }

    /* ----------------------------------------------------------------------
       5. Number & Decimal Handling
       ---------------------------------------------------------------------- */
    function appendNumber(number) {
        if (isErrorState) {
            clearAll();
        }

        // Reset display if a new number is pressed right after evaluation (=)
        if (isCalculated) {
            currentInput = number;
            isCalculated = false;
        } else {
            // Replace initial zero unless entering multiple zeros or decimals
            if (currentInput === '0') {
                currentInput = number;
            } else {
                // Prevent exceedingly long inputs
                if (currentInput.length < 15) {
                    currentInput += number;
                }
            }
        }
        updateDisplay();
    }

    function appendDecimal() {
        if (isErrorState) {
            clearAll();
        }

        if (isCalculated) {
            currentInput = '0.';
            isCalculated = false;
            updateDisplay();
            return;
        }

        // Prevent adding multiple decimals to a single operand
        if (!currentInput.includes('.')) {
            currentInput += '.';
            updateDisplay();
        }
    }

    /* ----------------------------------------------------------------------
       6. Operator & Calculation Core Logic
       ---------------------------------------------------------------------- */
    function handleOperator(selectedOperator) {
        if (isErrorState) return;

        // If an operator is selected and previous operand exists, execute intermediate evaluation
        if (operator !== null && !isCalculated) {
            calculateResult();
        }

        previousInput = currentInput;
        operator = selectedOperator;
        isCalculated = false;
        currentInput = '0';
        updateDisplay();
    }

    function calculateResult() {
        if (operator === null || isErrorState) return;

        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);

        // Safety validation for invalid number conversions
        if (isNaN(prev) || isNaN(current)) return;

        let result = 0;

        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '×':
                result = prev * current;
                break;
            case '÷':
                // Check for division by zero
                if (current === 0) {
                    setError('Cannot divide by 0');
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }

        // Clean up floating point precision issues (e.g. 0.1 + 0.2 = 0.3)
        result = Math.round(result * 1e10) / 1e10;

        // Show completed calculation expression line (e.g., "12 + 5 =")
        expressionElement.textContent = `${previousInput} ${operator} ${currentInput} =`;

        currentInput = String(result);
        operator = null;
        previousInput = '';
        isCalculated = true;

        displayElement.textContent = currentInput;
    }

    function handlePercentage() {
        if (isErrorState) return;
        const currentNum = parseFloat(currentInput);
        if (isNaN(currentNum)) return;

        // Calculate percentage (e.g. 50% = 0.5)
        const percentResult = Math.round((currentNum / 100) * 1e10) / 1e10;
        currentInput = String(percentResult);
        isCalculated = true;
        updateDisplay();
    }

    /* ----------------------------------------------------------------------
       7. Clear & Backspace Functions
       ---------------------------------------------------------------------- */
    // All Clear (AC) - Resets full calculator state
    function clearAll() {
        currentInput = '0';
        previousInput = '';
        operator = null;
        isCalculated = false;
        isErrorState = false;
        expressionElement.textContent = '';
        updateDisplay();
    }

    // Clear Entry (C) - Resets active input field only
    function clearEntry() {
        if (isErrorState) {
            clearAll();
            return;
        }
        currentInput = '0';
        updateDisplay();
    }

    // Backspace (⌫) - Removes last character
    function deleteLastChar() {
        if (isErrorState || isCalculated) {
            clearAll();
            return;
        }

        if (currentInput.length === 1 || (currentInput.length === 2 && currentInput.startsWith('-'))) {
            currentInput = '0';
        } else {
            currentInput = currentInput.slice(0, -1);
        }
        updateDisplay();
    }

    // Display Error Message Helper
    function setError(errorMessage) {
        currentInput = errorMessage;
        isErrorState = true;
        operator = null;
        previousInput = '';
        expressionElement.textContent = '';
        displayElement.textContent = errorMessage;
        displayElement.style.fontSize = '1.4rem';
    }

    /* ----------------------------------------------------------------------
       8. Visual Touch Ripple Animation
       ---------------------------------------------------------------------- */
    function createRipple(event, button) {
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        const rect = button.getBoundingClientRect();
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - rect.left - radius}px`;
        circle.style.top = `${event.clientY - rect.top - radius}px`;
        circle.classList.add('ripple');

        // Remove old ripples
        const existingRipple = button.querySelector('.ripple');
        if (existingRipple) {
            existingRipple.remove();
        }

        button.appendChild(circle);
    }

    /* ----------------------------------------------------------------------
       9. Event Listeners (Click & Keypad Delegation)
       ---------------------------------------------------------------------- */
    keypadElement.addEventListener('click', (event) => {
        const button = event.target.closest('.btn');
        if (!button) return;

        // Trigger visual ripple effect
        createRipple(event, button);

        // Read button datasets
        const { number, operator: op, action } = button.dataset;

        if (number !== undefined) {
            appendNumber(number);
        } else if (op !== undefined) {
            handleOperator(op);
        } else if (action !== undefined) {
            switch (action) {
                case 'all-clear':
                    clearAll();
                    break;
                case 'clear-entry':
                    clearEntry();
                    break;
                case 'backspace':
                    deleteLastChar();
                    break;
                case 'decimal':
                    appendDecimal();
                    break;
                case 'calculate':
                    calculateResult();
                    break;
                case 'percentage':
                    handlePercentage();
                    break;
            }
        }
    });

    themeToggleBtn.addEventListener('click', toggleTheme);

    /* ----------------------------------------------------------------------
       10. Keyboard Shortcut Integration
       ---------------------------------------------------------------------- */
    document.addEventListener('keydown', (event) => {
        const key = event.key;
        let matchedSelector = null;

        // Numbers 0-9
        if (/^[0-9]$/.test(key)) {
            appendNumber(key);
            matchedSelector = `[data-number="${key}"]`;
        }
        // Decimals
        else if (key === '.') {
            appendDecimal();
            matchedSelector = `[data-action="decimal"]`;
        }
        // Basic Operators
        else if (key === '+') {
            handleOperator('+');
            matchedSelector = `[data-operator="+"]`;
        } else if (key === '-') {
            handleOperator('-');
            matchedSelector = `[data-operator="-"]`;
        } else if (key === '*') {
            handleOperator('×');
            matchedSelector = `[data-operator="×"]`;
        } else if (key === '/') {
            event.preventDefault(); // Prevent browser quick-find shortcut
            handleOperator('÷');
            matchedSelector = `[data-operator="÷"]`;
        } else if (key === '%') {
            handlePercentage();
            matchedSelector = `[data-action="percentage"]`;
        }
        // Equals / Enter
        else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            calculateResult();
            matchedSelector = `[data-action="calculate"]`;
        }
        // Backspace
        else if (key === 'Backspace') {
            deleteLastChar();
            matchedSelector = `[data-action="backspace"]`;
        }
        // Escape -> All Clear (AC)
        else if (key === 'Escape') {
            clearAll();
            matchedSelector = `[data-action="all-clear"]`;
        }
        // Delete -> Clear Entry (C)
        else if (key === 'Delete') {
            clearEntry();
            matchedSelector = `[data-action="clear-entry"]`;
        }

        // Add press feedback animation for keypress
        if (matchedSelector) {
            const btn = document.querySelector(matchedSelector);
            if (btn) {
                btn.classList.add('keyboard-active');
                setTimeout(() => btn.classList.remove('keyboard-active'), 150);
            }
        }
    });

    /* Initialize Default Theme */
    initTheme();
    updateDisplay();
});
