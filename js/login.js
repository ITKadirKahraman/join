
/** @type {HTMLFormElement} */
const loginForm = document.getElementById("login-form");
/** @type {HTMLInputElement} */
const loginEmail = document.getElementById("email");
/** @type {HTMLInputElement} */
const loginPassword = document.getElementById("password");
/** @type {HTMLButtonElement} */
const loginButton = loginForm.querySelector('button[type="submit"]');
/** @type {HTMLElement} */
const emailError = document.getElementById("email-error");
/** @type {HTMLElement} */
const passwordError = document.getElementById("password-error");

/** @type {RegExp} Basic email format check */
const LOGIN_EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;

/**
 * Checks both fields and collects all errors
 * @returns {Array<{field: string, message: string}>}
 */
function getLoginMessage() {
    const email = loginEmail.value.trim();
    const errors = [];

    if (!email) {
        errors.push({
            field: "email",
            message: "Bitte eine E-Mail-Adresse eingeben."
        });
    } else if (!LOGIN_EMAIL_REGEX.test(email)) {
        errors.push({
            field: "email",
            message: "Bitte eine gültige E-Mail-Adresse eingeben."
        });
    }

    if (!loginPassword.value) {
        errors.push({
            field: "password",
            message: "Bitte ein Passwort eingeben."
        });
    }

    return errors;
}

/**
 * Shows errors under the corresponding fields
 * @param {Array<{field: string, message: string}>} errors
 */
function showLoginError(errors = []) {
    const emailMessage = errors.find(error => error.field === "email");
    const passwordMessage = errors.find(error => error.field === "password");

    emailError.textContent = emailMessage?.message || "";
    passwordError.textContent = passwordMessage?.message || "";

    loginEmail.classList.toggle("input-error", Boolean(emailMessage));
    loginPassword.classList.toggle("input-error", Boolean(passwordMessage));
}

/**
 * Asks the database; the button stays disabled while it works
 * @returns {Promise<{name: string, email: string}|null>}
 */
async function checkLoginData() {
    loginButton.disabled = true;

    try {
        return await AuthApi.checkLogin(
            loginEmail.value.trim(),
            loginPassword.value
        );
    } finally {
        loginButton.disabled = false;
    }
}

/**
 * Log in with email and password
 * @param {SubmitEvent} event
 */
async function handleLoginSubmit(event) {
    event.preventDefault();

    const errors = getLoginMessage();
    showLoginError(errors);

    if (errors.length > 0) return;

    try {
        const user = await checkLoginData();

        if (user === null) {
            return showLoginError([{
                field: "password",
                message: "E-Mail oder Passwort ist falsch."
            }]);
        }

        setSession({
            type: "user",
            name: user.name,
            email: user.email
        });

        window.location.href = "./summary.html";

    } catch {
        showLoginError([{
            field: "email",
            message: "Die Datenbank ist nicht erreichbar. Bitte später noch einmal versuchen."
        }]);
    }
}

/**
 * Guest log in
 */
function guestLogin() {
    setSession({ type: "guest", name: "Guest", email: "" });
    window.location.href = "./summary.html";
}

/**
 * Connects the form and Guest Log in button
 */
function initLogin() {
    loginForm.addEventListener("submit", handleLoginSubmit);

    loginForm.addEventListener("input", () => {
        showLoginError([]);
    });

    document.getElementById("guestLoginButton")
        .addEventListener("click", guestLogin);
}

initLogin();
