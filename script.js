const display = document.getElementById("display");

/* ================= BASIC FUNCTIONS ================= */
function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

/* ================= SAFE CALCULATION ================= */
function calculate() {
  try {
    // Replace unsafe eval with Function constructor (safer control)
    const result = new Function("return " + display.value)();
    display.value = result;
  } catch {
    alert("Invalid Expression");
  }
}

/* ================= THEME TOGGLE ================= */
function toggleTheme() {
  document.body.classList.toggle("dark");

  // Save preference
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

/* Load saved theme */
window.onload = () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
};

/* ================= KEYBOARD SUPPORT ================= */
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key)) append(key);

  if (["+", "-", "*", "/"].includes(key)) append(key);

  if (key === "Enter") {
    e.preventDefault();
    calculate();
  }

  if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  }

  if (key === "Escape") {
    clearDisplay();
  }

  if (key === ".") append(".");
});