"use strict";

const { cards, decks } = window.studyCards;
const modes = [
  { id: "quiz", label: "題目卡", description: "資通安全概論。每次一題，選完就看正解與解析。" },
  { id: "terms", label: "資安名詞卡", description: "先想想名詞的意思，再翻面看白話解釋。" },
  { id: "english", label: "英文單字卡", description: "先回想中文意思，再翻面看詞義和雙語例句。" }
];
const letters = "ABCD";
const storageKey = "su-exam-study-cards-v1";
const app = document.getElementById("app");
const empty = () => ({ mode: "quiz", deck: "day2", sessions: {}, review: {} });
let state = readState();
let screen = "menu";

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
      const valid = id === "quiz" ? typeof result === "string" && /^[A-D]$/.test(result) : typeof result === "boolean";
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
  const progress = el("progress");
  progress.max = session.ids.length;
  progress.value = Object.keys(session.results).length;
  progress.setAttribute("aria-label", "本輪作答進度");
  app.append(info, progress, panel);
  if (done) renderSummary(session, panel, nextFocus);
  else renderCard(session, panel, nextFocus);
}

function start(ids) {
  if (!ids.length) return;
  const current = state.sessions[state.mode];
  if (current && current.index < current.ids.length &&
      !window.confirm("開始新一輪會取代這一卡組尚未刷完的進度。要開始嗎？")) return;
  state.sessions[state.mode] = { ids: [...ids], index: 0, results: {}, revealed: false };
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
  const selected = () => decks[mode.id === "quiz" ? state.deck : mode.id];
  const startButton = button("開始刷卡（" + selected().length + " 張）", () => start(selected()), "primary");
  const reviewIds = Object.keys(cards).filter(id => cards[id].mode === mode.id && state.review[id]);
  const reviewButton = button("再複習（" + reviewIds.length + " 張）", () => start(reviewIds));
  reviewButton.disabled = !reviewIds.length;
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
  const right = card.mode === "quiz" ? result === card.answer : result;
  if (right) delete state.review[card.id];
  else state.review[card.id] = true;
  save();
  if (card.mode === "quiz") render("feedback");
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
  if (card.mode === "quiz") {
    panel.append(heading);
    renderQuiz(session, card, panel);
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
      if (letter === card.answer) option.classList.add("right");
      else if (letter === selected) option.classList.add("wrong");
    }
    choices.append(option);
  });
  panel.append(choices);
  if (!selected) return;

  const correct = selected === card.answer;
  const feedback = el("div", undefined, correct ? "feedback" : "feedback needs-review");
  feedback.id = "card-feedback";
  feedback.append(el("strong", correct ? "答對了" : "答錯了，已加入再複習"),
    el("p", "你的答案 " + selected + "．" + card.options[letters.indexOf(selected)]),
    el("p", "正解 " + card.answer + "．" + card.options[letters.indexOf(card.answer)]),
    el("p", card.term + "｜" + card.explanation));
  panel.append(feedback, button(session.index + 1 === session.ids.length ? "查看本輪結果" : "下一張", () => advance(session, card), "primary"));
}

function renderSummary(session, panel, nextFocus) {
  panel.classList.add("setup");
  const isQuiz = state.mode === "quiz";
  const isRight = id => isQuiz ? session.results[id] === cards[id].answer : session.results[id] === true;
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
      body.append(options, el("p", "你的答案 " + picked + "．" + card.options[letters.indexOf(picked)]),
        el("p", "正解 " + card.answer + "．" + card.options[letters.indexOf(card.answer)]),
        el("p", card.term + "｜" + card.explanation));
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