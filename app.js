"use strict";
const el = id => document.getElementById(id);
const escape = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const key = "sat-math-studio.v1";
let state = {answers:{}, saved:{}, last:1};
try {
  const previous = JSON.parse(localStorage.getItem(key));
  if (previous?.answers && previous?.saved) state = previous;
} catch {}
function persist() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch {
    const note = document.querySelector(".session p");
    if (note) note.textContent = "Browser storage is unavailable. Progress lasts for this visit.";
  }
}
persist();

const glyphs = ["ƒx", "x²", "%", "△"];
const all = "All domains";
const domainOptions = [all, ...domains].map(name => `<option>${escape(name)}</option>`).join("");
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
let active = state.last;
let currentList = [];

function renderHome() {
  const answered = questions.filter(q => state.answers[q.id]);
  const correct = answered.filter(q => state.answers[q.id].correct).length;
  el("summary").innerHTML = `<strong>${answered.length}/100</strong> attempted<br>${correct} correct`;
  el("domain-cards").innerHTML = domains.map((name, i) => {
    const total = questions.filter(q => q.domain === name).length;
    const done = answered.filter(q => q.domain === name).length;
    return `<button class="domain-card" type="button" data-domain="${i}"><span class="glyph" aria-hidden="true">${glyphs[i]}</span><h3>${escape(name)}</h3><p>${done} of ${total} attempted</p><progress class="progressbar" aria-label="${escape(name)} progress" max="${total}" value="${done}"></progress></button>`;
  }).join("");
}

function openPractice(domain, mode, id) {
  const params = new URLSearchParams();
  if (domain !== all) params.set("domain", String(domains.indexOf(domain) + 1));
  if (mode !== "all") params.set("status", mode);
  if (id) params.set("question", String(id));
  location.href = "practice.html" + (params.size ? "?" + params : "");
}
if (page === "home") {
  renderHome();
  el("start").addEventListener("click", () => openPractice(all, "all", state.last));
  el("review").addEventListener("click", () => openPractice(all, "missed"));
  el("domain-cards").addEventListener("click", event => {
    const card = event.target.closest("[data-domain]");
    if (card) openPractice(domains[Number(card.dataset.domain)], "all");
  });
}
function filtered() {
  return questions.filter(q => {
    if (el("domain").value !== all && el("domain").value !== q.domain) return false;
    const answer = state.answers[q.id];
    const mode = el("mode").value;
    return mode === "all" || (mode === "missed" && answer && !answer.correct)
      || (mode === "unanswered" && !answer) || (mode === "saved" && state.saved[q.id]);
  });
}


