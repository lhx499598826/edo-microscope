const STORAGE_KEY = "more-average-law.53edo.grid.v1";
const DEFAULT_EDO = 53;
const BEATS_PER_MEASURE = 4;

const edoConfigs = {
  12: {
    name: "12EDO",
    description: "12EDO：传统对照组，一个八度 12 个 step，用来和 19/31/53EDO 比较。",
    traditional: [0, 2, 4, 5, 7, 9, 11],
    pure: [0, 2, 4, 5, 7, 9, 11],
    entries: [
      { note: "C", traditional: 0, pure: 0, ratio: "1/1", meaning: "根音" },
      { note: "D", traditional: 2, pure: 2, ratio: "9/8", meaning: "12平均律大二度" },
      { note: "E", traditional: 4, pure: 4, ratio: "5/4", meaning: "12平均律大三度，对比 31/53 时会略宽" },
      { note: "F", traditional: 5, pure: 5, ratio: "4/3", meaning: "12平均律四度" },
      { note: "G", traditional: 7, pure: 7, ratio: "3/2", meaning: "12平均律五度" },
      { note: "A", traditional: 9, pure: 9, ratio: "5/3", meaning: "12平均律大六度" },
      { note: "B", traditional: 11, pure: 11, ratio: "15/8", meaning: "12平均律大七度" },
      { note: "C'", traditional: 12, pure: 12, ratio: "2/1", meaning: "高八度" },
    ],
  },  19: {
    name: "19EDO",
    description: "19EDO：轻量微分音入口，键数不多，能听到比 12EDO 更细的三度和七度。",
    traditional: [0, 3, 6, 8, 11, 14, 17],
    pure: [0, 3, 6, 8, 11, 14, 17],
    entries: [
      { note: "C", traditional: 0, pure: 0, ratio: "1/1", meaning: "根音" },
      { note: "D", traditional: 3, pure: 3, ratio: "9/8", meaning: "大二度近似" },
      { note: "E", traditional: 6, pure: 6, ratio: "5/4", meaning: "大三度近似" },
      { note: "F", traditional: 8, pure: 8, ratio: "4/3", meaning: "四度近似" },
      { note: "G", traditional: 11, pure: 11, ratio: "3/2", meaning: "五度近似" },
      { note: "A", traditional: 14, pure: 14, ratio: "5/3", meaning: "大六度近似" },
      { note: "B", traditional: 17, pure: 17, ratio: "15/8", meaning: "大七度近似" },
      { note: "C'", traditional: 19, pure: 19, ratio: "2/1", meaning: "高八度" },
    ],
  },
  31: {
    name: "31EDO",
    description: "31EDO：很适合 meantone / 三度色彩，常用大三度比 12EDO 更接近纯律。",
    traditional: [0, 5, 10, 13, 18, 23, 28],
    pure: [0, 5, 10, 13, 18, 23, 28],
    entries: [
      { note: "C", traditional: 0, pure: 0, ratio: "1/1", meaning: "根音" },
      { note: "D", traditional: 5, pure: 5, ratio: "9/8", meaning: "大二度近似" },
      { note: "E", traditional: 10, pure: 10, ratio: "5/4", meaning: "纯律感较强的大三度" },
      { note: "F", traditional: 13, pure: 13, ratio: "4/3", meaning: "四度近似" },
      { note: "G", traditional: 18, pure: 18, ratio: "3/2", meaning: "五度近似" },
      { note: "A", traditional: 23, pure: 23, ratio: "5/3", meaning: "大六度近似" },
      { note: "B", traditional: 28, pure: 28, ratio: "15/8", meaning: "大七度近似" },
      { note: "C'", traditional: 31, pure: 31, ratio: "2/1", meaning: "高八度" },
    ],
  },
  53: {
    name: "53EDO",
    description: "53EDO：高精度音律显微镜，能区分 17/18、39/40、48/49 这些微小位置。",
    traditional: [0, 9, 18, 22, 31, 40, 49],
    pure: [0, 9, 17, 22, 31, 39, 48],
    entries: [
      { note: "C", traditional: 0, pure: 0, ratio: "1/1", meaning: "根音" },
      { note: "D", traditional: 9, pure: 9, ratio: "9/8", meaning: "大二度近似" },
      { note: "E", traditional: 18, pure: 17, ratio: "5/4", meaning: "17 更接近纯律大三度，18 更接近 12EDO E" },
      { note: "F", traditional: 22, pure: 22, ratio: "4/3", meaning: "四度近似" },
      { note: "G", traditional: 31, pure: 31, ratio: "3/2", meaning: "五度近似" },
      { note: "A", traditional: 40, pure: 39, ratio: "5/3", meaning: "39 更接近纯律大六度，40 更接近 12EDO A" },
      { note: "B", traditional: 49, pure: 48, ratio: "15/8", meaning: "48 更接近纯律大七度，49 更接近 12EDO B" },
      { note: "C'", traditional: 53, pure: 53, ratio: "2/1", meaning: "高八度" },
    ],
  },
};

const examples = [
  { id: "example-12-major", title: "12EDO Major Control", edo: 12, root: "C4", tempo: 90, measures: [["0", "2", "4", "5"], ["7", "9", "11", "12"], ["12", "11", "9", "7"], ["5", "4", "2", "0"], ["0+4+7", "r", "r", "r"]] },
  { id: "example-19-major", title: "19EDO Major Sketch", edo: 19, root: "C4", tempo: 90, measures: [["0", "3", "6", "8"], ["11", "14", "17", "19"], ["19", "17", "14", "11"], ["8", "6", "3", "0"], ["0+6+11", "r", "r", "r"]] },
  { id: "example-31-major", title: "31EDO Meantone Major", edo: 31, root: "C4", tempo: 90, measures: [["0", "5", "10", "13"], ["18", "23", "28", "31"], ["31", "28", "23", "18"], ["13", "10", "5", "0"], ["0+10+18", "r", "r", "r"]] },
  { id: "example-53-traditional-major", title: "53EDO 12-like Major", edo: 53, root: "C4", tempo: 90, measures: [["0", "9", "18", "22"], ["31", "40", "49", "53"], ["53", "49", "40", "31"], ["22", "18", "9", "0"], ["0+18+31", "r", "r", "r"]] },
  { id: "example-53-pure-major", title: "53EDO Pure-like Major", edo: 53, root: "C4", tempo: 90, measures: [["0", "9", "17", "22"], ["31", "39", "48", "53"], ["53", "48", "39", "31"], ["22", "17", "9", "0"], ["0+17+31", "r", "r", "r"]] },
  { id: "example-third-comparison", title: "53EDO Third Comparison", edo: 53, root: "C4", tempo: 70, measures: [["0+18+31", "r", "r", "r"], ["0+17+31", "r", "r", "r"], ["0+18+31", "0+18+31", "0+17+31", "0+17+31"]] },
];

