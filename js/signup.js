
/** @type {HTMLInputElement} */
const nameInput = document.getElementById("name");
/** @type {HTMLInputElement} */
const emailInput = document.getElementById("email");
/** @type {HTMLInputElement} */
const passwordInput = document.getElementById("password");
/** @type {HTMLInputElement} */
const confirmInput = document.getElementById("confirm-password");
/** @type {HTMLInputElement} */
const privacyCheckbox = document.getElementById("privacy");
/** @type {HTMLButtonElement} */
const signupButton = document.getElementById("signup-button");
/** @type {HTMLFormElement} */
const signupForm = document.getElementById("signup-form");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD_LENGTH = 8;

const fields = [nameInput, emailInput, passwordInput, confirmInput];
const touched = new Set();

/* ---------- Validation messages ---------- */

/**
 * Validates the name field.
 * @returns {string}
 */
function nameMessage() {
  return nameInput.value.trim() ? "" : "Bitte einen Namen eingeben.";
}

/**
 * Validates the email field.
 * @returns {string}
 */
function emailMessage() {
  const email = emailInput.value.trim();

  if (!email) return "Bitte eine E-Mail-Adresse eingeben.";

  if (!EMAIL_REGEX.test(email)) {
    return "Bitte eine gültige E-Mail-Adresse eingeben.";
  }

  return "";
}

/**
 * Validates the password field.
 * @returns {string}
 */
function passwordMessage() {
  const password = passwordInput.value;

  if (!password) return "Bitte ein Passwort eingeben.";

  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Das Passwort muss mindestens ${MIN_PASSWORD_LENGTH} Zeichen haben.`;
  }

  return "";
}

/**
 * Validates the password confirmation field.
 * @returns {string}
 */
function confirmMessage() {
  if (!confirmInput.value) return "Bitte das Passwort bestätigen.";

  if (confirmInput.value !== passwordInput.value) {
    return "Die Passwörter stimmen nicht überein.";
  }

  return "";
}

/**
 * Sets custom validity for all fields.
 * @returns {void}
 */
function validateFields() {
  nameInput.setCustomValidity(nameMessage());
  emailInput.setCustomValidity(emailMessage());
  passwordInput.setCustomValidity(passwordMessage());
  confirmInput.setCustomValidity(confirmMessage());
}

/* ---------- Error display ---------- */

/**
 * Creates an error element for an input.
 * @param {HTMLInputElement} input
 * @param {Element} wrapper
 * @returns {HTMLParagraphElement}
 */
function createErrorElement(input, wrapper) {
  const error = document.createElement("p");

  error.className = "error-message";
  error.id = `${input.id}-error`;
  error.setAttribute("aria-live", "polite");

  wrapper.append(error);
  input.setAttribute("aria-describedby", error.id);

  return error;
}

/**
 * Returns or creates the error element.
 * @param {HTMLInputElement} input
 * @returns {Element}
 */
function getErrorElement(input) {
  const wrapper = input.closest(".signup-input");
  const error = wrapper.querySelector(".error-message");

  return error || createErrorElement(input, wrapper);
}

/**
 * Displays or clears an error.
 * @param {HTMLInputElement} input
 * @param {string} message
 * @returns {void}
 */
function setError(input, message) {
  getErrorElement(input).textContent = message;
  input.classList.toggle("input-error", Boolean(message));
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

/**
 * Renders errors for touched fields.
 * @returns {void}
 */
function renderErrors() {
  fields.forEach((field) => {
    setError(field, touched.has(field) ? field.validationMessage : "");
  });
}

/* ---------- Button & refresh ---------- */

/**
 * Updates the signup button state.
 * @returns {void}
 */
function updateButton() {
  const fieldsAreValid = fields.every((field) => field.validity.valid);
  signupButton.disabled = !fieldsAreValid;
}

/**
 * Refreshes validation and UI.
 * @returns {void}
 */
function refresh() {
  validateFields();
  renderErrors();
  updateButton();
}

/* ---------- Events ---------- */

/**
 * Marks a field as touched.
 * @param {HTMLInputElement} field
 * @returns {void}
 */
function markTouched(field) {
  touched.add(field);
  refresh();
}

/**
 * Creates the account in the database.
 * @returns {Promise<boolean>}
 */
async function createAccount() {
  signupButton.disabled = true;

  try {
    await AuthApi.createUser(
      nameInput.value.trim(),
      emailInput.value.trim(),
      passwordInput.value
    );

    return true;
  } catch {
    return false;
  } finally {
    updateButton();
  }
}

/**
 * Handles form submission.
 * @param {SubmitEvent} event
 * @returns {Promise<void>}
 */
async function handleSubmit(event) {
  event.preventDefault();

  fields.forEach((field) => touched.add(field));
  refresh();

  if (signupButton.disabled) return;

  if (!privacyCheckbox.checked) {
    document.getElementById("privacy-error").textContent =
      "Bitte akzeptiere die Datenschutzerklärung.";

    return;
  }

  const created = await createAccount();

  if (!created) {
    setError(
      emailInput,
      "Diese E-Mail ist schon registriert, oder die Datenbank ist nicht erreichbar."
    );
    return;
  }


  setSession({
    type: "user",
    name: nameInput.value.trim(),
    email: emailInput.value.trim()
  });

  signupButton.disabled = true;
sessionStorage.setItem(
  "joinToast",
  "Account created successfully!"
);

window.location.href = "./summary.html";
}

/**
 * Registers event listeners and initializes the form.
 * @returns {void}
 */

/** @type {HTMLInputElement} */
const nameInput = document.getElementById("name");
/** @type {HTMLInputElement} */
const emailInput = document.getElementById("email");
/** @type {HTMLInputElement} */
const passwordInput = document.getElementById("password");
/** @type {HTMLInputElement} */
const confirmInput = document.getElementById("confirm-password");
/** @type {HTMLInputElement} */
const privacyCheckbox = document.getElementById("privacy");
/** @type {HTMLButtonElement} */
const signupButton = document.getElementById("signup-button");
/** @type {HTMLFormElement} */
const signupForm = document.getElementById("signup-form");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD_LENGTH = 8;

const fields = [nameInput, emailInput, passwordInput, confirmInput];
const touched = new Set();

/* ---------- Validation messages ---------- */

/**
 * Validates the name field.
 * @returns {string}
 */
function nameMessage() {
  return nameInput.value.trim() ? "" : "Bitte einen Namen eingeben.";
}

/**
 * Validates the email field.
 * @returns {string}
 */
function emailMessage() {
  const email = emailInput.value.trim();

  if (!email) return "Bitte eine E-Mail-Adresse eingeben.";

  if (!EMAIL_REGEX.test(email)) {
    return "Bitte eine gültige E-Mail-Adresse eingeben.";
  }

  return "";
}

/**
 * Validates the password field.
 * @returns {string}
 */
function passwordMessage() {
  const password = passwordInput.value;

  if (!password) return "Bitte ein Passwort eingeben.";

  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Das Passwort muss mindestens ${MIN_PASSWORD_LENGTH} Zeichen haben.`;
  }

  return "";
}

