"use strict";
const parts = [
  {
    "id": "1",
    "points": 15,
    "prompt": "一、某公務機關為資通安全責任等級 A 級，其核心資通訊系統依資通安全管理法規定須導入 ISO/IEC 27001 驗證，請回答下列問題：（2 題，共 15 分）",
    "items": [
      "(一)請列舉 3 項 ISO/IEC 27001 風險類別及其對應的風險事件？（9 分）",
      "(二)請說明該機關導入 ISO/IEC 27001 的內部和外部效益？（6 分）"
    ]
  },
  {
    "id": "2",
    "points": 15,
    "prompt": "二、某日上班期間，資訊人員發現公司內部的檔案伺服器(File Server)上有大量重要機敏檔案的副檔名被竄改為.hacked，且桌面彈出視窗要求支付比特幣才能解密。同時，有數名員工反應電腦速度異常緩慢且無法開啟共享資料夾。請回答下列問題：（2 題，共 15 分）",
    "items": [
      "(一)請列出資安應變小組主管應立刻執行的 2 個關鍵處置步驟。（10 分）",
      "(二)資安應變小組應採何種處置方式，恢復檔案伺服器(File Server)正常運作？（5 分）"
    ]
  },
  {
    "id": "3",
    "points": 20,
    "prompt": "三、某民營事業單位近年因業務轉型，大量引入委外開發專案，將核心交易系統委由外部廠商維護。然而，內部資安稽核發現，委外廠商工程師常透過遠端 VPN 登入系統，且直接將正式環境的個人資料(PII)下載至廠商個人筆電進行測試，引發嚴重的管理漏洞。請回答下列問題：（2 題，每題 10 分，共 20 分）",
    "items": [
      "(一)請從 ISO/IEC 27001 的供應商關係(Supplier relationships)管理角度，提出 2 項加強委外廠商資安監督的管理作為。",
      "(二)針對測試資料直接使用正式個資的亂象，從管理面與技術面應如何修正？"
    ]
  },
  {
    "id": "4",
    "points": 10,
    "prompt": "四、請比較虛擬機器(Virtual Machines, VMs)與容器(Containers)架構之差異。（10 分）",
    "items": [
      ""
    ]
  },
  {
    "id": "5",
    "points": 20,
    "prompt": "五、依據 Open Worldwide Application Security Project (OWASP) Top10：2025 版，請回答下列問題：（2 題，共 20 分）",
    "items": [
      "(一)何謂 A03 軟體供應鏈的失效(Software Supply Chain Failures)（5 分）？請說明應採何種控制措施以降低風險（5 分）？",
      "(二)何謂 A08 軟體或資料完整性的失效(Software or Data Integrity Failures)（5 分）？請說明應採何種控制措施以降低風險（5 分）？"
    ]
  },
  {
    "id": "6",
    "points": 20,
    "prompt": "六、請解釋下列資通安全專有名詞：（4 題，每題 5 分，共 20 分）",
    "items": [
      "(一) SBOM(Software Bill of Material)",
      "(二) DHCP Starvation",
      "(三) MAC Spoofing Attack",
      "(四) DNS Poisoning"
    ]
  }
];
const pageTitle = "115 年國營職員｜資通安全專業科目 B";
const storageKey = "su-exam-moea115-b-draft-v1";
const Chinese = "一二三四五六";
const get = id => document.getElementById(id);
const creates = (tag, value) => Object.assign(document.createElement(tag), { textContent: value });
const state = { current: 0, answers: {} };

function warn() {
  get("save-status").textContent = "此瀏覽器目前無法保存進度，離開前請先複製作答。";
}
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Number.isInteger(saved?.current) && saved.current >= 0 && saved.current < parts.length) state.current = saved.current;
  for (const group of parts) {
    group.items.forEach((_, index) => {
      const key = group.id + "-" + index;
      if (typeof saved?.answers?.[key] === "string") state.answers[key] = saved.answers[key];
    });
  }
} catch { warn(); }
const question = Number(new URLSearchParams(location.search).get("q"));
if (Number.isInteger(question) && parts[question - 1]) state.current = question - 1;

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    get("save-status").textContent = "進度已存於此瀏覽器。";
  } catch { warn(); }
}

