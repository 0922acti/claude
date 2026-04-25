const translations = {
  en: {
    title: "Japanese Support Demo",
    heading: "Japanese Support Demo",
    greetingHeading: "Greeting",
    greeting: "Hello! Welcome to the Japanese support demo.",
    formHeading: "Try it",
    nameLabel: "Your name:",
    namePlaceholder: "Enter your name",
    greetBtn: "Greet me",
    dateHeading: "Today's date",
    greetingTemplate: (name) => `Nice to meet you, ${name}!`,
    locale: "en-US",
  },
  ja: {
    title: "日本語サポートデモ",
    heading: "日本語サポートデモ",
    greetingHeading: "ごあいさつ",
    greeting: "こんにちは！日本語サポートのデモへようこそ。",
    formHeading: "試してみる",
    nameLabel: "お名前：",
    namePlaceholder: "お名前を入力してください",
    greetBtn: "あいさつする",
    dateHeading: "今日の日付",
    greetingTemplate: (name) => `${name}さん、はじめまして！`,
    locale: "ja-JP",
  },
};

function applyTranslations(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang;
  document.title = dict.title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });
}
