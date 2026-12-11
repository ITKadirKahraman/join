/* The two dropdowns of the Add Task page: the search in "Assigned to" and the Category list. They live in their own file so that addTask.js stays under 400 lines. */

/**
 * The text typed into the contact field, in lower case.
 * @returns {string}
 */
function getContactFilter() {
    return document.getElementById("assignToggle").value.trim().toLowerCase();
}

/**
 * A name matches if one of its words starts with the typed text ("an" finds Anton Mayer and Anja Schulz, but not Clara Neumann).
 * @param {string} name
 * @returns {boolean}
 */
function matchesFilter(name) {
    return name.toLowerCase().split(" ").some((word) => word.startsWith(getContactFilter()));
}

/** Empties the contact field again and shows all the contacts. */
function resetContactSearch() {
    const input = document.getElementById("assignToggle");
    if (input.value === "") {
        return;
    }
    input.value = "";
    renderContactOptions();
}

/** Typing in the contact field opens the menu and keeps only the contacts that match. */
function handleContactSearch() {
    openContactMenu();
    renderContactOptions();
}

/** Opens the category list. The contact menu closes. */
function openCategoryMenu() {
    closeContactMenu();
    document.getElementById("categoryOptions").hidden = false;
    document.getElementById("categoryToggle").setAttribute("aria-expanded", "true");
}

/** Closes the category list. If it was open and you picked nothing, the field says it is required. */
function closeCategoryMenu() {
    const list = document.getElementById("categoryOptions");
    const wasOpen = !list.hidden;
    list.hidden = true;
    document.getElementById("categoryToggle").setAttribute("aria-expanded", "false");
    if (wasOpen && document.getElementById("taskCategory").value === "") {
        checkRequired("taskCategory");
    }
}

/** Opens the category list if it is closed, and closes it if it is open. */
function toggleCategoryMenu() {
    if (document.getElementById("categoryOptions").hidden) {
        openCategoryMenu();
    } else {
        closeCategoryMenu();
    }
}

/** Shows the chosen category on the button (or the hint) and marks the chosen row. */
function showCategory() {
    const value = document.getElementById("taskCategory").value;
    document.getElementById("categoryToggle").textContent = value || "Select task category";
    document.querySelectorAll("[data-action='pick-category']").forEach((option) => {
        option.setAttribute("aria-pressed", String(option.dataset.value === value));
    });
}

/**
 * Takes one category. The hidden select keeps the value, so saving works as before.
 * @param {string} value
 */
function pickCategory(value) {
    const select = document.getElementById("taskCategory");
    select.value = value;
    select.dispatchEvent(new Event("input", { bubbles: true }));
    showCategory();
    closeCategoryMenu();
    document.getElementById("categoryToggle").focus();
}

/**
 * Escape closes an open list first. Only then it may close the window.
 * @returns {boolean} true if a list was open
 */
function closeOpenMenus() {
    const wasOpen = !document.getElementById("contactOptions").hidden || !document.getElementById("categoryOptions").hidden;
    closeContactMenu();
    closeCategoryMenu();
    return wasOpen;
}

/** Hooks up the dropdowns. A select that is changed by a script (or a test) still updates the button. */
function initDropdowns() {
    document.getElementById("assignToggle").addEventListener("input", handleContactSearch);
    document.getElementById("taskCategory").addEventListener("change", showCategory);
}
