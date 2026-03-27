const listContainer = document.getElementById("list");
const themeSelect = document.getElementById("themeSelect");
const listStyleSelect = document.getElementById("listStyleSelect");

// DATA
const items = ["Red", "Blue", "Green", "Orange", "Purple"];

// LOAD FROM STORAGE OR DEFAULT
let preferences = JSON.parse(localStorage.getItem("preferences")) || {
  theme: "light",
  listStyle: "expanded"
};

// CREATE LIST
function renderList() {
  listContainer.innerHTML = "";

  items.forEach(item => {
    const div = document.createElement("div");
    div.textContent = item;
    listContainer.appendChild(div);
  });

  listContainer.className = preferences.listStyle;
}

// APPLY THEME
function applyTheme() {
  document.body.className = preferences.theme;
}

// SAVE TO LOCAL STORAGE
function savePreferences() {
  localStorage.setItem("preferences", JSON.stringify(preferences));
}

// EVENT LISTENERS (NO INLINE — REQUIRED)
themeSelect.addEventListener("change", () => {
  preferences.theme = themeSelect.value;
  applyTheme();
  savePreferences();
});

listStyleSelect.addEventListener("change", () => {
  preferences.listStyle = listStyleSelect.value;
  renderList();
  savePreferences();
});

// INITIAL LOAD (THIS IS WHERE MOST PEOPLE FAIL)
function init() {
  // Set UI controls to saved values
  themeSelect.value = preferences.theme;
  listStyleSelect.value = preferences.listStyle;

  applyTheme();
  renderList();
}

init();