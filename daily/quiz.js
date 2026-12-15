'use strict';
const { date, previousDate, storageKey, schema, groups, sourceNote } = JSON.parse(document.getElementById('questionData').textContent);
const letters = 'ABCD';
const get = id => document.getElementById(id);
const manual = get('manual');
const exportText = get('exportText');
let selectedCourse = 0;
let lastQuestion = -1;
let answers = {};
const saveUnavailable = '此瀏覽器目前無法保存本機進度。關閉前請複製作答。';

function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function validAnswer(value) {
  return typeof value === 'string' && /^[A-D]$/.test(value);
}

function keyFor(course, number) {
  if (schema === 'legacy') return course + '-' + number;
  if (schema === 'named') return groups[course].id + '-' + (number + 1);
  return course + ':' + (number + 1);
}

try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '{}');
  for (let course = 0; course < groups.length; course++) {
    groups[course].rows.forEach((row, index) => {
      const key = keyFor(course, index);
      if (validAnswer(stored?.[key])) answers[key] = stored[key];
    });
  }
} catch {
  get('saveMessage').textContent = saveUnavailable;
}

function updateProgress() {
  const rows = groups[selectedCourse].rows;
  let count = 0;
  rows.forEach((row, index) => {
    const hasAnswer = validAnswer(answers[keyFor(selectedCourse, index)]);
    if (hasAnswer) count++;
    const link = get('jump').children[index];
    link.dataset.answered = String(hasAnswer);
    link.setAttribute('aria-label', '第' + (index + 1) + '題，' + (hasAnswer ? '已作答' : '未答'));
  });
  get('progress').textContent = '本科已答 ' + count + '／20 題　全卷已答 ' + Object.keys(answers).length + '／100 題';
}

function changeAnswer(key, value) {
  if (validAnswer(value)) answers[key] = value;
  else delete answers[key];
  persistAnswers();
  manual.hidden = true;
  get('status').textContent = '';
  updateProgress();
}

function persistAnswers() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(answers));
  } catch {
    get('saveMessage').textContent = saveUnavailable;
  }
}

const tabs = groups.map((group, index) => {
  const tab = element('button', group.name);
  tab.type = 'button';
  tab.addEventListener('click', () => render(index));
  get('courses').append(tab);
  return tab;
});

function questionCard(row, course, index) {
  const key = keyFor(course, index);
  const number = index + 1;
  const card = element('article');
  card.className = 'panel';
  card.id = 'q-' + number;
  card.tabIndex = -1;
  card.addEventListener('focusin', () => { lastQuestion = index; });
  const field = element('fieldset');
  const legend = element('legend');
  const id = element('span', '第 ' + number + ' 題');
  id.className = 'num';
  const stem = element('span', row.stem);
  if (course === 4) stem.lang = 'en';
  legend.append(id, stem);
  field.append(legend);
  if (row.passage) {
    const passage = element('p', row.passage);
    passage.id = 'passage-' + number;
    passage.lang = 'en';
    passage.className = 'passage';
    field.setAttribute('aria-describedby', passage.id);
    field.append(passage);
  }
  const choices = element('div');
  choices.className = 'options';
  row.choices.forEach((choice, option) => {
    const label = element('label');
    const radio = element('input');
    radio.type = 'radio';
    radio.name = key;
    radio.value = letters[option];
    radio.checked = answers[key] === radio.value;
    radio.addEventListener('change', () => changeAnswer(key, radio.value));
    const text = element('span', radio.value + '. ' + choice);
    if (course === 4) text.lang = 'en';
    label.append(radio, text);
    choices.append(label);
  });
  field.append(choices);
  if (row.hint) {
    const hint = element('details');
    hint.append(element('summary', '作答提示'), element('p', row.hint));
    field.append(hint);
  }
  const clear = element('button', '清除此題作答');
  clear.type = 'button';
  clear.className = 'clear';
  clear.setAttribute('aria-label', '清除第 ' + number + ' 題作答');
  clear.addEventListener('click', () => {
    choices.querySelectorAll('input').forEach(radio => { radio.checked = false; });
    changeAnswer(key);
  });
  field.append(clear);
  card.append(field);
  return card;
}

