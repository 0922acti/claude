const STORAGE_KEY = "preferred-lang";
const CASES_KEY = "case-data";

const checklist = [
  "どのような手続きが必要か確認",
  "執行期限の有無を確認",
  "必要書類の洗い出し",
  "必要書類を依頼済みか",
  "ヒアリング項目の定義",
  "ヒアリング実施",
  "手続き期間の確認",
  "期間の説明",
  "見積作成",
  "見積送付",
  "必要書類の受領",
  "書類作成",
  "申請予約の要否確認",
  "予約実施",
  "申請実施",
  "請求書送付",
  "副本PDF化",
  "副本送付",
  "補正有無の確認",
  "補正解消",
  "許可取得確認",
  "入金確認"
];

const state = {
  lang: detectInitialLang(),
  cases: loadCases(),
};

function detectInitialLang() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && translations[stored]) return stored;
  return (navigator.language || "ja").toLowerCase().startsWith("ja") ? "ja" : "en";
}

function loadCases() {
  try {
    return JSON.parse(localStorage.getItem(CASES_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveCases() {
  localStorage.setItem(CASES_KEY, JSON.stringify(state.cases));
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  applyTranslations(lang);
  renderCases();
  renderTodos();
  document.querySelectorAll(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
}

function addCase(event) {
  event.preventDefault();
  const c = {
    id: crypto.randomUUID(),
    source: source.value,
    company: company.value,
    contact: contact.value,
    referrer: referrer.value,
    work: work.value,
    workType: workType.value,
    deadline: deadline.value,
    status: status.value,
    accepted: accepted.value,
    owner: owner.value,
    task: task.value,
    correction: correction.checked,
    createdAt: new Date().toISOString(),
  };
  state.cases.unshift(c);
  saveCases();
  event.target.reset();
  renderCases();
  renderTodos();
}

function renderCases() {
  const dict = translations[state.lang];
  caseList.innerHTML = "";
  if (!state.cases.length) {
    caseList.textContent = dict.none;
    return;
  }
  state.cases.forEach((c) => {
    const card = document.createElement("article");
    card.className = "case";
    card.innerHTML = `<h3>${c.company} / ${c.work}</h3>
      <p>期限: ${c.deadline || "-"} ・ ステータス: ${c.status}</p>
      <p>担当: ${c.contact || "-"} / 行政書士: ${c.owner || "-"} / 紹介者: ${c.referrer || "-"}</p>
      <p>補正: ${c.correction ? "あり" : "なし"} / 流入元: ${c.source} / タスク: ${c.task || "-"}</p>`;
    caseList.appendChild(card);
  });
}

function renderTodos() {
  todayTodo.innerHTML = "";
  const nearest = [...state.cases].sort((a, b) => (a.deadline || "9999").localeCompare(b.deadline || "9999")).slice(0, 1);
  const target = nearest[0];
  checklist.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = target ? `${item}（対象: ${target.company}）` : item;
    todayTodo.appendChild(li);
  });
}

async function enablePush() {
  if (!("Notification" in window)) return;
  const perm = await Notification.requestPermission();
  if (perm === "granted") {
    new Notification("案件TODO通知", { body: "本日の手続きチェックを確認してください。" });
  }
}

caseForm.addEventListener("submit", addCase);
notifyBtn.addEventListener("click", enablePush);
document.querySelectorAll(".lang-switch button").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));
setLanguage(state.lang);
