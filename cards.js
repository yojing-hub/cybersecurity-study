"use strict";

const { cards, decks } = window.studyCards;
const modes = [
  { id: "quiz", label: "題目卡", description: "資通安全概論。每次一題，選完就看正解與解析。" },
  { id: "past", label: "考古題", description: "115 年國營職員・資通安全專業科目 A。按原卷題號逐題作答。" },
  { id: "terms", label: "資安名詞卡", description: "先想想名詞的意思，再翻面看白話解釋。" },
  { id: "english", label: "英文單字卡", description: "先回想中文意思，再翻面看詞義和雙語例句。" }
];
const letters = "ABCD";
const PAST_PDF = "./papers/115%E5%B9%B4%E5%BA%A6%E6%96%B0%E9%80%B2%E8%81%B7%E5%93%A1%E7%94%84%E8%A9%A6%E8%A9%A6%E9%A1%8C%E7%A7%91%E7%9B%AEA_%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8_%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8%E6%A6%82%E8%AB%96%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8%E6%B3%95%E4%BB%A4%E8%88%87%E8%A6%8F%E7%AF%84.pdf";
const isQuestionMode = mode => mode === "quiz" || mode === "past";
const isCorrect = (card, answer) => typeof answer === "string" && /^[A-D]$/.test(answer) && card.answer.includes(answer);
const optionLabel = (card, letter) => letter + "．" + card.options[letters.indexOf(letter)];
const correctLabel = card => (card.mode === "past" ? "公布答案 " : "正解 ") +
  [...card.answer].map(letter => optionLabel(card, letter)).join("／");
const storageKey = "su-exam-study-cards-v1";
const app = document.getElementById("app");
const empty = () => ({ mode: "quiz", deck: "day2", sessions: {}, review: {}, pastItems: {} });
let state = readState();
let screen = "menu";
const route = new URLSearchParams(window.location.search);
const initialMode = route.get("mode");
if (modes.some(mode => mode.id === initialMode)) state.mode = initialMode;
const question = Number(route.get("q"));
const pastItem = initialMode === "past" && Number.isInteger(question) ? decks.past[question - 1] : undefined;
if (pastItem) {
  const session = state.sessions.past;
  const resume = route.get("resume") === "1" && session?.ids[session.index] === pastItem;
  screen = resume ? "study" : "item";
}

function readState() {
  const base = empty();
  let data;
  try {
    data = JSON.parse(localStorage.getItem(storageKey));
    localStorage.setItem(storageKey, JSON.stringify(data || base));
  } catch {
    document.getElementById("storage-warning").hidden = false;
    return base;
  }
  if (!data || typeof data !== "object") return base;
  if (modes.some(mode => mode.id === data.mode)) base.mode = data.mode;
  if (data.deck === "day1" || data.deck === "day2") base.deck = data.deck;
  for (const id of Object.keys(cards)) {
    if (data.review?.[id] === true) base.review[id] = true;
  }
  for (const id of decks.past) {
    const answer = data.pastItems?.[id];
    if (typeof answer === "string" && /^[A-D]$/.test(answer)) base.pastItems[id] = answer;
  }
  for (const { id } of modes) {
    const session = data.sessions?.[id];
    if (!session || !Array.isArray(session.ids) || !session.ids.length ||
        !session.ids.every(cardId => cards[cardId]?.mode === id) ||
        new Set(session.ids).size !== session.ids.length ||
        !Number.isInteger(session.index) || session.index < 0 || session.index > session.ids.length ||
        !session.results || typeof session.results !== "object") continue;
    const results = {};
    for (const cardId of session.ids) {
      const result = session.results[cardId];
      const valid = isQuestionMode(id) ? typeof result === "string" && /^[A-D]$/.test(result) : typeof result === "boolean";
      if (valid) results[cardId] = result;
    }
    if (!session.ids.slice(0, session.index).every(cardId => Object.hasOwn(results, cardId))) continue;
    base.sessions[id] = { ids: session.ids, index: session.index, results, revealed: session.revealed === true };
  }
  return base;
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    document.getElementById("storage-warning").hidden = false;
  }
}

