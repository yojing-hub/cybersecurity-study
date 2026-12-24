"use strict";

const filter = document.getElementById("term-filter");
const search = document.getElementById("term-search");
const indexLinks = [...document.querySelectorAll("#review-topics li a[href^='#']")];
filter.hidden = false;
search.addEventListener("input", () => {
  const query = search.value.normalize("NFKC").trim().toLowerCase();
  let count = 0;
  for (const link of indexLinks) {
    const section = document.getElementById(link.hash.slice(1));
    const content = (link.textContent + " " + (section?.textContent ?? "")).normalize("NFKC").toLowerCase();
    const match = query.split(/\s+/).every(word => content.includes(word));
    link.closest("li").hidden = !match;
    if (match) count++;
  }
  for (const list of filter.parentElement.querySelectorAll("ul")) {
    const hidden = [...list.children].every(item => item.hidden);
    list.hidden = hidden;
    list.previousElementSibling.hidden = hidden;
  }
  document.getElementById("term-results").textContent = query
    ? count ? "找到 " + count + " 個相關章節。" : "沒有符合的章節，試試其他名詞。"
    : "";
});

const params = new URLSearchParams(location.search);
const source = params.get("from");
const question = Number(params.get("q"));
const lesson = document.getElementById(location.hash.slice(1));
const topic = window.studyTopics[lesson?.id];
if ((source === "a" || source === "b") && topic?.[source].includes(question)) {
  const back = document.createElement("a");
  const path = source === "a" ? "./cards.html?mode=past&q=" : "./moea115-b.html?q=";
  back.href = path + question + (source === "a" && params.get("resume") === "1" ? "&resume=1" : "");
  back.textContent = "返回 " + source.toUpperCase() + " 卷第 " + question + " 題";
  const practice = document.createElement("a");
  practice.href = "#practice-" + lesson.id;
  practice.textContent = "做同考點的原創模擬題";
  const bar = document.createElement("p");
  bar.className = "topic-links";
  bar.append(back, practice);
  lesson.querySelector("h2").after(bar);
  lesson.querySelector(".simulation").append(back.cloneNode(true));
}
