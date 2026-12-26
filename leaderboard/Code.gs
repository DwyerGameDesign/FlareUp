/**
 * FlareUp leaderboard: a Google Apps Script web app on a Google Sheet.
 *
 * Setup (see README.md, "Leaderboard"):
 *   1. Make a Google Sheet with a tab named "Scores".
 *   2. Extensions > Apps Script, paste this file in, save.
 *   3. Deploy > New deployment > Web app, execute as Me, access Anyone.
 *   4. Put the Web app URL in LEADERBOARD_URL in index.html.
 *
 * GET  returns { top: [{ name, score, peak }], day }, best first.
 *      ?day=YYYY-MM-DD gives that day's Daily run scores; without it, the endless scores.
 * POST takes { name, score, peak, moves, day? } as JSON text and returns { top, rank, day },
 *      ranked among scores of the same day (or among endless scores when there is no day).
 *
 * The reply always echoes `day` ('' for endless), so the game can tell this version apart from the
 * one before the Daily run, which ignored it.
 *
 * Scores come from the player's browser, so someone determined could send a fake one.
 * The checks below only keep out junk. Delete bad rows from the sheet by hand.
 */

const SHEET = 'Scores';
const TOP = 10;
const MAX_SCORE = 10000000;
const HEADER = ['Time', 'Name', 'Score', 'Biggest fire', 'Moves', 'Day'];
const DAY = /^\d{4}-\d{2}-\d{2}$/;

function doGet(e) {
  const day = String((e && e.parameter && e.parameter.day) || '');
  if (day && !DAY.test(day)) return reply({ error: 'bad day' });
  return reply({ top: topScores(readRows(day)), day });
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
  const day = data.day === undefined ? '' : String(data.day);
  if (day && !DAY.test(day)) return reply({ error: 'bad day' });
  const name = String(data.name || '').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12) || 'Anon';

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    // The apostrophe keeps Sheets from turning the day into a date
    sheet().appendRow([new Date(), name, data.score, data.peak, data.moves, day ? "'" + day : '']);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  const rows = readRows(day);
  // Rank among everyone. Ties go to whoever got there first, so this entry comes after them.
  const rank = rows.filter(row => row.score >= data.score).length;
  return reply({ top: topScores(rows), rank, day });
}

function sheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let tab = book.getSheetByName(SHEET);
  if (!tab) {
    tab = book.insertSheet(SHEET);
    tab.appendRow(HEADER);
  } else if (tab.getRange(1, HEADER.length).getValue() === '') {
    // A sheet from before the Daily run gets the Day column
    tab.getRange(1, HEADER.length).setValue(HEADER[HEADER.length - 1]);
  }
  return tab;
}

// The rows of one day's Daily run, or the endless rows (no day) when `day` is ''.
function readRows(day) {
  const tab = sheet();
  if (tab.getLastRow() < 2) return [];
  return tab.getRange(2, 1, tab.getLastRow() - 1, HEADER.length).getValues()
    .map(([time, name, score, peak, moves, rowDay]) => ({ time: new Date(time).getTime() || 0, name: String(name), score: Number(score) || 0, peak: Number(peak) || 0, day: dayText(rowDay) }))
    .filter(row => row.day === day);
}

// A day cell as YYYY-MM-DD, also if Sheets made it a date
function dayText(value) {
  if (value instanceof Date) return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return String(value || '').trim();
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