const els = {
  scoreList: document.querySelector("#scoreList"), measureGrid: document.querySelector("#measureGrid"), infoPanel: document.querySelector("#infoPanel"), errorPanel: document.querySelector("#errorPanel"), keyboard: document.querySelector("#edoKeyboard"), keyboardTitle: document.querySelector("#keyboardTitle"), keyboardHint: document.querySelector("#keyboardHint"), keyboardNote: document.querySelector("#keyboardNote"), keyboardRangeBtn: document.querySelector("#keyboardRangeBtn"), status: document.querySelector("#statusText"), titleInput: document.querySelector("#titleInput"), edoSelect: document.querySelector("#edoSelect"), rootSelect: document.querySelector("#rootSelect"), tempoInput: document.querySelector("#tempoInput"), waveform: document.querySelector("#waveformSelect"), newBtn: document.querySelector("#newScoreBtn"), saveBtn: document.querySelector("#saveScoreBtn"), saveAsBtn: document.querySelector("#saveAsScoreBtn"), deleteBtn: document.querySelector("#deleteScoreBtn"), addMeasureBtn: document.querySelector("#addMeasureBtn"), removeMeasureBtn: document.querySelector("#removeMeasureBtn"), insertCellBtn: document.querySelector("#insertCellBtn"), deleteCellBtn: document.querySelector("#deleteCellBtn"), playBtn: document.querySelector("#playBtn"), playCellBtn: document.querySelector("#playCellBtn"), playAroundCellBtn: document.querySelector("#playAroundCellBtn"), stopBtn: document.querySelector("#stopBtn"), exportAudioBtn: document.querySelector("#exportAudioBtn"), importBtn: document.querySelector("#importScoreBtn"), importDialog: document.querySelector("#importDialog"), importText: document.querySelector("#importText"), importConfirmBtn: document.querySelector("#importConfirmBtn"), importCancelBtn: document.querySelector("#importCancelBtn"),
};

let state = loadState();
let activeScoreId = state.activeScoreId || state.scores[0]?.id || null;
let activeScore = cloneScore(currentScore() || makeBlankScore());
let selectedStep = 0;
let selectedCell = { measure: 0, beat: 0 };
let audioContext = null;
let scheduledTimers = [];
let scheduledOscillators = [];
let dragging = false;
let lastDraggedStep = null;
let keyboardRange = "single";
let exportingAudio = false;

function currentEdo() { return Number(els.edoSelect?.value || activeScore.edo || DEFAULT_EDO); }
function currentConfig() { return edoConfigs[currentEdo()] || edoConfigs[DEFAULT_EDO]; }
function makeBlankScore() { return { id: crypto.randomUUID(), title: "Untitled", edo: DEFAULT_EDO, root: "C4", tempo: 90, measures: [["0", "9", "17", "22"], ["31", "39", "48", "53"], ["0+17+31", "r", "r", "r"]], createdAt: Date.now(), updatedAt: Date.now() }; }
function cloneScore(score) { return { ...score, edo: Number(score.edo || DEFAULT_EDO), measures: score.measures.map((measure) => normalizeMeasure(measure)) }; }
function normalizeMeasure(measure) { const normalized = Array.isArray(measure) ? measure.slice(0, BEATS_PER_MEASURE) : []; while (normalized.length < BEATS_PER_MEASURE) normalized.push(""); return normalized.map((cell) => String(cell || "")); }
function loadState() {
  const fallback = { scores: examples.map((score) => ({ ...score, measures: score.measures.map(normalizeMeasure), createdAt: Date.now(), updatedAt: Date.now() })), activeScoreId: examples[3].id };
  try {
    const raw = localStorage.getItem(STORAGE_KEY); if (!raw) return fallback;
    const saved = JSON.parse(raw); if (!Array.isArray(saved.scores) || saved.scores.length === 0) return fallback; if (!saved.scores.every((score) => Array.isArray(score.measures))) return fallback;
        const savedScores = saved.scores.map((score) => ({ ...score, edo: Number(score.edo || DEFAULT_EDO), measures: score.measures.map(normalizeMeasure) }));
    const missingExamples = examples.filter((example) => !savedScores.some((score) => score.id === example.id)).map((score) => ({ ...score, measures: score.measures.map(normalizeMeasure), createdAt: Date.now(), updatedAt: Date.now() }));
    return { scores: [...missingExamples, ...savedScores], activeScoreId: saved.activeScoreId };
  } catch { return fallback; }
}
function persistState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function currentScore() { return state.scores.find((score) => score.id === activeScoreId) || state.scores[0]; }
function readScoreFromForm() { return { ...activeScore, title: els.titleInput.value.trim() || "Untitled", edo: currentEdo(), root: els.rootSelect.value, tempo: clampTempo(Number(els.tempoInput.value)), measures: Array.from(els.measureGrid.querySelectorAll(".measure-row")).map((row) => Array.from(row.querySelectorAll(".cell-input")).map((input) => input.value.trim())) }; }
function clampTempo(value) { if (!Number.isFinite(value)) return 90; return Math.min(240, Math.max(30, Math.round(value))); }
function setStatus(text) { els.status.textContent = text; }