function el(tag, label, className) {
  const node = document.createElement(tag);
  if (label !== undefined) node.textContent = label;
  if (className) node.className = className;
  return node;
}

function button(label, run, className) {
  const node = el("button", label, className);
  node.type = "button";
  node.addEventListener("click", run);
  return node;
}

function focus(node) {
  node.tabIndex = -1;
  node.focus();
}

function render(nextFocus = false) {
  const mode = modes.find(item => item.id === state.mode);
  const session = state.sessions[state.mode];
  const panel = el("section", undefined, "panel");
  app.replaceChildren();
  if (screen === "item") {
    app.append(panel);
    renderCard({ ids: [pastItem], index: 0, results: state.pastItems }, panel, nextFocus);
    return;
  }
  if (screen === "menu" || !session) {
    renderMenu(mode, panel, nextFocus);
    return;
  }

  const info = el("div", undefined, "progress-head");
  const label = el("span", mode.label, "progress-name");
  const position = Math.min(session.index + 1, session.ids.length);
  const done = session.index === session.ids.length;
  info.append(label, el("span", done ? "完成" : position + " / " + session.ids.length, "progress-count"),
    button("選卡組", () => { screen = "menu"; render(true); }));
  if (mode.id === "past" && Object.keys(session.results).length) info.append(makeCopyButton());
  const progress = el("progress");
  progress.max = session.ids.length;
  progress.value = Object.keys(session.results).length;
  progress.setAttribute("aria-label", "本輪作答進度");
  app.append(info, progress, panel);
  if (done) renderSummary(session, panel, nextFocus);
  else renderCard(session, panel, nextFocus);
}

