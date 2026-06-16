const display = document.getElementById('display');
let expression = '';

const operators = ['+', '-', '*', '/'];

function updateDisplay(value) {
  display.textContent = value || '0';
}

function sanitizeExpression(expr) {
  return expr.replace(/[^0-9.+\-*/()]/g, '');
}

function evaluateExpression() {
  if (!expression) return;
  const sanitized = sanitizeExpression(expression);
  try {
    const result = new Function(`return ${sanitized}`)();
    if (Number.isFinite(result)) {
      expression = String(result);
      updateDisplay(expression);
    } else {
      updateDisplay('Error');
      expression = '';
    }
  } catch {
    updateDisplay('Error');
    expression = '';
  }
}

function appendValue(value) {
  if (display.textContent === 'Error') {
    expression = '';
  }

  if (operators.includes(value)) {
    if (!expression) return;
    if (operators.includes(expression.slice(-1))) {
      expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }
  } else if (value === '.') {
    const lastNumber = expression.split(/[-+*/]/).pop();
    if (lastNumber.includes('.')) return;
    expression += value;
  } else {
    expression += value;
  }

  updateDisplay(expression);
}

function clearAll() {
  expression = '';
  updateDisplay('0');
}

function backspace() {
  expression = expression.slice(0, -1);
  updateDisplay(expression);
}

function handleButtonClick(event) {
  const button = event.target.closest('button');
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === 'clear') {
    clearAll();
    return;
  }

  if (action === 'backspace') {
    backspace();
    return;
  }

  if (action === 'evaluate') {
    evaluateExpression();
    return;
  }

  if (value) {
    appendValue(value);
  }
}

function handleKeyboard(event) {
  const key = event.key;

  if (/^[0-9]$/.test(key)) {
    appendValue(key);
    return;
  }

  if (operators.includes(key)) {
    appendValue(key);
    return;
  }

  if (key === '.' || key === ',') {
    appendValue('.');
    return;
  }

  if (key === 'Enter' || key === '=') {
    event.preventDefault();
    evaluateExpression();
    return;
  }

  if (key === 'Backspace') {
    backspace();
    return;
  }

  if (key === 'Escape' || key.toLowerCase() === 'c') {
    clearAll();
  }
}

document.querySelector('.keypad').addEventListener('click', handleButtonClick);
document.addEventListener('keydown', handleKeyboard);
updateDisplay('0');
