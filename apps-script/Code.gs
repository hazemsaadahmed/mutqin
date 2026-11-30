/**
 * Mutqin (مُتقِن) — leads + usage collector.
 * Bound to spreadsheet: Mutqin — Leads & Usage
 * ID: 1fERQUGxbfQqHATtUaJEgchWNSVc3QrFz2BGKgwR-vdU
 *
 * Deploy as a Web app (Execute as: Me, Who has access: Anyone).
 * The site POSTs JSON as text/plain (sendBeacon / no-cors).
 */
var SHEET_ID = "1fERQUGxbfQqHATtUaJEgchWNSVc3QrFz2BGKgwR-vdU";

var LEAD_HEADERS = [
  "timestamp_iso", "device_id", "session_id", "parent_name", "whatsapp", "email",
  "grade", "city", "consent", "bank_id", "score", "total", "percent",
  "strong_skills_ar", "strong_skills_en", "weak_skills_ar", "weak_skills_en",
  "lang", "source"
];

var EVENT_HEADERS = [
  "timestamp_iso", "device_id", "session_id", "visit_count", "event_name",
  "bank_id", "question_index", "question_id", "completed", "drop_off_index",
  "questions_answered", "active_ms", "path", "lang", "payload_json"
];

function doGet() {
  return json_({ ok: true, service: "mutqin" });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var data = parseBody_(e);
    var ss = SpreadsheetApp.openById(SHEET_ID);
    ensureSheets_(ss);
    if (!data || typeof data !== "object") {
      return json_({ ok: false, error: "empty" });
    }
    var type = data.type || data.kind || "";
    if (type === "lead") {
      appendLead_(ss, data);
    } else if (type === "events" || data.events) {
      appendEvents_(ss, data.events || []);
    } else if (type === "event") {
      appendEvents_(ss, [data]);
    } else if (data.parent_name || data.whatsapp) {
      appendLead_(ss, data);
    } else {
      appendEvents_(ss, [data]);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function parseBody_(e) {
  if (!e) return {};
  var raw = "";
  if (e.postData && e.postData.contents) raw = e.postData.contents;
  else if (e.parameter && e.parameter.payload) raw = e.parameter.payload;
  if (!raw) return e.parameter || {};
  raw = String(raw).replace(/^\uFEFF/, "").trim();
  try {
    return JSON.parse(raw);
  } catch (err) {
    return e.parameter || {};
  }
}

function ensureSheets_(ss) {
  var leads = ss.getSheetByName("Leads") || ss.getSheets()[0];
  if (leads.getName() !== "Leads") leads.setName("Leads");
  ensureHeader_(leads, LEAD_HEADERS);
  var events = ss.getSheetByName("Events");
  if (!events) events = ss.insertSheet("Events");
  ensureHeader_(events, EVENT_HEADERS);
}

function ensureHeader_(sheet, headers) {
  var last = Math.max(sheet.getLastColumn(), headers.length);
  var row = sheet.getRange(1, 1, 1, last).getValues()[0];
  var missing = !row[0] || String(row[0]).trim() !== headers[0];
  if (missing) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
}

function appendLead_(ss, data) {
  var sheet = ss.getSheetByName("Leads");
  var skills = data.skills || {};
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.device_id || data.deviceId || "",
    data.session_id || data.sessionId || "",
    data.parent_name || data.parentName || "",
    data.whatsapp || "",
    data.email || "",
    data.grade || "",
    data.city || "",
    data.consent === true || data.consent === "true" || data.consent === "yes" ? "yes" : "no",
    data.bank_id || data.bankId || "",
    data.score != null ? data.score : "",
    data.total != null ? data.total : "",
    data.percent != null ? data.percent : "",
    joinSkills_(skills.strong_ar || data.strong_skills_ar),
    joinSkills_(skills.strong_en || data.strong_skills_en),
    joinSkills_(skills.weak_ar || data.weak_skills_ar),
    joinSkills_(skills.weak_en || data.weak_skills_en),
    data.lang || "",
    data.source || "web"
  ]);
}

function appendEvents_(ss, events) {
  if (!events || !events.length) return;
  var sheet = ss.getSheetByName("Events");
  var rows = events.map(function (ev) {
    var extra = ev.payload || ev.extra || {};
    return [
      ev.timestamp || ev.t || new Date().toISOString(),
      ev.device_id || ev.deviceId || "",
      ev.session_id || ev.sessionId || "",
      ev.visit_count != null ? ev.visit_count : (ev.visitCount != null ? ev.visitCount : ""),
      ev.name || ev.event_name || ev.eventName || "",
      ev.bank_id || ev.bankId || "",
      ev.question_index != null ? ev.question_index : (ev.questionIndex != null ? ev.questionIndex : ""),
      ev.question_id || ev.questionId || "",
      ev.completed === true || ev.completed === "true" ? "yes" : (ev.completed === false ? "no" : ""),
      ev.drop_off_index != null ? ev.drop_off_index : (ev.dropOffIndex != null ? ev.dropOffIndex : ""),
      ev.questions_answered != null ? ev.questions_answered : (ev.questionsAnswered != null ? ev.questionsAnswered : ""),
      ev.active_ms != null ? ev.active_ms : (ev.activeMs != null ? ev.activeMs : ""),
      ev.path || "",
      ev.lang || "",
      typeof extra === "string" ? extra : JSON.stringify(extra)
    ];
  });
  sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, EVENT_HEADERS.length).setValues(rows);
}

function joinSkills_(val) {
  if (val == null) return "";
  if (Object.prototype.toString.call(val) === "[object Array]") return val.join(" | ");
  return String(val);
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