function renderScoreList() {
  els.scoreList.innerHTML = "";
  state.scores.forEach((score) => {
    const item = document.createElement("button"); item.type = "button"; item.className = `score-item${score.id === activeScoreId ? " active" : ""}`;
    const title = document.createElement("span"); title.className = "score-title"; title.textContent = score.title || "Untitled";
    const date = document.createElement("span"); date.className = "score-date";
    const updated = new Date(score.updatedAt || Date.now()).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    date.textContent = `${score.edo || DEFAULT_EDO}EDO · ${updated}`;
    item.append(title, date); item.addEventListener("click", () => openScore(score.id)); els.scoreList.append(item);
  });
}
function renderScoreForm() { els.titleInput.value = activeScore.title || "Untitled"; els.edoSelect.value = String(activeScore.edo || DEFAULT_EDO); els.rootSelect.value = activeScore.root || "C4"; els.tempoInput.value = String(activeScore.tempo || 90); renderMeasures(); renderKeyboard(); refreshValidation(); }
function renderMeasures() {
  els.measureGrid.innerHTML = "";
  activeScore.measures.forEach((measure, measureIndex) => {
    const row = document.createElement("div"); row.className = "measure-row"; row.dataset.measure = String(measureIndex);
    const label = document.createElement("div"); label.className = "measure-label"; label.textContent = `小节 ${measureIndex + 1}`; row.append(label);
    normalizeMeasure(measure).forEach((value, beatIndex) => { const input = document.createElement("input"); input.className = "cell-input"; input.dataset.measure = String(measureIndex); input.dataset.beat = String(beatIndex); input.type = "text"; input.inputMode = "text"; input.placeholder = String(beatIndex + 1); input.value = value; input.addEventListener("input", () => { selectCell(input); refreshValidation(); }); input.addEventListener("focus", () => selectCell(input)); input.addEventListener("click", () => selectCell(input)); row.append(input); });
    els.measureGrid.append(row);
  });
  clampSelectedCell(activeScore);
  markSelectedCell();
}
function openScore(id) { const score = state.scores.find((item) => item.id === id); if (!score) return; stopPlayback(); activeScoreId = id; state.activeScoreId = id; activeScore = cloneScore(score); selectedStep = 0; selectedCell = { measure: 0, beat: 0 }; persistState(); renderScoreList(); renderScoreForm(); updateInfo(selectedStep); setStatus(`已打开：${activeScore.title}`); }
function newScore() { stopPlayback(); activeScore = makeBlankScore(); selectedCell = { measure: 0, beat: 0 }; state.scores.unshift(activeScore); activeScoreId = activeScore.id; state.activeScoreId = activeScoreId; persistState(); renderScoreList(); renderScoreForm(); updateInfo(selectedStep); setStatus("已新建"); }
function saveScore({ saveAs = false } = {}) { activeScore = { ...readScoreFromForm(), id: saveAs ? crypto.randomUUID() : activeScore.id, updatedAt: Date.now(), createdAt: saveAs ? Date.now() : activeScore.createdAt || Date.now() }; if (saveAs) { state.scores.unshift(activeScore); activeScoreId = activeScore.id; state.activeScoreId = activeScoreId; setStatus(`已另存为：${activeScore.title}`); } else { const index = state.scores.findIndex((score) => score.id === activeScoreId); if (index >= 0) state.scores[index] = activeScore; setStatus(`已保存：${activeScore.title}`); } persistState(); renderScoreList(); }
function deleteScore() { const score = currentScore(); if (!score) return; if (!confirm(`确认删除《${score.title || "Untitled"}》？\n此操作不可撤销。`)) return; state.scores = state.scores.filter((item) => item.id !== score.id); if (state.scores.length === 0) state.scores.push(makeBlankScore()); activeScoreId = state.scores[0].id; state.activeScoreId = activeScoreId; activeScore = cloneScore(state.scores[0]); selectedCell = { measure: 0, beat: 0 }; persistState(); renderScoreList(); renderScoreForm(); setStatus("已删除"); }
function addMeasure() { activeScore = readScoreFromForm(); for (let i = 0; i < 4; i += 1) activeScore.measures.push(["", "", "", ""]); renderMeasures(); refreshValidation(); setStatus("已添加4小节"); }
function removeMeasure() { activeScore = readScoreFromForm(); if (activeScore.measures.length <= 4) return; activeScore.measures.splice(-4, 4); renderMeasures(); refreshValidation(); setStatus("已删除末尾4小节"); }
function flattenMeasures(measures) { return measures.flatMap((measure) => normalizeMeasure(measure)); }
function measuresFromCells(cells) { const source = cells.length ? cells : [""]; const measures = []; for (let index = 0; index < source.length; index += BEATS_PER_MEASURE) measures.push(normalizeMeasure(source.slice(index, index + BEATS_PER_MEASURE))); return measures.length ? measures : [["", "", "", ""]]; }
function trimTrailingEmptyMeasures(measures) { while (measures.length > 1 && measures[measures.length - 1].every((cell) => !cell.trim())) measures.pop(); return measures; }
function selectedCellIndex() { return selectedCell.measure * BEATS_PER_MEASURE + selectedCell.beat; }
function cellFromIndex(index) { return { measure: Math.floor(index / BEATS_PER_MEASURE), beat: index % BEATS_PER_MEASURE }; }
function insertCellAfterSelected() { stopPlayback(); activeScore = readScoreFromForm(); clampSelectedCell(activeScore); const sourceCell = { ...selectedCell }; const cells = flattenMeasures(activeScore.measures); const insertIndex = Math.min(selectedCellIndex() + 1, cells.length); cells.splice(insertIndex, 0, ""); activeScore = { ...activeScore, measures: measuresFromCells(cells) }; selectedCell = cellFromIndex(insertIndex); renderMeasures(); refreshValidation(); focusSelectedCell(); setStatus(`已在小节 ${sourceCell.measure + 1} 第 ${sourceCell.beat + 1} 拍后插入拍格`); }
function deleteSelectedCell() { stopPlayback(); activeScore = readScoreFromForm(); clampSelectedCell(activeScore); const sourceCell = { ...selectedCell }; const cells = flattenMeasures(activeScore.measures); const deleteIndex = Math.min(selectedCellIndex(), cells.length - 1); if (deleteIndex < 0) return; cells.splice(deleteIndex, 1); activeScore = { ...activeScore, measures: trimTrailingEmptyMeasures(measuresFromCells(cells)) }; selectedCell = cellFromIndex(Math.min(deleteIndex, activeScore.measures.length * BEATS_PER_MEASURE - 1)); renderMeasures(); refreshValidation(); focusSelectedCell(); setStatus(`已删除小节 ${sourceCell.measure + 1} 第 ${sourceCell.beat + 1} 拍，后续拍格已前移`); }