function shuffleCards(ids) {
  const shuffled = [...ids];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function start(ids, limit = ids.length) {
  if (!ids.length) return;
  const current = state.sessions[state.mode];
  if (current && current.index < current.ids.length &&
      !window.confirm("開始新一輪會取代這一卡組尚未刷完的進度。要開始嗎？")) return;
  const order = state.mode === "english" ? shuffleCards(ids).slice(0, limit) : [...ids];
  state.sessions[state.mode] = { ids: order, index: 0, results: {}, revealed: false };
  screen = "study";
  save();
  render(true);
}

function renderMenu(mode, panel, nextFocus) {
  const modePicker = el("nav", undefined, "mode-picker");
  modePicker.setAttribute("aria-label", "卡片類型");
  for (const item of modes) {
    const option = button(item.label, () => {
      state.mode = item.id;
      save();
      render(true);
    });
    option.setAttribute("aria-pressed", String(state.mode === item.id));
    modePicker.append(option);
  }

  panel.classList.add("setup");
  const heading = el("h2", mode.label);
  panel.append(heading, el("p", mode.description, "muted"));
  if (mode.id === "quiz") {
    const row = el("div", undefined, "select-row");
    const label = el("label", "練習範圍");
    label.htmlFor = "quiz-deck";
    const select = el("select");
    select.id = label.htmlFor;
    for (const [id, name] of [["day2", "第 2 天"], ["day1", "第 1 天"]]) {
      const option = el("option", name);
      option.value = id;
      select.append(option);
    }
    select.value = state.deck;
    select.addEventListener("change", () => {
      state.deck = select.value;
      startButton.textContent = "開始刷卡（" + decks[state.deck].length + " 張）";
      save();
    });
    row.append(label, select);
    panel.append(row);
  }
  if (mode.id === "past") {
    const sources = el("p", undefined, "muted");
    for (const [i, [label, href]] of [["原卷 PDF",PAST_PDF],["公布解答 PDF","./papers/115%E5%B9%B4%E5%BA%A6%E6%96%B0%E9%80%B2%E8%81%B7%E5%93%A1%E7%94%84%E8%A9%A6%E8%A9%A6%E9%A1%8C%E8%A7%A3%E7%AD%94A_%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8_%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8%E6%A6%82%E8%AB%96%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8%E6%B3%95%E4%BB%A4%E8%88%87%E8%A6%8F%E7%AF%84.pdf"]].entries()) {
      if (i) sources.append(document.createTextNode(" · "));
      const link = el("a", label);
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener";
      sources.append(link);
    }
    panel.append(sources);
  }
  if (mode.id === "past") {
    const picker = el("details");
    const grid = el("div", undefined, "past-grid");
    for (const [index] of decks.past.entries()) {
      const link = el("a", String(index + 1));
      link.href = "./cards.html?mode=past&q=" + (index + 1);
      link.setAttribute("aria-label", "第 " + (index + 1) + " 題");
      grid.append(link);
    }
    picker.append(el("summary", "依題號練習"), grid);
    panel.append(picker);
  }
  let englishGroup, roundSize;
  const englishGroups = mode.id === "english" ? {
    all: decks.english,
    core: decks.english.filter(id => cards[id].group === "core"),
    exam: decks.english.filter(id => cards[id].group === "exam")
  } : null;
  if (englishGroups) {
    const row = el("div", undefined, "select-row");
    const label = el("label", "單字範圍");
    englishGroup = el("select");
    englishGroup.id = label.htmlFor = "english-group";
    for (const [id, name] of [["all", "全部混合"], ["core", "基礎常用字"], ["exam", "國營考題字彙"]]) {
      const option = el("option", name + "（" + englishGroups[id].length + " 張）");
      option.value = id;
      englishGroup.append(option);
    }
    const sizeLabel = el("label", "每輪張數");
    roundSize = el("select");
    roundSize.id = sizeLabel.htmlFor = "english-round-size";
    for (const size of [10, 20, 50]) {
      const option = el("option", size + " 張");
      option.value = String(size);
      roundSize.append(option);
    }
    const exercises = el("a", "練短句與題型");
    exercises.href = "./review-english.html#short-reading";
    row.append(label, englishGroup, sizeLabel, roundSize, exercises);
    panel.append(row);
  }
  const selected = () => {
    if (mode.id === "quiz") return decks[state.deck];
    if (englishGroup) return englishGroups[englishGroup.value];
    return decks[mode.id];
  };
  const labelForStart = () => englishGroup
    ? "開始隨機刷卡（" + roundSize.value + " 張）"
    : "開始刷卡（" + selected().length + " 張）";
  const startButton = button(labelForStart(), () => {
    const ids = selected();
    start(ids, roundSize ? Number(roundSize.value) : ids.length);
  }, "primary");
  roundSize?.addEventListener("change", () => {
    startButton.textContent = labelForStart();
  });
  const reviewIds = Object.keys(cards).filter(id => cards[id].mode === mode.id && state.review[id]);
  const marked = () => englishGroup
    ? reviewIds.filter(id => selected().includes(id))
    : reviewIds;
  const reviewButton = button("再複習（" + marked().length + " 張）", () => start(marked()));
  function updateReviewButton() {
    const count = marked().length;
    reviewButton.textContent = "再複習（" + count + " 張）";
    reviewButton.disabled = !count;
  }
  englishGroup?.addEventListener("change", updateReviewButton);
  updateReviewButton();
  const actions = el("div", undefined, "actions");
  const saved = state.sessions[mode.id];
  if (saved) {
    const done = saved.index === saved.ids.length;
    actions.append(button(done ? "查看上一輪結果" : "繼續上次刷卡", () => { screen = "study"; render(true); }));
  }
  actions.append(startButton, reviewButton);
  panel.append(actions);
  app.append(modePicker, panel);
  if (nextFocus) focus(heading);
}

function record(session, card, result) {
  if (session.ids[session.index] !== card.id || Object.hasOwn(session.results, card.id)) return;
  session.results[card.id] = result;
  if (screen === "item") state.pastItems[card.id] = result;
  const right = isQuestionMode(card.mode) ? isCorrect(card, result) : result;
  if (right) delete state.review[card.id];
  else state.review[card.id] = true;
  save();
  if (isQuestionMode(card.mode)) render("feedback");
  else advance(session, card);
}

function advance(session, card) {
  if (session.ids[session.index] !== card.id || !Object.hasOwn(session.results, card.id)) return;
  session.index += 1;
  session.revealed = false;
  save();
  render(true);
}

function renderCard(session, panel, nextFocus) {
  const card = cards[session.ids[session.index]];
  panel.classList.add("card");
  const heading = el("h2", card.front);
  const meta = el("p", card.meta, "muted");
  panel.append(meta);
  if (isQuestionMode(card.mode)) {
    panel.append(heading);
    renderQuiz(session, card, panel);
    if (card.mode === "past") {
      const number = Number(card.id.slice(-2));
      const paths = el("div", undefined, "topic-links");
      for (const [id, topic] of Object.entries(window.studyTopics)) {
        if (!topic.a.includes(number)) continue;
        const link = el("a", "名詞釐清｜" + topic.title);
        link.href = "./review.html?from=a&q=" + number + (screen === "study" ? "&resume=1" : "") + "#" + id;
        paths.append(link);
      }
      const original = el("a", "原卷 PDF");
      original.href = PAST_PDF;
      paths.append(original);
      if (screen === "item") {
        const list = el("a", "回科目 A 題號");
        list.href = "./cards.html?mode=past";
        paths.append(list);
      }
      panel.append(paths);
    }
  } else {
    const front = el("div", undefined, "flash");
    front.append(heading);
    panel.append(front);
    if (!session.revealed) {
      panel.append(button("翻面看答案", () => {
        session.revealed = true;
        save();
        render("feedback");
      }, "primary"));
    } else {
      const answer = el("div", undefined, "feedback");
      answer.id = "card-feedback";
      answer.append(el("strong", card.back), el("p", card.example));
      if (card.translation) answer.append(el("p", card.translation, "muted"));
      if (card.attribution) {
        const [enId, author, zhId, translator] = card.attribution;
        const note = el("p", "例句來源 ", "muted");
        const english = el("a", author + "（英文）");
        english.href = "https://tatoeba.org/en/sentences/show/" + enId;
        const chinese = el("a", translator + "（中文）");
        chinese.href = "https://tatoeba.org/en/sentences/show/" + zhId;
        const license = el("a", "CC BY 2.0 FR");
        license.href = "https://creativecommons.org/licenses/by/2.0/fr/";
        note.append(english, document.createTextNode(" · "), chinese, document.createTextNode("｜"), license);
        answer.append(note);
      }
      const daily = card.meta.match(/^(\d+)\/(\d+) 每日題/);
      if (card.mode === "english" && (daily || card.meta.startsWith("115 年國營職員"))) {
        const source = el("a", daily ? "開啟對應每日題" : "開啟 115 年共同科目原卷");
        source.href = daily
          ? "./daily/2026-" + daily[1].padStart(2, "0") + "-" + daily[2].padStart(2, "0") + ".html"
          : "./papers/115%E5%B9%B4%E5%BA%A6%E6%96%B0%E9%80%B2%E8%81%B7%E5%93%A1%E7%94%84%E8%A9%A6%E8%A9%A6%E9%A1%8C%E7%A7%91%E7%9B%AE_%E5%85%B1%E5%90%8C%E7%A7%91%E7%9B%AE.pdf";
        source.target = "_blank";
        source.rel = "noopener";
        answer.append(source);
      }
      const actions = el("div", undefined, "actions");
      actions.append(button("再複習", () => record(session, card, false)),
        button("記住了", () => record(session, card, true), "primary"));
      panel.append(answer, actions);
    }
  }
  if (nextFocus) focus(nextFocus === "feedback" ? panel.querySelector("#card-feedback") : heading);
}

function renderQuiz(session, card, panel) {
  const selected = session.results[card.id];
  const choices = el("div", undefined, "choices");
  choices.setAttribute("role", "group");
  choices.setAttribute("aria-label", "答題選項");
  card.options.forEach((text, index) => {
    const letter = letters[index];
    const option = button(undefined, () => record(session, card, letter), "choice");
    option.append(el("span", letter, "letter"), el("span", text));
    if (selected) {
      option.setAttribute("aria-disabled", "true");
      if (isCorrect(card, letter)) option.classList.add("right");
      else if (letter === selected) option.classList.add("wrong");
    }
    choices.append(option);
  });
  panel.append(choices);
  if (!selected) return;

  const correct = isCorrect(card, selected);
  const feedback = el("div", undefined, correct ? "feedback" : "feedback needs-review");
  feedback.id = "card-feedback";
  feedback.append(el("strong", correct ? "答對了" : "答錯了，已加入再複習"),
    el("p", "你的答案 " + optionLabel(card, selected)),
    el("p", correctLabel(card)));
  if (card.explanation) feedback.append(el("p", card.term + "｜" + card.explanation));
  panel.append(feedback);
  if (screen !== "item") {
    panel.append(button(session.index + 1 === session.ids.length ? "查看本輪結果" : "下一張", () => advance(session, card), "primary"));
  } else {
    panel.append(button("重做這題", () => {
      delete state.pastItems[card.id];
      save();
      render(true);
    }, "primary"));
  }
}

function makeCopyButton() {
  return button("複製作答", async () => {
    const entries = Object.entries(state.sessions.past.results)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([id, answer]) => id.slice(-2) + answer);
    const value = "115年國營職員｜資通安全專業科目A｜" + entries.join(" ");
    const previous = document.getElementById("copy-feedback");
    if (previous) previous.remove();
    const message = el("div", undefined, "copy-feedback");
    message.id = "copy-feedback";
    message.setAttribute("role", "status");
    try {
      await navigator.clipboard.writeText(value);
      message.textContent = "已複製作答";
    } catch {
      const output = el("textarea");
      output.readOnly = true;
      output.value = value;
      output.setAttribute("aria-label", "可手動複製的作答");
      message.append(output);
    }
    app.prepend(message);
    const output = message.querySelector("textarea");
    if (output) { output.focus(); output.select(); }
  });
}

