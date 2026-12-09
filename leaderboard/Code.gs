/**
 * FlareUp leaderboard: a Google Apps Script web app on a Google Sheet.
 *
 * Setup (see README.md, "Leaderboard"):
 *   1. Make a Google Sheet with a tab named "Scores".
 *   2. Extensions > Apps Script, paste this file in, save.
 *   3. Deploy > New deployment > Web app, execute as Me, access Anyone.
 *   4. Put the Web app URL in LEADERBOARD_URL in index.html.
 *
 * GET  returns { top: [{ name, score, peak }] }, best first.
 * POST takes { name, score, peak, moves } as JSON text and returns { top, rank }.
 *
 * Scores come from the player's browser, so someone determined could send a fake one.
 * The checks below only keep out junk. Delete bad rows from the sheet by hand.
 */

const SHEET = 'Scores';
const TOP = 10;
const MAX_SCORE = 10000000;

function doGet() {
  return reply({ top: topScores(readRows()) });
}

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ error: 'bad request' });
  }
  const whole = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  if (!whole(data.score, MAX_SCORE) || !whole(data.peak, MAX_SCORE) || !whole(data.moves, 100000)) {
    return reply({ error: 'bad score' });
  }
  const name = String(data.name || '').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12) || 'Anon';

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet().appendRow([new Date(), name, data.score, data.peak, data.moves]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  const rows = readRows();
  // Rank among everyone. Ties go to whoever got there first, so this entry comes after them.
  const rank = rows.filter(row => row.score >= data.score).length;
  return reply({ top: topScores(rows), rank });
}

function sheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let tab = book.getSheetByName(SHEET);
  if (!tab) {
    tab = book.insertSheet(SHEET);
    tab.appendRow(['Time', 'Name', 'Score', 'Biggest fire', 'Moves']);
  }
  return tab;
}

function readRows() {
  const tab = sheet();
  if (tab.getLastRow() < 2) return [];
  return tab.getRange(2, 1, tab.getLastRow() - 1, 5).getValues()
    .map(([time, name, score, peak]) => ({ time: new Date(time).getTime() || 0, name: String(name), score: Number(score) || 0, peak: Number(peak) || 0 }));
}

// Best first. On a tie, whoever got there first ranks higher.
function topScores(rows) {
  return rows.sort((a, b) => b.score - a.score || a.time - b.time)
    .slice(0, TOP)
    .map(({ name, score, peak }) => ({ name, score, peak }));
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