function hasAnswer(group, index) {
  return Boolean(state.answers[group.id + "-" + index]?.trim());
}

function progress() {
  const total = parts.reduce((sum, group) => sum + group.items.length, 0);
  const answered = parts.reduce((sum, group) => sum + group.items.filter((_, index) => hasAnswer(group, index)).length, 0);
  get("progress").textContent = "已填 " + answered + "／" + total + " 個作答欄";
  [...get("questions").children].forEach((button, index) => {
    const group = parts[index];
    const filled = group.items.filter((_, itemIndex) => hasAnswer(group, itemIndex)).length;
    button.textContent = "第 " + Chinese[index] + " 題" + (filled ? "（" + filled + "/" + group.items.length + "）" : "");
    if (index === state.current) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
}

function openPart(index) {
  if (index < 0 || index >= parts.length) return;
  state.current = index;
  save();
  render(true);
}
function render(focusTitle = false) {
  const group = parts[state.current];
  const title = get("part-title");
  title.textContent = "第 " + Chinese[state.current] + " 題｜" + group.points + " 分";
  get("prompt").textContent = group.prompt;
  const concepts = get("concepts");
  concepts.replaceChildren();
  for (const [id, topic] of Object.entries(window.studyTopics)) {
    if (!topic.b.includes(Number(group.id))) continue;
    const link = creates("a", "名詞釐清｜" + topic.title);
    link.href = "./review.html?from=b&q=" + group.id + "#" + id;
    concepts.append(link);
  }
  const answers = get("answers");
  answers.replaceChildren();
  group.items.forEach((sub, index) => {
    const key = group.id + "-" + index;
    const field = document.createElement("div");
    const label = creates("label", sub || "作答");
    label.htmlFor = "answer-" + key;
    const input = document.createElement("textarea");
    input.id = label.htmlFor;
    input.rows = 4;
    input.value = state.answers[key] || "";
    input.addEventListener("input", () => {
      state.answers[key] = input.value;
      save();
      progress();
    });
    field.append(label, input);
    answers.append(field);
  });
  get("previous").disabled = state.current === 0;
  get("next").disabled = state.current === parts.length - 1;
  progress();
  if (focusTitle) title.focus();
}

function exportText(selected) {
  const lines = [];
  for (const group of selected) {
    group.items.forEach((sub,index) => {
      const answer = state.answers[group.id + "-" + index]?.trim();
      if (answer) lines.push("第 " + Chinese[Number(group.id)-1] + " 題" + (sub ? "（" + Chinese[index] + "）" : "") + "\n" + answer);
    });
  }
  return lines.length ? [pageTitle, ...lines].join("\n\n") : "";
}

async function copy(selected) {
  const output = get("copy-output");
  const message = get("copy-status");
  output.hidden = true;
  output.value = "";
  const value = exportText(selected);
  if (!value) {
    message.textContent = "請先填寫至少一個作答欄。";
    return;
  }
  try {
    await navigator.clipboard.writeText(value);
    message.textContent = "已複製作答。";
  } catch {
    output.hidden = false;
    output.value = value;
    message.textContent = "請手動複製以下作答。";
    output.focus();
    output.select();
  }
}

parts.forEach((_, index) => {
  const button = creates("button", "");
  button.type = "button";
  button.addEventListener("click", () => openPart(index));
  get("questions").append(button);
});
get("previous").addEventListener("click", () => openPart(state.current - 1));
get("next").addEventListener("click", () => openPart(state.current + 1));
get("copy-current").addEventListener("click", () => copy([parts[state.current]]));
get("copy-all").addEventListener("click", () => copy(parts));
render();