function readNumber(input) {
  const cleaned = input.trim().replace(/−/g, "-");
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?\d+)?$/.test(cleaned)) return NaN;
  const [numerator, denominator = "1"] = cleaned.split("/");
  return Number(numerator) / Number(denominator);
}
function numeralMatch(input, answer) {
  return Math.abs(readNumber(input) - readNumber(answer)) < 1e-10;
}
function tableMarkup(table) {
  if (!table) return "";
  const [head, ...rows] = table;
  return `<figure class="stimulus"><table><thead><tr>${head.map(v => `<th scope="col">${escape(v)}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(v => `<td>${escape(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></figure>`;
}
function diagramMarkup(q) {
  if (!q.figure) return "";
  return `<figure class="stimulus"><canvas id="item-figure" width="320" height="210" role="img" aria-label="${escape(q.figure.alt)}"></canvas></figure>`;
}
function renderPractice(keepList = false) {
  if (!keepList) currentList = filtered();
  const q = currentList.find(item => item.id === active) || currentList[0];
  el("set-summary").textContent = `${currentList.length} ${currentList.length === 1 ? "question" : "questions"} in this set`;
  el("grid").innerHTML = currentList.map(item => {
    const stored = state.answers[item.id];
    const result = stored ? (stored.correct ? "good" : "bad") : "";
    const status = stored ? (stored.correct ? ", correct" : ", missed") : ", unanswered";
    return `<button type="button" aria-label="Question ${item.id}${status}${state.saved[item.id] ? ", bookmarked" : ""}" ${item === q ? 'aria-current="true"' : ""} class="jump ${result} ${item === q ? "current" : ""} ${state.saved[item.id] ? "saved" : ""}" data-jump="${item.id}">${item.id}</button>`;
  }).join("");
  if (!q) {
    el("question").innerHTML = '<h2>No questions match</h2><p>Choose another domain or question status.</p>';
    return;
  }
  active = q.id;
  if (state.last !== active) {
    state.last = active;
    persist();
  }
  const index = currentList.indexOf(q);
  const stored = state.answers[q.id];
  const saved = Boolean(state.saved[q.id]);
  const isChoice = q.options.length > 0;
  const selection = isChoice
    ? `<fieldset class="choices"><legend class="visually-hidden">Answer choices</legend>${q.options.map((option, i) =>
        `<label class="choice"><input type="radio" name="choice" value="${i}" ${stored?.value === String(i) ? "checked" : ""} required><b>${"ABCD"[i]}.</b> ${escape(option)}</label>`).join("")}</fieldset>`
    : `<label class="numeric">Your answer<input name="number" class="response" type="text" autocomplete="off" spellcheck="false" maxlength="24" required value="${escape(stored?.value ?? "")}"><small>Enter a number as a fraction or decimal.</small></label>`;
  el("question").innerHTML = `<div class="question-meta"><span class="q-label" id="item-focus" tabindex="-1">Question ${q.id} <span aria-hidden="true">·</span> ${isChoice ? "Multiple choice" : "Student-produced response"}</span><button type="button" class="bookmark" aria-pressed="${saved}" id="bookmark">${saved ? "★ Bookmarked" : "☆ Bookmark"}</button></div>
  <p class="skill">${escape(q.domain)} / ${escape(q.skill)}</p>
  ${tableMarkup(q.table)}${diagramMarkup(q)}<p class="prompt">${escape(q.prompt)}</p>
  <form id="answer-form">${selection}<button type="submit" class="btn primary">Check answer</button></form>
  <div id="feedback" tabindex="-1" role="status" class="${stored ? `feedback ${stored.correct ? "good" : "bad"}` : ""}" ${stored ? "" : "hidden"}>${stored ? `<strong>${stored.correct ? "Correct" : "Incorrect"} · Answer: ${escape(q.answer)}</strong><p>${escape(q.explanation)}</p>` : ""}</div>
  <div class="actions"><button id="previous" class="btn secondary" type="button" ${index === 0 ? "disabled" : ""}>Previous</button><button id="next" class="btn secondary" type="button" ${index >= currentList.length - 1 ? "disabled" : ""}>Next question</button></div>`;
  if (q.figure) drawFigure(q.figure);
  el("bookmark").onclick = () => {
    if (saved) delete state.saved[q.id];
    else state.saved[q.id] = true;
    persist();
    renderPractice(true);
    el("bookmark").focus();
  };
  const form = el("answer-form");
  if (!isChoice) form.elements.number.addEventListener("input", () => form.elements.number.setCustomValidity(""));
  form.onsubmit = event => {
    event.preventDefault();
    const value = new FormData(form).get(isChoice ? "choice" : "number").trim();
    if (!isChoice && !Number.isFinite(readNumber(value))) {
      form.elements.number.setCustomValidity("Enter a valid fraction or decimal.");
      form.elements.number.reportValidity();
      return;
    }
    const correct = isChoice ? q.options[Number(value)] === q.answer : numeralMatch(value, q.answer);
    state.answers[q.id] = {value, correct};
    persist();
    renderPractice(true);
    el("feedback").focus();
  };
  el("previous").onclick = () => go(currentList[index - 1].id);
  el("next").onclick = () => go(currentList[index + 1].id);
}
function go(id) {
  active = id;
  renderPractice();
  (el("item-focus") || el("practice-title")).focus({preventScroll: window.innerWidth >= 651});
}
if (page === "practice") {
  el("domain").innerHTML = domainOptions;
  el("domain").value = domains[Number(params.get("domain")) - 1] || all;
  const mode = params.get("status");
  if (["missed", "saved", "unanswered"].includes(mode)) el("mode").value = mode;
  active = Number(params.get("question")) || state.last;
  for (const id of ["domain", "mode"]) el(id).addEventListener("change", () => {
    active = null;
    renderPractice();
  });
  el("grid").addEventListener("click", event => {
    const button = event.target.closest("[data-jump]");
    if (button) go(Number(button.dataset.jump));
  });
  renderPractice();
}


function drawFigure(figure) {
  const c = el("item-figure").getContext("2d");
  c.lineWidth = 2;
  c.strokeStyle = "#38291f";
  c.fillStyle = "#38291f";
  c.font = "15px Georgia";
  if (figure.kind === "triangle") {
    c.beginPath(); c.moveTo(53,169); c.lineTo(53,35); c.lineTo(274,169); c.closePath(); c.stroke();
    c.strokeRect(53,153,16,16);
    c.fillText("13 ft",145,89); c.fillText("5 ft",148,192);
  } else {
    const X = x => 43 + 40*x;
    const Y = y => 173 - 35*y;
    c.font = "13px system-ui";
    for (let i=0;i<=6;i++) {
      c.strokeStyle="#ead9ce";
      c.beginPath(); c.moveTo(X(i),20); c.lineTo(X(i),Y(0)); c.stroke();
      c.fillText(String(i),X(i)-4,192);
    }
    for (let i=0;i<=4;i++) {
      c.strokeStyle="#ead9ce";
      c.beginPath(); c.moveTo(X(0),Y(i)); c.lineTo(X(6),Y(i)); c.stroke();
      if (i) c.fillText(String(i),25,Y(i)+4);
    }
    c.strokeStyle="#38291f";
    c.beginPath(); c.moveTo(X(0),20); c.lineTo(X(0),Y(0)); c.lineTo(X(6)+10,Y(0)); c.stroke();
    c.fillText("x",300,178); c.fillText("y",34,16);
    c.strokeStyle="#a93411";
    c.beginPath(); c.moveTo(X(0),Y(1)); c.lineTo(X(6),Y(4)); c.stroke();
    c.strokeStyle="#443528";
    c.beginPath(); c.moveTo(X(0),Y(4)); c.lineTo(X(6),Y(1)); c.stroke();
  }
}
function renderFormulas() {
  const term = el("formula-search").value.trim().toLowerCase();
  const domain = el("formula-domain").value;
  const provided = el("provided").checked;
  el("formula-cards").innerHTML = domains.map(name => {
    const matches = formulas.filter(f => f.domain === name && (domain === all || domain === name)
      && (!provided || f.provided) && [f.title, f.equation, f.notes, name].some(str => str.toLowerCase().includes(term)));
    return matches.length ? `<section class="formula-group"><h2>${escape(name)}</h2><div class="formula-grid">${matches.map(f =>
      `<article class="formula-card"><h3>${escape(f.title)}</h3><p class="equation">${escape(f.equation)}</p><p>${escape(f.notes)}</p>${f.provided ? "<small>On the test-day sheet</small>" : ""}</article>`).join("")}</div></section>` : "";
  }).join("") || '<p role="status">No formulas match. Try another search or filter.</p>';
}
if (page === "formulas") {
  el("formula-domain").innerHTML = domainOptions;
  el("provided").checked = params.get("sheet") === "1";
  for (const id of ["formula-search", "formula-domain", "provided"]) el(id).addEventListener("input", renderFormulas);
  renderFormulas();
}

if (location.protocol === "https:" && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

if (page === "home") drawHero();
function drawHero() {
  const art = el("hero-art").getContext("2d");
  art.strokeStyle = "#b65131";
  art.lineWidth = 1;
  art.globalAlpha = .35;
  for (let x=34;x<510;x+=24) { art.beginPath(); art.moveTo(x,24); art.lineTo(x,360); art.stroke(); }
  for (let y=24;y<360;y+=24) { art.beginPath(); art.moveTo(34,y); art.lineTo(510,y); art.stroke(); }
  art.globalAlpha = .9;
  art.strokeStyle = "#a94629";
  art.lineWidth = 2;
  art.beginPath(); art.moveTo(43,247); art.lineTo(489,247); art.moveTo(273,338); art.lineTo(273,32); art.stroke();
  art.font = "italic 20px Georgia";
  art.fillStyle = "#743421";
  art.fillText("x",472,269);
  art.fillText("y",285,42);
  art.strokeStyle = "#71301e";
  art.lineWidth = 4;
  art.beginPath();
  for (let x=108;x<=431;x++) {
    const y=275-.008*(x-273)**2;
    if (x===108) art.moveTo(x,y); else art.lineTo(x,y);
  }
  art.stroke();
  for (const x of [152,273,394]) {
    art.fillStyle="#fff0e5";
    art.beginPath(); art.arc(x,275-.008*(x-273)**2,6,0,2*Math.PI); art.fill();
  }
  art.save();
  art.translate(329,76);
  art.rotate(.075);
  art.fillStyle="#fff3e9";
  art.beginPath(); art.roundRect(0,0,139,52,10); art.fill();
  art.fillStyle="#80351e"; art.font="italic 20px Georgia";
  art.fillText("y = ax² + c",16,33);
  art.restore();
}