function renderSummary(session, panel, nextFocus) {
  panel.classList.add("setup");
  const isQuiz = isQuestionMode(state.mode);
  const isRight = id => isQuiz ? isCorrect(cards[id], session.results[id]) : session.results[id] === true;
  const missed = session.ids.filter(id => !isRight(id));
  const heading = el("h2", "本輪完成");
  panel.append(heading, el("p", (isQuiz ? "答對 " : "記住 ") + (session.ids.length - missed.length) + "／" + session.ids.length + " 張"));
  const actions = el("div", undefined, "actions");
  if (missed.length) actions.append(button("重刷本輪 " + missed.length + " 張", () => start(missed), "primary"));
  actions.append(button("選其他卡組", () => { screen = "menu"; render(true); }));
  panel.append(actions);
  const list = el("div", undefined, "summary-list");
  list.append(el("h3", "逐張回顧"));
  for (const id of session.ids) {
    const card = cards[id];
    const right = isRight(id);
    const detail = el("details");
    detail.append(el("summary", (isQuiz ? (right ? "答對" : "答錯") : (right ? "記住了" : "再複習")) + "｜" + (isQuiz ? card.meta + "｜" : "") + card.front));
    const body = el("div", undefined, "review-body");
    if (isQuiz) {
      const picked = session.results[id];
      const options = el("ol");
      options.type = "A";
      for (const option of card.options) options.append(el("li", option));
      body.append(options, el("p", "你的答案 " + optionLabel(card, picked)),
        el("p", correctLabel(card)));
      if (card.explanation) body.append(el("p", card.term + "｜" + card.explanation));
    } else {
      body.append(el("strong", card.back), el("p", card.example));
      if (card.translation) body.append(el("p", card.translation, "muted"));
    }
    detail.append(body);
    list.append(detail);
  }
  panel.append(list);
  if (nextFocus) focus(heading);
}

render();