function render(index) {
  selectedCourse = index;
  lastQuestion = -1;
  const group = groups[index];
  get('courseTitle').textContent = group.name;
  tabs.forEach((tab, number) => tab.setAttribute('aria-pressed', String(number === index)));
  get('questions').replaceChildren(...group.rows.map((row, number) => questionCard(row, index, number)));
  get('jump').replaceChildren(...group.rows.map((row, number) => {
    const link = element('a', String(number + 1));
    link.href = '#q-' + (number + 1);
    return link;
  }));
  const hints = get('englishHints');
  if (hints) hints.hidden = index !== 4;
  const sources = get('sources');
  if (sources) renderSources(group, sources);
  get('status').textContent = '';
  manual.hidden = true;
  updateProgress();
}

function renderSources(group, sources) {
  const note = get('sourceNote');
  note.textContent = group.note ?? sourceNote;
  note.hidden = !note.textContent;
  sources.replaceChildren(...group.sources.map(([numbers, title, url]) => {
    const entry = element('li', numbers + '｜');
    const link = element('a', title);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    entry.append(link);
    return entry;
  }));
  sources.parentElement.open = false;
}

function formatAnswers(courses) {
  if (schema === 'legacy') {
    const dayLabel = date.endsWith('-05') ? '第 1 天｜' : '';
    const lines = courses.map(index => {
      const group = groups[index];
      const pairs = group.rows.map((_, number) =>
        String(number + 1).padStart(2, '0') + (answers[keyFor(index, number)] ?? '–'));
      return group.name + ' ' + pairs.join(' ');
    });
    return ['國營職員每日練習｜' + dayLabel + date.replaceAll('-', '/') + '｜– 表示未答', ...lines].join('\n');
  }
  const heading = '國營職員資通安全每日練習' + (schema === 'named' ? '' : '｜' + date);
  return heading + '\n\n' + courses.map(index => {
    const group = groups[index];
    const lines = group.rows.map((row, number) => {
      const key = keyFor(index, number);
      return String(number + 1).padStart(2, '0') + ' ' + (answers[key] ?? '未答');
    });
    const heading = schema === 'named' ? date + '｜' + group.name : '【' + group.name + '｜' + date + '】';
    return heading + '\n' + lines.join('\n');
  }).join('\n\n');
}

function selectExport() {
  exportText.focus();
  exportText.select();
  exportText.setSelectionRange(0, exportText.value.length);
}

async function copyAnswers(courses) {
  const formatted = formatAnswers(courses);
  try {
    await navigator.clipboard.writeText(formatted);
    get('status').textContent = '已複製。請回到聊天室貼上。';
    manual.hidden = true;
  } catch {
    exportText.value = formatted;
    get('status').textContent = '剪貼簿無法寫入。請選取下方文字，手動複製。';
    manual.hidden = false;
    selectExport();
  }
}

get('selectExport').addEventListener('click', selectExport);
get('copyCourse').addEventListener('click', () => copyAnswers([selectedCourse]));
get('copyAll').addEventListener('click', () => copyAnswers(groups.map((group, index) => index)));

const nextUnanswered = get('nextUnanswered');
if (nextUnanswered) {
  nextUnanswered.addEventListener('click', () => {
    const unanswered = groups.flatMap((group, course) => group.rows.flatMap((_, number) =>
      answers[keyFor(course, number)] ? [] : [{course, number}]));
    const next = unanswered.find(({course, number}) =>
      course > selectedCourse || (course === selectedCourse && number > lastQuestion)) ?? unanswered[0];
    if (!next) {
      get('status').textContent = '本日 100 題單選已全部作答。';
      return;
    }
    if (next.course !== selectedCourse) render(next.course);
    lastQuestion = next.number;
    get('q-' + (next.number + 1)).focus();
  });
}

