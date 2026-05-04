const translations = {
  ja: {
    title: "行政書士 受託案件・顧客管理",
    heading: "行政書士 受託案件・顧客管理",
    intakeHeading: "案件入力",
    sourceLabel: "流入元",
    sourceVoice: "音声入力",
    sourceLine: "LINE",
    sourceWechat: "WeChat",
    sourceEmail: "メール",
    companyLabel: "商号",
    contactLabel: "担当者",
    referrerLabel: "紹介者",
    workLabel: "業務内容",
    workTypeLabel: "業務区分",
    deadlineLabel: "期限",
    statusLabel: "ステータス",
    acceptedLabel: "受任日",
    ownerLabel: "担当行政書士",
    taskLabel: "期限管理タスク",
    correctionLabel: "補正あり",
    saveBtn: "案件を追加",
    todoHeading: "手続きチェック / 毎日のTODO",
    notifyBtn: "プッシュ通知を有効化",
    listHeading: "案件一覧",
    locale: "ja-JP",
    none: "案件はまだありません。",
  },
  en: {
    title: "Administrative Scrivener Case CRM",
    heading: "Administrative Scrivener Case CRM",
    intakeHeading: "Case intake",
    sourceLabel: "Channel",
    sourceVoice: "Voice",
    sourceLine: "LINE",
    sourceWechat: "WeChat",
    sourceEmail: "Email",
    companyLabel: "Company",
    contactLabel: "Contact person",
    referrerLabel: "Referrer",
    workLabel: "Service",
    workTypeLabel: "Service type",
    deadlineLabel: "Deadline",
    statusLabel: "Status",
    acceptedLabel: "Acceptance date",
    ownerLabel: "Assigned scrivener",
    taskLabel: "Deadline task",
    correctionLabel: "Needs correction",
    saveBtn: "Add case",
    todoHeading: "Procedure checks / Daily TODO",
    notifyBtn: "Enable push notifications",
    listHeading: "Case list",
    locale: "en-US",
    none: "No cases yet.",
  },
};

function applyTranslations(lang) {
  const dict = translations[lang];
  if (!dict) return;
  document.documentElement.lang = lang;
  document.title = dict.title;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
}