/**
 * Validates the password confirmation field.
 * @returns {string}
 */
function confirmMessage() {
  if (!confirmInput.value) return "Bitte das Passwort bestätigen.";

  if (confirmInput.value !== passwordInput.value) {
    return "Die Passwörter stimmen nicht überein.";
  }

  return "";
}

/**
 * Sets custom validity for all fields.
 * @returns {void}
 */
function validateFields() {
  nameInput.setCustomValidity(nameMessage());
  emailInput.setCustomValidity(emailMessage());
  passwordInput.setCustomValidity(passwordMessage());
  confirmInput.setCustomValidity(confirmMessage());
}

/* ---------- Error display ---------- */

/**
 * Creates an error element for an input.
 * @param {HTMLInputElement} input
 * @param {Element} wrapper
 * @returns {HTMLParagraphElement}
 */
function createErrorElement(input, wrapper) {
  const error = document.createElement("p");

  error.className = "error-message";
  error.id = `${input.id}-error`;
  error.setAttribute("aria-live", "polite");

  wrapper.append(error);
  input.setAttribute("aria-describedby", error.id);

  return error;
}

/**
 * Returns or creates the error element.
 * @param {HTMLInputElement} input
 * @returns {Element}
 */
function getErrorElement(input) {
  const wrapper = input.closest(".signup-input");
  const error = wrapper.querySelector(".error-message");

  return error || createErrorElement(input, wrapper);
}

/**
 * Displays or clears an error.
 * @param {HTMLInputElement} input
 * @param {string} message
 * @returns {void}
 */
function setError(input, message) {
  getErrorElement(input).textContent = message;
  input.classList.toggle("input-error", Boolean(message));
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

/**
 * Renders errors for touched fields.
 * @returns {void}
 */
function renderErrors() {
  fields.forEach((field) => {
    setError(field, touched.has(field) ? field.validationMessage : "");
  });
}

/* ---------- Button & refresh ---------- */

/**
 * Updates the signup button state.
 * @returns {void}
 */
function updateButton() {
  const fieldsAreValid = fields.every((field) => field.validity.valid);
  signupButton.disabled = !fieldsAreValid;
}

/**
 * Refreshes validation and UI.
 * @returns {void}
 */
function refresh() {
  validateFields();
  renderErrors();
  updateButton();
}

/* ---------- Events ---------- */

/**
 * Marks a field as touched.
 * @param {HTMLInputElement} field
 * @returns {void}
 */
function markTouched(field) {
  touched.add(field);
  refresh();
}

/**
 * Creates the account in the database.
 * @returns {Promise<boolean>}
 */
async function createAccount() {
  signupButton.disabled = true;

  try {
    await AuthApi.createUser(
      nameInput.value.trim(),
      emailInput.value.trim(),
      passwordInput.value
    );

    return true;
  } catch {
    return false;
  } finally {
    updateButton();
  }
}

/**
 * Handles form submission.
 * @param {SubmitEvent} event
 * @returns {Promise<void>}
 */
async function handleSubmit(event) {
  event.preventDefault();

  fields.forEach((field) => touched.add(field));
  refresh();

  if (signupButton.disabled) return;

  if (!privacyCheckbox.checked) {
    document.getElementById("privacy-error").textContent =
      "Bitte akzeptiere die Datenschutzerklärung.";

    return;
  }

  const created = await createAccount();

  if (!created) {
    setError(
      emailInput,
      "Diese E-Mail ist schon registriert, oder die Datenbank ist nicht erreichbar."
    );
    return;
  }

  setSession({
    type: "user",
    name: nameInput.value.trim(),
    email: emailInput.value.trim()
  });

  signupButton.disabled = true;

  sessionStorage.setItem(
    "joinToast",
    "Account created successfully!"
  );

  window.location.href = "./summary.html";
}

/**
 * Registers event listeners and initializes the form.
 * @returns {void}
 */
function init() {
  fields.forEach((field) => {
    field.addEventListener("blur", () => markTouched(field));
  });

  signupForm.addEventListener("input", refresh);
  signupForm.addEventListener("submit", handleSubmit);

  privacyCheckbox.addEventListener("change", () => {
    if (privacyCheckbox.checked) {
      document.getElementById("privacy-error").textContent = "";
    }

    updateButton();
  });

  validateFields();
  updateButton();
}

init();