const importAnswers = get('import-answers');
if (importAnswers) {
  importAnswers.addEventListener('click', () => {
    const status = get('import-status');
    const incoming = {};
    let course = -1;
    for (const rawLine of get('import-text').value.trim().split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line === '國營職員資通安全每日練習' || line === '國營職員資通安全每日練習｜' + date) continue;
      const normalized = line.replace(/^【(.+)｜(\d{4}-\d{2}-\d{2})】$/, '$2｜$1');
      const heading = normalized.match(/^(\d{4}-\d{2}-\d{2})｜(.+)$/);
      if (heading) {
        course = groups.findIndex(group => group.name === heading[2]);
        if (heading[1] !== date || course < 0) {
          status.textContent = '日期或科目不符。請貼上這天題本複製的作答。';
          return;
        }
        continue;
      }
      const item = line.match(/^(\d{2}) (未答|[A-D])$/);
      const number = Number(item?.[1]);
      if (course < 0 || !item || number < 1 || number > groups[course].rows.length) {
        status.textContent = '格式不符。請貼上從題本複製的完整作答文字。';
        return;
      }
      if (item[2] !== '未答') incoming[keyFor(course, number - 1)] = item[2];
    }
    let added = 0;
    let conflicts = 0;
    for (const [key, value] of Object.entries(incoming)) {
      if (!answers[key]) {
        answers[key] = value;
        added++;
      } else if (answers[key] !== value) {
        conflicts++;
      }
    }
    if (added) {
      persistAnswers();
      render(selectedCourse);
    }
    const count = Object.keys(incoming).length;
    status.textContent = count
      ? `新增 ${added} 題作答，${count - added - conflicts} 題已有相同答案。${conflicts ? ` 有 ${conflicts} 題答案不同，已保留網站上的作答。` : ''}`
      : '這份紀錄沒有已作答的題目。';
  });
}

const saveProgress = get('save-progress');
if (saveProgress) {
  const fileInput = get('progress-file');
  const status = get('transferStatus');
  saveProgress.addEventListener('click', () => {
    const snapshot = {version: 1, practiceDate: date, answers};
    const url = URL.createObjectURL(new Blob([JSON.stringify(snapshot, null, 2)], {type: 'application/json'}));
    const link = element('a');
    link.href = url;
    link.download = date + '-作答紀錄.json';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  get('load-progress').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    let incoming;
    try {
      if (file.size > 10000) throw new Error();
      const snapshot = JSON.parse(await file.text());
      const validDate = snapshot.practiceDate === date || (previousDate && snapshot.practiceDate === previousDate);
      if (snapshot.version !== 1 || !validDate ||
          !snapshot.answers || typeof snapshot.answers !== 'object' || Array.isArray(snapshot.answers)) throw new Error();
      incoming = Object.entries(snapshot.answers);
      if (incoming.some(([key, value]) => !/^[0-4]-(?:[0-9]|1[0-9])$/.test(key) || !validAnswer(value))) throw new Error();
    } catch {
      status.hidden = false;
      status.textContent = '無法匯入。請選擇這份題本匯出的作答紀錄。';
      return;
    }
    const conflicts = incoming.filter(([key, value]) => answers[key] && answers[key] !== value).length;
    if (conflicts && !confirm('這份紀錄有 ' + conflicts + ' 題與目前作答不同。要改用匯入的答案嗎？')) return;
    Object.assign(answers, Object.fromEntries(incoming));
    persistAnswers();
    render(selectedCourse);
    status.hidden = false;
    status.textContent = '已匯入 ' + incoming.length + ' 題。';
  });
}

const copyEssays = get('copy-essays');
if (copyEssays) {
  const essayAnswers = Array.from(document.querySelectorAll('#essays textarea[data-essay-title]'));
  const status = get('essay-status');
  for (const answer of essayAnswers) {
    const key = storageKey + ':' + answer.id;
    try {
      answer.value = localStorage.getItem(key) ?? '';
    } catch {
      status.textContent = saveUnavailable;
    }
    answer.addEventListener('input', () => {
      try {
        if (answer.value) localStorage.setItem(key, answer.value);
        else localStorage.removeItem(key);
      } catch {
        status.textContent = '瀏覽器無法儲存。離開前請先複製申論作答。';
      }
    });
  }
  copyEssays.addEventListener('click', async () => {
    const heading = '國營職員資通安全每日練習｜' + date + '｜申論題';
    const value = [heading, ...essayAnswers.map((answer, index) =>
      '申論 ' + (index + 1) + '｜' + answer.dataset.essayTitle + '\n' + (answer.value.trim() || '未答')
    )].join('\n\n');
    const output = get('essay-export');
    const label = get('essay-export-label');
    output.hidden = label.hidden = true;
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = '已複製申論作答。';
    } catch {
      output.value = value;
      output.hidden = label.hidden = false;
      status.textContent = '請手動複製已選取的作答文字。';
      output.focus();
      output.select();
    }
  });
}

render(0);
