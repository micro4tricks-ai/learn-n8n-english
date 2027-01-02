// The small Google of the week: the Node examples import it (tools/test_web_examples.js writes it next to them), and the learner copies it on day 1.
// Written from the Apps Script documentation as it was on 2027-01-02. It was not compared with the real Google: there was no account to try it with.
module.exports = { 'google.mjs': `// google.mjs: a small Google for your computer, to try Apps Script code without an account.
// Written from the documentation (January 2027), and not compared with the real Google. It knows one spreadsheet, mail, files, documents, one calendar, properties, cache, lock, triggers and UrlFetchApp. What it cannot show: real speed, permissions that people click, and everything that is not in this file.
import { createHash, createHmac, randomUUID } from "node:crypto";
import vm from "node:vm";

const SIX_MINUTES = 360_000, HALF_A_MINUTE = 30_000, CALL = 100;         // each question to a service takes 100 ms of the clock in here
const plain = (text, set) => { if (typeof text !== "string") return Buffer.from(text); if (set !== "UTF_8" && /[^\\x00-\\x7f]/.test(text)) throw new Error("The room: this text has letters outside of ASCII. Say which character set: Utilities.Charset.UTF_8"); return text; };
const isDate = value => Object.prototype.toString.call(value) === "[object Date]";
const letters = n => (n > 26 ? letters(Math.floor((n - 1) / 26)) : "") + String.fromCharCode(65 + (n - 1) % 26);
const column = text => [...text].reduce((n, letter) => n * 26 + letter.charCodeAt(0) - 64, 0);

export function formatDate(date, zone, pattern) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(date).map(one => [one.type, one.value]));
  return pattern.replace(/yyyy|MM|dd|HH|mm|ss|'([^']*)'/g, (key, text) => text ?? { yyyy: parts.year, MM: parts.month, dd: parts.day, HH: parts.hour, mm: parts.minute, ss: parts.second }[key]);
}
function understood(value, format) {                                     // what a cell makes of what you write into it
  if (value === undefined) throw new Error("The room: you write undefined into a cell. Write \\"\\" if you mean an empty one");
  if (value === null) return "";
  if (isDate(value)) return new Date(value.getTime());
  if (typeof value !== "string" || format === "@") return value;
  if (value.startsWith("=")) return { formula: value };
  if (/^-?\\d+(\\.\\d+)?$/.test(value.trim())) return Number(value);       // "0501234567" becomes 501234567
  if (/^(true|false)$/i.test(value)) return value.toLowerCase() === "true";
  return value;
}

export function makeGoogle({ sheets = {}, now = new Date(), zone = "Asia/Riyadh", me = "huda@mokha.test", properties = {}, mailsLeft = 100, answer = () => ({ status: 200, body: "{}" }), lockedUntil = 0, inbox = [], files = {}, events = [], fetchTime = 300 } = {}) {
  const clock = { time: +now }, grids = new Map(), formats = new Map(), cache = new Map(), notes = [];
  const google = { calls: { read: 0, write: 0, fetch: 0 }, mails: [], drafts: [], alerts: [], logs: [], triggers: [], requests: [], properties: new Map(Object.entries(properties)), menu: [], clock, mailsLeft };
  for (const [name, grid] of Object.entries(sheets)) grids.set(name, grid.map(line => [...line]));
  let limit = Infinity, limited = false, holder = null, RoomDate = Date;
  const others = () => { if (!holder && google.between) { const run = google.between; google.between = null; run(); } };   // google.between = () => …: what somebody else does, right after your next read

  const spend = (ms = CALL) => { clock.time += ms; if (clock.time > limit) throw new Error("Exceeded maximum execution time"); };
  const needsYes = what => { if (limited) throw new Error(\`You do not have permission to call \${what}\`); };   // simple triggers run without any permission

  const shown = value => (isDate(value) ? formatDate(value, zone, "yyyy-MM-dd") : value?.formula ? \`(\${value.formula})\` : value === true ? "TRUE" : value === false ? "FALSE" : String(value));
  function makeRange(sheet, row, col, rows, cols) {
    for (const [n, what] of [[row, "starting row"], [col, "starting column"], [rows, "number of rows"], [cols, "number of columns"]]) if (!(n >= 1)) throw new Error(\`The \${what} \${what.startsWith("number") ? "in the range must be at least 1" : "of the range is too small"}.\`);
    const grid = grids.get(sheet.getName()), key = (r, c) => \`\${sheet.getName()}!\${r}:\${c}\`;
    const all = read => Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => read(grid[row - 1 + r]?.[col - 1 + c] ?? "", row + r, col + c)));
    const put = values => values.forEach((line, r) => line.forEach((value, c) => {
      while (grid.length < row + r) grid.push([]);
      const target = grid[row - 1 + r]; while (target.length < col + c) target.push("");
      target[col - 1 + c] = understood(value, formats.get(key(row + r, col + c)));
    }));
    const range = {
      getRow: () => row, getColumn: () => col, getNumRows: () => rows, getNumColumns: () => cols, getLastRow: () => row + rows - 1, getLastColumn: () => col + cols - 1, getSheet: () => sheet,
      getA1Notation: () => \`\${letters(col)}\${row}\${rows * cols > 1 ? \`:\${letters(col + cols - 1)}\${row + rows - 1}\` : ""}\`,
      getValues() { google.calls.read += 1; spend(); const values = all(value => (isDate(value) ? new RoomDate(+value) : value?.formula ? \`(\${value.formula})\` : value)); others(); return values; },
      getDisplayValues() { google.calls.read += 1; spend(); return all(shown); },
      getValue: () => range.getValues()[0][0], getDisplayValue: () => range.getDisplayValues()[0][0],
      setValues(values) {
        if (values.length !== rows) throw new Error(\`The number of rows in the data does not match the number of rows in the range. The data has \${values.length} but the range has \${rows}.\`);
        const wrong = values.find(line => line.length !== cols);
        if (wrong) throw new Error(\`The number of columns in the data does not match the number of columns in the range. The data has \${wrong.length} but the range has \${cols}.\`);
        google.calls.write += 1; spend(); put(values); return range;
      },
      setValue(value) { google.calls.write += 1; spend(); put(Array.from({ length: rows }, () => Array(cols).fill(value))); return range; },
      setNumberFormat(format) { google.calls.write += 1; spend(); all((_, r, c) => formats.set(key(r, c), format)); return range; },
      clearContent() { google.calls.write += 1; spend(); put(Array.from({ length: rows }, () => Array(cols).fill(""))); return range; },
      setNote(text) { google.calls.write += 1; spend(); notes.push({ at: \`\${sheet.getName()}!\${range.getA1Notation()}\`, text }); return range; },
      setBackground() { google.calls.write += 1; spend(); return range; },
    };
    return range;
  }
  function makeSheet(name) {
    const used = () => grids.get(name).map(line => line.findLastIndex(cell => cell !== "") + 1);
    const sheet = {
      getName: () => name, getLastRow: () => used().findLastIndex(n => n > 0) + 1, getLastColumn: () => Math.max(0, ...used()),
      getRange(first, col, rows = 1, cols = 1) {
        if (typeof first === "number") return makeRange(sheet, first, col, rows, cols);
        const [, a, b, c, e] = String(first).toUpperCase().match(/^([A-Z]+)(\\d+)?(?::([A-Z]+)(\\d+)?)?$/) ?? [], d = e ?? (c ? String(Math.max(1000, sheet.getLastRow())) : b);   // "B2:B" goes down to the last row of the sheet, and not of the data
        if (!a) throw new Error("Range not found");
        return makeRange(sheet, Number(b ?? 1), column(a), Number(d) - Number(b ?? 1) + 1, column(c ?? a) - column(a) + 1);
      },
      getDataRange: () => makeRange(sheet, 1, 1, Math.max(1, sheet.getLastRow()), Math.max(1, sheet.getLastColumn())),
      appendRow(line) { makeRange(sheet, sheet.getLastRow() + 1, 1, 1, line.length).setValues([line]); return sheet; },
      deleteRow(n) { google.calls.write += 1; spend(); grids.get(name).splice(n - 1, 1); return sheet; },
      clearContents() { google.calls.write += 1; spend(); grids.set(name, []); return sheet; },
      setFrozenRows: () => sheet,
    };
    return sheet;
  }
  const book = {
    getSheetByName: name => (grids.has(name) ? makeSheet(name) : null), getSheets: () => [...grids.keys()].map(makeSheet), getSpreadsheetTimeZone: () => zone, getUrl: () => "https://docs.google.test/orders", getId: () => "orders",
    insertSheet(name) { if (grids.has(name)) throw new Error(\`A sheet with the name "\${name}" already exists. Please enter another name.\`); grids.set(name, []); return makeSheet(name); },
    toast: text => { google.alerts.push(text); },
  };
  const menu = title => { const items = [], one = { addItem: (text, name) => { items.push([text, name]); return one; }, addSeparator: () => one, addToUi: () => { google.menu.push({ title, items }); } }; return one; };
  const store = { getProperty: key => google.properties.get(key) ?? null, getProperties: () => Object.fromEntries(google.properties), getKeys: () => [...google.properties.keys()], deleteProperty: key => { google.properties.delete(key); return store; }, setProperties: all => { Object.entries(all).forEach(([key, value]) => store.setProperty(key, value)); return store; },
    setProperty(key, value) { if (Buffer.byteLength(String(value)) > 9 * 1024) throw new Error("Argument too large: value"); spend(20); google.properties.set(key, String(value)); return store; } };
  const box = { get: key => (cache.get(key)?.until > clock.time ? cache.get(key).value : null), remove: key => { cache.delete(key); }, put(key, value, seconds = 600) { if (Buffer.byteLength(value) > 100 * 1024) throw new Error("Argument too large: value"); cache.set(key, { value: String(value), until: clock.time + Math.min(seconds, 21_600) * 1000 }); } };
  const lock = () => { let mine = false; const one = { tryLock(ms) { if (lockedUntil > clock.time + ms) { clock.time += ms; return false; } clock.time = Math.max(clock.time, lockedUntil); mine = true; holder = one; return true; }, waitLock(ms) { if (!one.tryLock(ms)) throw new Error("Lock timeout: another process was holding the lock for too long."); }, hasLock: () => mine, releaseLock: () => { mine = false; holder = null; others(); } }; return one; };

  function ask(request) {
    const { url, method = "get", headers = {}, contentType = "application/x-www-form-urlencoded", payload, muteHttpExceptions = false } = typeof request === "string" ? { url: request } : request;
    const form = typeof payload === "object" && payload !== null ? new URLSearchParams(payload).toString() : payload;
    const sent = { url, method: method.toUpperCase(), headers: { ...headers }, contentType, body: form }; google.requests.push(sent); google.calls.fetch += 1;
    const { status = 200, body = "", headers: back = {} } = answer(sent);
    if (status >= 400 && !muteHttpExceptions) throw new Error(\`Request failed for \${new URL(url).origin} returned code \${status}. Truncated server response: \${(typeof body === "string" ? body : JSON.stringify(body)).slice(0, 100)} (use muteHttpExceptions option to examine full response)\`);
    return { getResponseCode: () => status, getContentText: () => (typeof body === "string" ? body : JSON.stringify(body)), getAllHeaders: () => back, getHeaders: () => back };
  }
  const mail = (list, max) => (to, subject, body, options = {}) => {
    const one = typeof to === "object" ? to : { to, subject, body, ...options }, people = String(one.to).split(",").length;
    needsYes("MailApp.sendEmail"); spend();
    if (max && people > google.mailsLeft) throw new Error("Service invoked too many times for one day: email.");
    if (max) google.mailsLeft -= people;
    list.push(one);
  };
  function newTrigger(handler) {
    const one = { id: randomUUID(), handler, every: 0, hour: null, next: 0 };
    const build = { timeBased: () => build, everyMinutes(n) { if (![1, 5, 10, 15, 30].includes(n)) throw new Error("The value you passed to everyMinutes was invalid. It must be one of 1, 5, 10, 15 or 30."); one.every = n * 60_000; return build; }, everyHours: n => { one.every = n * 3_600_000; return build; }, everyDays: n => { one.every = n * 86_400_000; return build; }, atHour: hour => { one.hour = hour; return build; }, nearMinute: () => build, inTimezone: () => build, after: ms => { one.next = clock.time + ms; return build; },
      create() {
        if (google.triggers.length >= 20) throw new Error("This script has too many triggers. Triggers must be deleted from the script before more can be added.");
        if (one.every) { one.next = clock.time + one.every; if (one.hour !== null) for (one.next = clock.time; Number(formatDate(one.next, zone, "HH")) !== one.hour;) one.next += 600_000; }
        google.triggers.push(one); return asTrigger(one);
      } };
    return build;
  }
  const asTrigger = one => ({ getHandlerFunction: () => one.handler, getUniqueId: () => one.id, one });


  // mail. The search knows from:, subject:, label:, is:unread, has:attachment, newer_than:3d, and a minus in front of each
  const labels = new Map(), blob = ({ name, type = "text/plain", text = "" }) => { const one = { getName: () => name, setName: other => blob({ name: other, type, text }), getContentType: () => type, getDataAsString: () => text, getBytes: () => [...Buffer.from(text)], getAs: other => blob({ name: name.replace(/(\\.\\w+)?$/, ".pdf"), type: other, text }), getBlob: () => one, copyBlob: () => one }; return one; };
  let letterId = 0;
  function makeThread(list) {
    const marks = new Set(), messages = [], newest = () => Math.max(...messages.map(one => +one.getDate()));
    const add = letter => {
      const id = \`m\${letterId += 1}\`, date = new Date(letter.date ?? clock.time); let unread = letter.unread !== false;
      (letter.labels ?? []).forEach(name => { marks.add(name); labels.set(name, true); });
      const message = { getId: () => id, getFrom: () => letter.from, getSubject: () => letter.subject, getPlainBody: () => letter.body ?? "", getBody: () => letter.body ?? "", getDate: () => new Date(date), isUnread: () => unread, markRead: () => { unread = false; return message; }, getAttachments: () => (letter.files ?? []).map(blob), getThread: () => thread, letter,
        createDraftReply: (body, options = {}) => { needsYes("GmailApp"); spend(); google.drafts.push({ to: letter.from, subject: \`Re: \${letter.subject}\`, body, ...options }); } };
      messages.push(message);
    };
    const thread = { getId: () => \`t\${threads.indexOf(thread) + 1}\`, getMessages: () => { spend(); return [...messages]; }, getMessageCount: () => messages.length, getFirstMessageSubject: () => messages[0].getSubject(), getLastMessageDate: () => new Date(newest()), getLabels: () => [...marks].map(asLabel), addLabel: label => { spend(); marks.add(label.getName()); return thread; }, removeLabel: label => { spend(); marks.delete(label.getName()); return thread; }, markRead: () => { messages.forEach(one => one.markRead()); return thread; }, messages, marks, add, newest };
    list.forEach(add); return thread;
  }
  const asLabel = name => ({ getName: () => name });
  function search(query, start = 0, max = 500) {
    needsYes("GmailApp.search"); spend();
    const tests = [...query.matchAll(/(-?)(\\w+):("[^"]*"|\\S+)|(\\S+)/g)].map(([, minus, key, value, word]) => {
      const text = (value ?? word).replaceAll('"', "").toLowerCase();
      const some = test => ({ messages }) => messages.some(test);                 // a thread is found if one of its messages fits
      const test = { from: some(one => one.getFrom().toLowerCase().includes(text)), subject: some(one => one.getSubject().toLowerCase().includes(text)), label: ({ marks }) => [...marks].some(name => name.toLowerCase().replaceAll(/[ /]/g, "-") === text.replaceAll(/[ /]/g, "-")), is: some(one => one.isUnread() === (text === "unread")), has: some(one => one.getAttachments().length > 0), newer_than: some(one => one.getDate() > clock.time - parseInt(text) * 86_400_000) }[key] ?? some(one => \`\${one.getSubject()} \${one.getPlainBody()}\`.toLowerCase().includes(text));
      return one => test(one) !== (minus === "-");
    });
    return threads.filter(one => tests.every(test => test(one))).sort((a, b) => b.newest() - a.newest()).slice(start, start + max);
  }
  const threads = []; inbox.forEach(one => threads.push(makeThread([one].flat())));      // a list is one thread with several messages
  google.arrive = (letter, place) => { if (place === undefined) threads.push(makeThread([letter])); else threads[place].add(letter); };

  // files: a folder is a name, and two files may have the same name. A document is a file with a text
  const shelf = [], folders = new Map();
  const walk = list => { let i = 0; return { hasNext: () => i < list.length, next: () => { if (i >= list.length) throw new Error("Cannot retrieve the next object: iterator has reached the end."); return list[i++]; } }; };
  function makeFile(folder, name, text, type) {
    const data = { id: \`f\${shelf.length + 1}\`, folder, name, text, type, trashed: false }, one = { getId: () => data.id, getName: () => data.name, setName: other => { data.name = other; return one; }, getUrl: () => \`https://drive.google.test/\${data.id}\`, getMimeType: () => type, getBlob: () => blob(data), getAs: other => blob({ ...data, type: other, name: \`\${data.name}.pdf\` }), isTrashed: () => data.trashed, setTrashed: yes => { data.trashed = yes; return one; }, moveTo: to => { data.folder = to.getName(); return one; },
      makeCopy: (other = \`Copy of \${data.name}\`, to) => { spend(); return makeFile(to?.getName() ?? data.folder, other, data.text, type); }, data };
    shelf.push(one); return one;
  }
  function makeFolder(name) {
    if (!folders.has(name)) { const inside = () => shelf.filter(one => one.data.folder === name && !one.data.trashed); folders.set(name, { getName: () => name, getId: () => name, getUrl: () => \`https://drive.google.test/\${name}\`, getFiles: () => walk(inside()), getFilesByName: other => { spend(); return walk(inside().filter(one => one.data.name === other)); }, createFile: (what, text, type) => { spend(); return typeof what === "string" ? makeFile(name, what, text, type ?? "text/plain") : makeFile(name, what.getName(), what.getDataAsString(), what.getContentType()); } }); }
    return folders.get(name);
  }
  for (const [path, text] of Object.entries(files)) { const [folder, name] = path.split("/"); makeFolder(folder); makeFile(folder, name, text, "application/vnd.google-apps.document"); }
  const byId = id => { needsYes("DriveApp"); spend(); const one = shelf.find(file => file.data.id === id); if (!one) throw new Error("No item with the given ID could be found. Possibly because you have not edited this item or you do not have permission to access it."); return one; };
  const openDocument = id => { const { data } = byId(id), body = { getText: () => data.text, replaceText: (pattern, text) => { spend(); data.text = data.text.replace(new RegExp(pattern, "g"), () => text); return body; }, appendParagraph: text => { data.text += \`\\n\${text}\`; } }; return { getBody: () => body, getId: () => id, getName: () => data.name, saveAndClose: () => {} }; };

  // one calendar
  const days = [];
  function makeEvent(title, start, end, options = {}) {
    if (!(end > start)) throw new Error("Event start time must be before event end time.");
    const data = { id: \`e\${days.length + 1}@google.test\`, title, start: new Date(start), end: new Date(end), tags: {}, ...options }, one = { getId: () => data.id, getTitle: () => data.title, setTitle: text => { spend(); data.title = text; return one; }, getStartTime: () => new Date(data.start), getEndTime: () => new Date(data.end), setTime: (from, to) => { spend(); data.start = new Date(from); data.end = new Date(to); return one; }, setTag: (key, value) => { spend(); data.tags[key] = value; return one; }, getTag: key => data.tags[key] ?? null, deleteEvent: () => { spend(); days.splice(days.indexOf(one), 1); }, data };
    days.push(one); return one;
  }
  events.forEach(one => makeEvent(one.title, new Date(one.start), new Date(one.end)));
  const calendar = { getName: () => me, getTimeZone: () => zone, createEvent: (...all) => { needsYes("CalendarApp"); spend(); return makeEvent(...all); }, getEvents: (from, to) => { spend(); return days.filter(one => one.data.start < to && one.data.end > from).sort((a, b) => a.data.start - b.data.start); }, getEventById: id => { spend(); return days.find(one => one.data.id === id) ?? null; } };
  google.files = () => shelf.filter(one => !one.data.trashed).map(({ data }) => \`\${data.folder}/\${data.name} (\${data.type.split("/").at(-1).split(".").at(-1)}): \${data.text}\`);
  google.events = () => days.map(({ data }) => \`\${formatDate(data.start, zone, "yyyy-MM-dd HH:mm")} \${data.title}\`);
  google.labels = () => threads.map(one => [...one.marks]);

  function makeRoom() {                                                  // each run begins with an empty room: nothing stays in a variable
    const say = (...words) => { google.logs.push(words.map(word => (typeof word === "string" ? word : JSON.stringify(word))).join(" ")); };
    const room = vm.createContext({
      console: { log: say, info: say, warn: say, error: say }, Logger: { log: say }, Session: { getActiveUser: () => ({ getEmail: () => me }), getEffectiveUser: () => ({ getEmail: () => me }), getScriptTimeZone: () => zone },
      SpreadsheetApp: { getActive: () => book, getActiveSpreadsheet: () => book, getActiveSheet: () => book.getSheets()[0], openById: () => { needsYes("SpreadsheetApp.openById"); return book; }, flush: () => {}, getUi: () => ({ createMenu: menu, alert: text => { google.alerts.push(text); } }) },
      PropertiesService: { getScriptProperties: () => store, getDocumentProperties: () => store }, CacheService: { getScriptCache: () => box }, LockService: { getScriptLock: lock, getDocumentLock: lock },
      UrlFetchApp: { fetch: (url, params = {}) => { needsYes("UrlFetchApp.fetch"); spend(fetchTime); return ask({ ...params, url }); }, fetchAll: list => { needsYes("UrlFetchApp.fetchAll"); spend(fetchTime); return list.map(ask); } },
      MailApp: { sendEmail: mail(google.mails, true), getRemainingDailyQuota: () => google.mailsLeft }, GmailApp: { sendEmail: mail(google.mails, true), createDraft: mail(google.drafts, false), search, getUserLabelByName: name => (labels.has(name) ? asLabel(name) : null), createLabel: name => { labels.set(name, true); return asLabel(name); } },
      DriveApp: { getFileById: byId, getFolderById: makeFolder, getFoldersByName: name => walk(folders.has(name) ? [folders.get(name)] : []), createFolder: makeFolder }, DocumentApp: { openById: openDocument }, CalendarApp: { getDefaultCalendar: () => calendar, getCalendarById: () => calendar }, MimeType: { PDF: "application/pdf", CSV: "text/csv", PLAIN_TEXT: "text/plain" },
      ScriptApp: { newTrigger: name => { needsYes("ScriptApp.newTrigger"); return newTrigger(name); }, getProjectTriggers: () => google.triggers.map(asTrigger), deleteTrigger: ({ one }) => { google.triggers = google.triggers.filter(other => other.id !== one.id); } },
      ContentService: { MimeType: { JSON: "application/json", TEXT: "text/plain" }, createTextOutput: text => { const one = { text, type: "text/plain", setMimeType: type => { one.type = type; return one; }, getContent: () => text }; return one; } },
      Utilities: { sleep: ms => { spend(ms); }, getUuid: () => randomUUID(), formatDate, base64Encode: (data, set) => Buffer.from(plain(data, set)).toString("base64"), base64Decode: text => [...new Int8Array(Buffer.from(text, "base64"))], newBlob: (text, type, name) => blob({ text, type, name }), Charset: { UTF_8: "UTF_8", US_ASCII: "US_ASCII" }, DigestAlgorithm: { SHA_256: "sha256", MD5: "md5" },
        computeDigest: (kind, text, set) => [...new Int8Array(createHash(kind).update(plain(text, set)).digest())], computeHmacSha256Signature: (text, key, set) => [...new Int8Array(createHmac("sha256", plain(key, set)).update(plain(text, set)).digest())] },
    });
    room.clock = clock;
    vm.runInContext("{ const RealDate = Date, time = clock; globalThis.Date = class Date extends RealDate { constructor(...all) { if (all.length === 0) super(time.time); else super(...all); } static now() { return time.time; } }; delete globalThis.clock; }", room);
    RoomDate = vm.runInContext("Date", room);                            // so that a date from a cell is a Date of this room
    return room;
  }
  // code: a text, or { "name of a file": text }. All files share one global scope, in this order
  google.run = (code, name, ...args) => {
    const outside = RoomDate, room = makeRoom(), before = limit;
    limit = clock.time + (limited ? HALF_A_MINUTE : SIX_MINUTES);
    try {
      for (const [file, text] of Object.entries(typeof code === "string" ? { code } : code)) {
        if (/\\bthis\\.#\\w/.test(text)) throw new SyntaxError(\`\${file}: private fields (#name) do not exist in Apps Script\`);
        vm.runInContext(text, room, { filename: file });
      }
      return vm.runInContext(\`(\${name})\`, room)(...args);
    } finally { limit = before; RoomDate = outside; if (holder && before === Infinity) { holder = null; others(); } }   // a lock opens by itself when the run is over
  };
  // a person writes into cells. Then onEdit runs, as a simple trigger: without permissions, and for thirty seconds at most
  google.edit = (code, sheetName, a1, value) => {
    const range = makeSheet(sheetName).getRange(a1), many = Array.isArray(value), before = range.getValues()[0][0];
    range.setValues(many ? value : [[value]]);
    limited = true;
    try { return google.run(code, "onEdit", { range, source: book, ...(!many && { value: String(value), ...(before !== "" && { oldValue: String(before) }) }) }); } finally { limited = false; }
  };
  // a program sends something to the web app. It always answers 200: a script cannot choose the number, and does not see the headers
  google.post = (code, body, parameter = {}) => {
    const text = typeof body === "string" ? body : JSON.stringify(body), result = google.run(code, "doPost", { parameter, postData: { contents: text, type: "application/json", length: Buffer.byteLength(text) } });
    return { status: 200, type: result.type, body: result.text };
  };
  // time passes, and the triggers run. A mistake in a trigger stops only this one run, and is written down
  google.pass = (code, ms) => {
    const end = clock.time + ms, failures = [];
    for (;;) {
      const due = google.triggers.filter(one => one.next <= end).sort((a, b) => a.next - b.next)[0];
      if (!due) break;
      clock.time = Math.max(clock.time, due.next);
      if (due.every) while (due.next <= clock.time) due.next += due.every; else due.next = Infinity;
      try { google.run(code, due.handler, { triggerUid: due.id }); } catch (error) { failures.push(\`\${due.handler}: \${error.message}\`); }
    }
    clock.time = Math.max(clock.time, end);
    return failures;
  };
  google.grid = name => grids.get(name).map(line => line.map(cell => (cell?.formula ? \`(\${cell.formula})\` : cell)));
  google.notes = notes;
  return google;
}
` };
