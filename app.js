const STORAGE_KEY = "preferred-lang";

function detectInitialLang() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && translations[stored]) return stored;
  const browser = (navigator.language || "en").toLowerCase();
  return browser.startsWith("ja") ? "ja" : "en";
}

let currentLang = detectInitialLang();

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  applyTranslations(lang);
  renderToday();
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function renderToday() {
  const dict = translations[currentLang];
  const formatter = new Intl.DateTimeFormat(dict.locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });
  document.getElementById("today").textContent = formatter.format(new Date());
}

document.querySelectorAll(".lang-switch button").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

document.getElementById("greet-btn").addEventListener("click", () => {
  const name = document.getElementById("name-input").value.trim();
  const dict = translations[currentLang];
  const output = document.getElementById("greet-output");
  output.textContent = name ? dict.greetingTemplate(name) : "";
});

setLanguage(currentLang);
