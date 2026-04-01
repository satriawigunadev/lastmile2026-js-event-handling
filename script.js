// Subtask 4.1: Access DOM Elements
const clickBtn = document.getElementById("click-me");
const hoverBox = document.getElementById("hover-box");
const nameInput = document.getElementById("name-input");
const colorSelect = document.getElementById("color-select");
const userForm = document.getElementById("user-form");
const logText = document.getElementById("log-text");
const lastKeySpan = document.getElementById("last-key");

// Subtask 4.2: click Event
clickBtn.addEventListener("click", () => {
  logText.innerText = "Button was clicked!";
});

// Subtask 4.3: input and change Events
nameInput.addEventListener("input", (e) => {
  logText.innerText = `User is typing: ${e.target.value}`;
});

colorSelect.addEventListener("change", (e) => {
  document.body.style.backgroundColor = e.target.value;
  logText.innerText = `Background changed to ${e.target.value}`;
});

// Subtask 4.4: submit Event
userForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent reload
  alert(`Form submitted! Hello, ${nameInput.value}`);
});

// Subtask 4.5: keyup Event
document.addEventListener("keyup", (e) => {
  lastKeySpan.innerText = e.key;
});

// Subtask 4.6: mouseover and mouseout Events
hoverBox.addEventListener("mouseover", () => {
  hoverBox.style.backgroundColor = "gold";
  hoverBox.innerText = "Inside!";
});

hoverBox.addEventListener("mouseout", () => {
  hoverBox.style.backgroundColor = "transparent";
  hoverBox.innerText = "Hover over me!";
});

// Subtask 4.7: blur Event (Focus handled via CSS, Blur handled here)
nameInput.addEventListener("blur", () => {
  console.log("Input field lost focus.");
});