function openImportDialog() { activeScore = readScoreFromForm(); els.importText.value = ""; if (typeof els.importDialog.showModal === "function") els.importDialog.showModal(); else els.importDialog.setAttribute("open", ""); window.setTimeout(() => els.importText.focus(), 0); }
function closeImportDialog() { if (typeof els.importDialog.close === "function" && els.importDialog.open) els.importDialog.close(); else els.importDialog.removeAttribute("open"); }
function selectHasValue(select, value) { return Array.from(select.options).some((option) => option.value === value || option.textContent === value); }
function readImportMeta(imported, key, value) { const normalizedKey = key.toLowerCase(); const cleanValue = value.trim(); if (normalizedKey === "title") imported.title = cleanValue; if (normalizedKey === "edo") { const match = cleanValue.match(/\d+/); if (match) imported.edo = Number(match[0]); } if (normalizedKey === "root") imported.root = cleanValue; if (normalizedKey === "tempo") { const tempo = Number(cleanValue.match(/\d+/)?.[0]); if (Number.isFinite(tempo)) imported.tempo = clampTempo(tempo); } if (normalizedKey === "tone" || normalizedKey === "waveform") imported.waveform = cleanValue.toLowerCase(); }
function parseImportedScoreText(text) { const imported = { title: "", edo: null, root: "", tempo: null, waveform: "", measures: [] }; let inCodeFence = false; text.split(/\r?\n/).forEach((rawLine) => { let line = rawLine.trim(); if (!line) return; if (line.startsWith("```")) { inCodeFence = !inCodeFence; return; } const meta = line.match(/^(title|edo|root|tempo|tone|waveform)\s*[:\uFF1A]\s*(.+)$/i); if (meta) { readImportMeta(imported, meta[1], meta[2]); return; } if (!inCodeFence && (line.startsWith("#") || line.startsWith("//"))) return; line = line.replace(/\s+#.*$/, "").trim(); if (!/^[-\d+rR+\s|]+$/.test(line)) return; const cells = line.includes("|") ? line.split("|").map((cell) => cell.trim()) : [line]; for (let index = 0; index < cells.length; index += BEATS_PER_MEASURE) imported.measures.push(normalizeMeasure(cells.slice(index, index + BEATS_PER_MEASURE))); }); if (imported.measures.length === 0) return { error: "\u6ca1\u6709\u627e\u5230\u53ef\u5bfc\u5165\u7684\u8c31\u9762\u884c\u3002\u6bcf\u884c\u8bf7\u7528 | \u5206\u62cd\uff0c\u4f8b\u5982\uff1a0 9 | 17 18 | 22 | 31" }; if (imported.edo && !edoConfigs[imported.edo]) return { error: "\u6682\u4e0d\u652f\u6301 " + imported.edo + "EDO\u3002\u5f53\u524d\u652f\u6301 12\u300119\u300131\u300153\u3002" }; const validation = parseGrid({ measures: imported.measures }); if (validation.errors.length > 0) { const error = validation.errors[0]; return { error: "\u7b2c " + error.measure + " \u5c0f\u8282\uff0c\u7b2c " + error.beat + " \u62cd\uff1a" + error.message }; } return imported; }
function importTextScore() { const imported = parseImportedScoreText(els.importText.value); if (imported.error) { alert(imported.error); return; } const current = readScoreFromForm(); const nextRoot = imported.root && selectHasValue(els.rootSelect, imported.root) ? imported.root : current.root; activeScore = { ...current, title: imported.title || current.title || "Imported score", edo: imported.edo || current.edo, root: nextRoot, tempo: imported.tempo || current.tempo, measures: imported.measures }; selectedStep = 0; selectedCell = { measure: 0, beat: 0 }; if (imported.waveform && selectHasValue(els.waveform, imported.waveform)) els.waveform.value = imported.waveform; closeImportDialog(); renderScoreForm(); updateInfo(selectedStep); setStatus("\u5df2\u5bfc\u5165 " + imported.measures.length + " \u5c0f\u8282\uff0c\u4fdd\u5b58\u540e\u5199\u5165\u8c31\u5e93"); }
function parseCell(value) {
  const text = value.trim(); if (!text) return { type: "rest", steps: [], parts: [{ type: "rest", steps: [], label: "r" }], error: "" };
  const tokens = text.split(/\s+/).filter(Boolean); const parts = [];
  for (const token of tokens) { const parsed = parseCellToken(token); if (parsed.error) return { type: "invalid", steps: [], parts: [], error: parsed.error }; parts.push({ ...parsed, label: token }); }
  const firstSound = parts.find((part) => part.steps.length > 0);
  return { type: firstSound ? (parts.length > 1 ? "sequence" : firstSound.type) : "rest", steps: firstSound?.steps || [], parts, error: "" };
}
function parseCellToken(token) {
  if (token.toLowerCase() === "r") return { type: "rest", steps: [], error: "" };
  const pieces = token.split("+").map((part) => part.trim()); if (pieces.some((part) => part === "")) return { type: "invalid", steps: [], error: "加号两边都要有数字" };
  const steps = []; for (const piece of pieces) { if (!/^[-]?\d+$/.test(piece)) return { type: "invalid", steps: [], error: "只能填数字、r、空格分组，或 2+17+31" }; steps.push(Number(piece)); }
  return { type: steps.length > 1 ? "chord" : "note", steps, error: "" };
}
function parseGrid(score) { const events = []; const errors = []; score.measures.forEach((measure, measureIndex) => { normalizeMeasure(measure).forEach((value, beatIndex) => { const parsed = parseCell(value); if (parsed.error) { errors.push({ measure: measureIndex + 1, beat: beatIndex + 1, message: parsed.error }); return; } const parts = parsed.parts.length ? parsed.parts : [{ type: "rest", steps: [], label: "r" }]; parts.forEach((part, partIndex) => { events.push({ ...part, measure: measureIndex, beat: beatIndex, subIndex: partIndex, subCount: parts.length, offsetBeats: measureIndex * BEATS_PER_MEASURE + beatIndex + partIndex / parts.length, durationBeats: 1 / parts.length, value }); }); }); }); return { events, errors, totalBeats: score.measures.length * BEATS_PER_MEASURE }; }
function refreshValidation() { const score = readScoreFromForm(); const result = parseGrid(score); els.measureGrid.querySelectorAll(".cell-input").forEach((input) => { const parsed = parseCell(input.value); input.classList.toggle("invalid", Boolean(parsed.error)); }); if (result.errors.length === 0) { els.errorPanel.classList.remove("has-error"); els.errorPanel.textContent = "无输入错误"; setStatus(`${score.title || "Untitled"} · ${score.edo}EDO · ${score.root} · ${score.tempo} BPM`); } else { els.errorPanel.classList.add("has-error"); const error = result.errors[0]; els.errorPanel.textContent = `第 ${error.measure} 小节，第 ${error.beat} 拍：${error.message}`; setStatus("有输入错误"); } }
function updateInfoFromCell(input) { const parsed = parseCell(input.value); if (parsed.steps.length > 0) updateInfo(parsed.steps[0]); }
function clampSelectedCell(score) { const measureCount = Math.max(1, score.measures.length); selectedCell.measure = Math.min(Math.max(Number(selectedCell.measure) || 0, 0), measureCount - 1); selectedCell.beat = Math.min(Math.max(Number(selectedCell.beat) || 0, 0), BEATS_PER_MEASURE - 1); }
function selectedCellInput() { return els.measureGrid.querySelector(`.cell-input[data-measure="${selectedCell.measure}"][data-beat="${selectedCell.beat}"]`); }
function selectCell(input) { selectedCell = { measure: Number(input.dataset.measure) || 0, beat: Number(input.dataset.beat) || 0 }; markSelectedCell(); updateInfoFromCell(input); }
function markSelectedCell() { document.querySelectorAll(".cell-input.selected-cell").forEach((input) => input.classList.remove("selected-cell")); const input = selectedCellInput(); if (input) input.classList.add("selected-cell"); }
function focusSelectedCell() { window.setTimeout(() => { const input = selectedCellInput(); if (input) input.focus(); }, 0); }
function noteToFrequency(note) { const match = note.trim().match(/^([A-Ga-g])([#b]?)(-?\d+)$/); if (!match) return null; const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }; const letter = match[1].toUpperCase(); const accidental = match[2] === "#" ? 1 : match[2] === "b" ? -1 : 0; const octave = Number(match[3]); const midi = (octave + 1) * 12 + semitones[letter] + accidental; return 440 * Math.pow(2, (midi - 69) / 12); }
function stepInfo(step) { const edo = currentEdo(); const config = currentConfig(); const rootFrequency = noteToFrequency(els.rootSelect.value || "C4"); const frequency = rootFrequency * Math.pow(2, step / edo); const cents = (step * 1200) / edo; const nearestSemitone = Math.round(cents / 100); const diff12 = cents - nearestSemitone * 100; const normalized = normalizeStep(step); const nearestTraditional = nearestBy(normalized, config.entries, "traditional"); const nearestPure = nearestBy(normalized, config.entries, "pure"); const relation = normalized === nearestTraditional.traditional && normalized !== nearestPure.pure ? "12平均律近似位置" : normalized === nearestPure.pure ? nearestPure.meaning : `接近 ${nearestPure.ratio}`; return { edo, step, frequency, cents, diff12, nearestTraditional, nearestPure, relation }; }
function normalizeStep(step) { const edo = currentEdo(); const value = step % edo; return value < 0 ? value + edo : value; }
function nearestBy(step, entries, key) { return entries.reduce((best, entry) => { const distance = Math.abs(step - entry[key]); const bestDistance = Math.abs(step - best[key]); return distance < bestDistance ? entry : best; }, entries[0]); }
function updateInfo(step) { selectedStep = step; const info = stepInfo(step); const rows = [["EDO", `${info.edo}EDO`], ["Step", `${info.step} / ${info.edo}`], ["Frequency", `${info.frequency.toFixed(2)} Hz`], ["Cents", `${info.cents.toFixed(2)}`], ["Nearest note", info.nearestTraditional.note], ["12EDO-like pos", String(info.nearestTraditional.traditional)], ["Pure-like pos", String(info.nearestPure.pure)], ["Pure ratio", info.nearestPure.ratio], ["12EDO diff", `${info.diff12 >= 0 ? "+" : ""}${info.diff12.toFixed(2)} cents`], ["Meaning", info.relation]]; els.infoPanel.innerHTML = ""; rows.forEach(([name, value]) => { const dt = document.createElement("dt"); const dd = document.createElement("dd"); dt.textContent = name; dd.textContent = value; els.infoPanel.append(dt, dd); }); markSelectedKey(step); }

function renderKeyboard() { const edo = currentEdo(); const config = currentConfig(); els.keyboard.innerHTML = ""; const { start, end } = keyboardBounds(); els.keyboardTitle.textContent = `${edo}EDO 键盘`; els.keyboardHint.textContent = keyboardRange === "single" ? `${start} - ${end}（当前八度）` : `${start} - ${end}（三八度）`; els.keyboardRangeBtn.textContent = keyboardRange === "single" ? "显示上下各一八度" : "只显示当前八度"; els.keyboardNote.textContent = `等宽键是 ${edo}EDO step；深边是根音，蓝色底线是 12平均律近似位置，绿色点（若出现）是纯律近似位置，亮蓝是当前音。语法：某个数加 ${edo} 高一八度，减 ${edo} 低一八度。${config.description}`; for (let step = start; step <= end; step += 1) { const normalized = normalizeStep(step); const key = document.createElement("button"); key.type = "button"; const classes = ["key"]; if (normalized === 0) classes.push("root"); if (config.traditional.includes(normalized)) classes.push("anchor"); if (config.pure.includes(normalized) && !config.traditional.includes(normalized)) classes.push("pure"); if (keyLabel(normalized)) classes.push("landmark"); key.className = classes.join(" "); key.dataset.step = String(step); key.title = keyTitle(step); key.innerHTML = `<span class="key-step">${step}</span><span class="key-label">${keyLabel(step)}</span>`; els.keyboard.append(key); } markSelectedKey(selectedStep); }
function keyboardBounds() { const edo = currentEdo(); return keyboardRange === "triple" ? { start: -edo, end: edo * 2 - 1 } : { start: 0, end: edo - 1 }; }
function keyLabel(step) { const edo = currentEdo(); const config = currentConfig(); const normalized = normalizeStep(step); const octaveShift = (step - normalized) / edo; const entry = config.entries.find((item) => item.traditional === normalized || item.pure === normalized); if (!entry || normalized === edo) return ""; const ratio = entry.pure === normalized ? entry.ratio : ""; const baseLabel = ratio ? `${entry.note} ${ratio}` : entry.note; if (octaveShift === 0) return baseLabel; return `${baseLabel} ${octaveShift > 0 ? "+" : ""}${octaveShift}`; }
function keyTitle(step) { const edo = currentEdo(); const normalized = normalizeStep(step); const octaveShift = (step - normalized) / edo; const baseLabel = keyLabel(normalized); const octaveText = octaveShift === 0 ? "" : `；相对 ${normalized} ${octaveShift > 0 ? "+" : ""}${octaveShift} 个八度`; return baseLabel ? `Step ${step} · ${baseLabel}${octaveText}` : `Step ${step}${octaveText}`; }
function visibleStepFor(step) { const edo = currentEdo(); const { start, end } = keyboardBounds(); if (step >= start && step <= end) return step; const normalized = normalizeStep(step); const candidates = []; for (let octave = -4; octave <= 4; octave += 1) { const candidate = normalized + octave * edo; if (candidate >= start && candidate <= end) candidates.push(candidate); } if (candidates.length === 0) return normalized; return candidates.reduce((best, candidate) => Math.abs(candidate - step) < Math.abs(best - step) ? candidate : best); }
function markSelectedKey(step) { document.querySelectorAll(".key.selected").forEach((key) => key.classList.remove("selected")); const visibleStep = visibleStepFor(step); const key = els.keyboard.querySelector(`[data-step="${visibleStep}"]`); if (key) key.classList.add("selected"); }
function setActiveSteps(steps) { document.querySelectorAll(".key.active").forEach((key) => key.classList.remove("active")); steps.map(visibleStepFor).forEach((step) => { const key = els.keyboard.querySelector(`[data-step="${step}"]`); if (key) key.classList.add("active"); }); }
function setPlayingCell(measureIndex, beatIndex) { document.querySelectorAll(".cell-input.playing").forEach((input) => input.classList.remove("playing")); const cell = els.measureGrid.querySelector(`.cell-input[data-measure="${measureIndex}"][data-beat="${beatIndex}"]`); if (cell) cell.classList.add("playing"); }

async function ensureAudio() { if (!audioContext) audioContext = new AudioContext(); if (audioContext.state === "suspended") await audioContext.resume(); return audioContext; }
function playSteps(steps, startTime, durationSeconds) { scheduleSteps(audioContext, audioContext.destination, steps, startTime, durationSeconds, { edo: currentEdo(), rootFrequency: noteToFrequency(els.rootSelect.value || "C4"), waveform: els.waveform.value, track: true }); }
function scheduleSteps(ctx, destination, steps, startTime, durationSeconds, options) { const duration = Math.max(0.08, durationSeconds); const level = Math.min(0.18, 0.28 / Math.sqrt(steps.length)); steps.forEach((step) => { const frequency = options.rootFrequency * Math.pow(2, step / options.edo); if (options.waveform === "piano") schedulePianoVoice(ctx, destination, frequency, startTime, duration, level, options.track); else scheduleSimpleVoice(ctx, destination, frequency, startTime, duration, level, options.waveform, options.track); }); }
function scheduleSimpleVoice(ctx, destination, frequency, startTime, duration, level, waveform, track) { const attack = Math.min(0.012, duration * 0.25); const release = Math.min(0.08, duration * 0.45); const oscillator = ctx.createOscillator(); const gain = ctx.createGain(); oscillator.type = waveform; oscillator.frequency.setValueAtTime(frequency, startTime); gain.gain.setValueAtTime(0, startTime); gain.gain.linearRampToValueAtTime(level, startTime + attack); gain.gain.setValueAtTime(level, Math.max(startTime + attack, startTime + duration - release)); gain.gain.linearRampToValueAtTime(0, startTime + duration); oscillator.connect(gain); gain.connect(destination); startOscillator(oscillator, startTime, duration, track); }
function schedulePianoVoice(ctx, destination, frequency, startTime, duration, level, track) { const voiceGain = ctx.createGain(); const attackEnd = startTime + Math.min(0.008, duration * 0.2); const decayEnd = startTime + Math.max(duration * 0.55, 0.05); const endTime = startTime + duration; const partials = [{ multiple: 1, gain: 1, type: "triangle", detune: 0 }, { multiple: 2, gain: 0.32, type: "sine", detune: 2 }, { multiple: 3, gain: 0.16, type: "sine", detune: -3 }, { multiple: 4, gain: 0.07, type: "triangle", detune: 4 }]; voiceGain.gain.setValueAtTime(0, startTime); voiceGain.gain.linearRampToValueAtTime(level, attackEnd); voiceGain.gain.linearRampToValueAtTime(level * 0.22, Math.min(decayEnd, endTime - 0.01)); voiceGain.gain.linearRampToValueAtTime(0, endTime); voiceGain.connect(destination); partials.forEach((partial) => { const oscillator = ctx.createOscillator(); const partialGain = ctx.createGain(); oscillator.type = partial.type; oscillator.frequency.setValueAtTime(frequency * partial.multiple, startTime); oscillator.detune.setValueAtTime(partial.detune, startTime); partialGain.gain.setValueAtTime(partial.gain, startTime); oscillator.connect(partialGain); partialGain.connect(voiceGain); startOscillator(oscillator, startTime, duration, track); }); }
function startOscillator(oscillator, startTime, duration, track) { oscillator.start(startTime); oscillator.stop(startTime + duration + 0.02); if (!track) return; scheduledOscillators.push(oscillator); oscillator.addEventListener("ended", () => { scheduledOscillators = scheduledOscillators.filter((item) => item !== oscillator); }); }
function scheduleScoreToDestination(ctx, destination, score, result, startTime) { const beatSeconds = 60 / score.tempo; const rootFrequency = noteToFrequency(score.root || "C4") || noteToFrequency("C4"); result.events.forEach((event) => { if (event.type === "rest") return; scheduleSteps(ctx, destination, event.steps, startTime + event.offsetBeats * beatSeconds, event.durationBeats * beatSeconds * 0.9, { edo: score.edo, rootFrequency, waveform: els.waveform.value, track: false }); }); return result.totalBeats * beatSeconds; }
function supportedRecordingFormat() { if (typeof MediaRecorder === "undefined") return null; const candidates = [{ mimeType: "audio/mp4;codecs=mp4a.40.2", extension: "mp4", label: "MP4" }, { mimeType: "audio/mp4", extension: "mp4", label: "MP4" }, { mimeType: "audio/webm;codecs=opus", extension: "webm", label: "WebM" }, { mimeType: "audio/webm", extension: "webm", label: "WebM" }]; return candidates.find((format) => !MediaRecorder.isTypeSupported || MediaRecorder.isTypeSupported(format.mimeType)) || null; }
function wait(ms) { return new Promise((resolve) => window.setTimeout(resolve, ms)); }
function setExportingAudio(value) { exportingAudio = value; els.exportAudioBtn.disabled = value; els.playBtn.disabled = value; els.playCellBtn.disabled = value; els.playAroundCellBtn.disabled = value; els.insertCellBtn.disabled = value; els.deleteCellBtn.disabled = value; }
function safeFileName(name) { return (name || "edo-score").replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, " ").trim().slice(0, 80) || "edo-score"; }
function downloadBlob(blob, filename) { const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = filename; document.body.append(link); link.click(); link.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000); }
async function exportAudio() { if (exportingAudio) return; const score = readScoreFromForm(); const result = parseGrid(score); refreshValidation(); if (result.errors.length) { setStatus("\u8bf7\u5148\u4fee\u6b63\u7ea2\u8272\u683c\u5b50\u518d\u5bfc\u51fa"); return; } stopPlayback(); setExportingAudio(true); try { const format = supportedRecordingFormat(); if (format) await exportRecordedAudio(score, result, format); else await exportWavAudio(score, result); } catch (error) { console.error(error); alert("\u5bfc\u51fa\u5931\u8d25\uff1a" + (error.message || error)); setStatus("\u5bfc\u51fa\u5931\u8d25"); } finally { setExportingAudio(false); } }
async function exportRecordedAudio(score, result, format) { const AudioContextClass = window.AudioContext || window.webkitAudioContext; if (!AudioContextClass) { await exportWavAudio(score, result); return; } const ctx = new AudioContextClass(); await ctx.resume(); const destination = ctx.createMediaStreamDestination(); const chunks = []; const recorder = new MediaRecorder(destination.stream, { mimeType: format.mimeType }); const done = new Promise((resolve, reject) => { recorder.ondataavailable = (event) => { if (event.data && event.data.size > 0) chunks.push(event.data); }; recorder.onerror = (event) => reject(event.error || new Error("Recording failed")); recorder.onstop = () => resolve(new Blob(chunks, { type: format.mimeType })); }); recorder.start(); const leadSeconds = 0.08; const totalSeconds = scheduleScoreToDestination(ctx, destination, score, result, ctx.currentTime + leadSeconds); setStatus("\u6b63\u5728\u5bfc\u51fa " + format.label + "\uff0c\u9700\u8981\u7b49\u5f85\u7ea6 " + Math.ceil(totalSeconds) + " \u79d2"); await wait((totalSeconds + leadSeconds + 0.35) * 1000); recorder.stop(); const blob = await done; await ctx.close(); downloadBlob(blob, safeFileName(score.title) + "." + format.extension); setStatus(format.extension === "mp4" ? "\u5df2\u5bfc\u51fa MP4 \u97f3\u9891" : "\u6d4f\u89c8\u5668\u4e0d\u652f\u6301 MP4\uff0c\u5df2\u5bfc\u51fa " + format.label); }
async function exportWavAudio(score, result) { const OfflineContext = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!OfflineContext) throw new Error("This browser cannot export audio"); const sampleRate = 44100; const totalSeconds = result.totalBeats * (60 / score.tempo) + 0.45; const ctx = new OfflineContext(2, Math.ceil(totalSeconds * sampleRate), sampleRate); scheduleScoreToDestination(ctx, ctx.destination, score, result, 0.05); setStatus("\u6b63\u5728\u79bb\u7ebf\u5bfc\u51fa WAV"); const buffer = await ctx.startRendering(); downloadBlob(audioBufferToWavBlob(buffer), safeFileName(score.title) + ".wav"); setStatus("\u6d4f\u89c8\u5668\u4e0d\u652f\u6301 MP4/WebM\uff0c\u5df2\u5bfc\u51fa WAV"); }
function audioBufferToWavBlob(buffer) { const channels = Math.min(2, buffer.numberOfChannels); const length = buffer.length * channels * 2; const arrayBuffer = new ArrayBuffer(44 + length); const view = new DataView(arrayBuffer); writeString(view, 0, "RIFF"); view.setUint32(4, 36 + length, true); writeString(view, 8, "WAVE"); writeString(view, 12, "fmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, channels, true); view.setUint32(24, buffer.sampleRate, true); view.setUint32(28, buffer.sampleRate * channels * 2, true); view.setUint16(32, channels * 2, true); view.setUint16(34, 16, true); writeString(view, 36, "data"); view.setUint32(40, length, true); const channelData = Array.from({ length: channels }, (_, index) => buffer.getChannelData(index)); let offset = 44; for (let i = 0; i < buffer.length; i += 1) { for (let channel = 0; channel < channels; channel += 1) { const sample = Math.max(-1, Math.min(1, channelData[channel][i])); view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true); offset += 2; } } return new Blob([arrayBuffer], { type: "audio/wav" }); }
function writeString(view, offset, string) { for (let i = 0; i < string.length; i += 1) view.setUint8(offset + i, string.charCodeAt(i)); }
async function auditionStep(step) { refreshValidation(); await ensureAudio(); updateInfo(step); playSteps([step], audioContext.currentTime, 0.45); setActiveSteps([step]); window.setTimeout(() => setActiveSteps([]), 220); }
function segmentError(result, startBeat, endBeat) { return result.errors.find((error) => { const beat = (error.measure - 1) * BEATS_PER_MEASURE + (error.beat - 1); return beat >= startBeat && beat < endBeat; }); }
async function playScore() { const score = readScoreFromForm(); await playScoreSegment(0, score.measures.length * BEATS_PER_MEASURE, "播放完成"); }
async function playCurrentCell() { const score = readScoreFromForm(); clampSelectedCell(score); const startBeat = selectedCellIndex(); await playScoreSegment(startBeat, startBeat + 1, "当前拍格播放完成"); }
async function playAroundCurrentCell() { const score = readScoreFromForm(); clampSelectedCell(score); const startMeasure = Math.max(0, selectedCell.measure - 4); const endMeasure = Math.min(score.measures.length - 1, selectedCell.measure + 4); await playScoreSegment(startMeasure * BEATS_PER_MEASURE, (endMeasure + 1) * BEATS_PER_MEASURE, `小节 ${startMeasure + 1}-${endMeasure + 1} 播放完成`); }
async function playScoreSegment(startBeat, endBeat, doneStatus) { const score = readScoreFromForm(); const result = parseGrid(score); const totalBeats = result.totalBeats; const fromBeat = Math.max(0, Math.min(startBeat, totalBeats)); const toBeat = Math.max(fromBeat, Math.min(endBeat, totalBeats)); refreshValidation(); const error = segmentError(result, fromBeat, toBeat); if (error) { setStatus(`请先修正第 ${error.measure} 小节第 ${error.beat} 拍`); return; } stopPlayback(); await ensureAudio(); const beatSeconds = 60 / score.tempo; const startTime = audioContext.currentTime + 0.06; result.events.filter((event) => event.offsetBeats >= fromBeat && event.offsetBeats < toBeat).forEach((event) => { const relativeOffset = event.offsetBeats - fromBeat; const eventStart = startTime + relativeOffset * beatSeconds; const eventDuration = event.durationBeats * beatSeconds; if (event.type !== "rest") playSteps(event.steps, eventStart, eventDuration * 0.9); const timer = window.setTimeout(() => { setPlayingCell(event.measure, event.beat); const subText = event.subCount > 1 ? ` · ${event.subIndex + 1}/${event.subCount}` : ""; if (event.type === "rest") { setActiveSteps([]); setStatus(`小节 ${event.measure + 1} · 第 ${event.beat + 1} 拍${subText} · 休止`); } else { updateInfo(event.steps[0]); setActiveSteps(event.steps); setStatus(`小节 ${event.measure + 1} · 第 ${event.beat + 1} 拍${subText} · ${event.label}`); } }, relativeOffset * beatSeconds * 1000); scheduledTimers.push(timer); }); scheduledTimers.push(window.setTimeout(() => { stopPlayback({ keepStatus: true }); setStatus(doneStatus); }, (toBeat - fromBeat) * beatSeconds * 1000 + 120)); }
function stopPlayback(options = {}) { scheduledTimers.forEach((timer) => window.clearTimeout(timer)); scheduledTimers = []; if (audioContext) { const now = audioContext.currentTime; scheduledOscillators.forEach((oscillator) => { try { oscillator.stop(now); } catch {} }); } scheduledOscillators = []; setActiveSteps([]); document.querySelectorAll(".cell-input.playing").forEach((input) => input.classList.remove("playing")); if (!options.keepStatus) setStatus("已停止"); }
function toggleKeyboardRange() { keyboardRange = keyboardRange === "single" ? "triple" : "single"; renderKeyboard(); setActiveSteps([]); const focusStep = keyboardRange === "triple" ? 0 : visibleStepFor(selectedStep); const key = els.keyboard.querySelector(`[data-step="${focusStep}"]`); if (key) key.scrollIntoView({ block: "nearest", inline: "center" }); }
function handleEdoChange() { activeScore = readScoreFromForm(); selectedStep = normalizeStep(selectedStep); renderKeyboard(); refreshValidation(); updateInfo(selectedStep); }
function bindEvents() { els.newBtn.addEventListener("click", newScore); els.importBtn.addEventListener("click", openImportDialog); els.importConfirmBtn.addEventListener("click", importTextScore); els.importCancelBtn.addEventListener("click", closeImportDialog); els.saveBtn.addEventListener("click", () => saveScore()); els.saveAsBtn.addEventListener("click", () => saveScore({ saveAs: true })); els.deleteBtn.addEventListener("click", deleteScore); els.addMeasureBtn.addEventListener("click", addMeasure); els.removeMeasureBtn.addEventListener("click", removeMeasure); els.insertCellBtn.addEventListener("click", insertCellAfterSelected); els.deleteCellBtn.addEventListener("click", deleteSelectedCell); els.playBtn.addEventListener("click", playScore); els.playCellBtn.addEventListener("click", playCurrentCell); els.playAroundCellBtn.addEventListener("click", playAroundCurrentCell); els.stopBtn.addEventListener("click", () => stopPlayback()); els.exportAudioBtn.addEventListener("click", exportAudio); els.keyboardRangeBtn.addEventListener("click", toggleKeyboardRange); els.edoSelect.addEventListener("change", handleEdoChange); [els.titleInput, els.rootSelect, els.tempoInput, els.waveform].forEach((control) => { control.addEventListener("input", refreshValidation); control.addEventListener("change", refreshValidation); }); els.keyboard.addEventListener("pointerdown", (event) => { const key = event.target.closest(".key"); if (!key) return; dragging = true; lastDraggedStep = Number(key.dataset.step); auditionStep(lastDraggedStep); }); els.keyboard.addEventListener("pointerover", (event) => { if (!dragging) return; const key = event.target.closest(".key"); if (!key) return; const step = Number(key.dataset.step); if (step === lastDraggedStep) return; lastDraggedStep = step; auditionStep(step); }); window.addEventListener("pointerup", () => { dragging = false; lastDraggedStep = null; }); }
function init() { renderKeyboard(); renderScoreList(); renderScoreForm(); updateInfo(selectedStep); bindEvents(); }
init();


