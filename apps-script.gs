// วางโค้ดนี้ใน Google Sheet ส่วนตัว: ส่วนขยาย (Extensions) > Apps Script
// 1) ปุ่ม Save ทั้งหมด ของหน้า Medical Record → เพิ่มแถวใหม่ในชีตแรก (อ่านโน้ตออกผ่านลิงก์นี้ไม่ได้)
// 2) หน้าแก้แม่แบบ (edit.html) → เก็บแม่แบบเป็นแถวใหม่ในชีต "แม่แบบ" (เก็บทุกเวอร์ชัน ย้อนกลับได้)
//    หน้าโน้ตอ่านแม่แบบล่าสุดผ่าน ?tpl=hosp หรือ ?tpl=clinic (อ่านได้แค่แม่แบบ ไม่มีข้อมูลโน้ต)
var HEADERS = ["เวลา", "เคส", "ปุ่มที่ใช้", "โน้ต", "วินิจฉัย (ไทย)", "ใบรับรองแพทย์", "วันพัก", "กายภาพ (ครั้ง)"];
var TPL_SHEET = "แม่แบบ";
var TPL_PAGES = ["hosp", "clinic"];

function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return ContentService.createTextOutput("bad"); }
  if (d.v === "tpl") return saveTemplate(d);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  var safe = function (v) { v = String(v == null ? "" : v).slice(0, 5000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
  sheet.appendRow([new Date(), safe(d["case"]), safe((d.buttons || []).join(" ")), safe(d.note),
                   safe(d.certDx), safe(d.cert), Number(d.restDays) || 0, Number(d.pt) || 0]);
  return ContentService.createTextOutput("ok");
}

function tplSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(TPL_SHEET);
  if (!sh) { sh = ss.insertSheet(TPL_SHEET); sh.appendRow(["เวลา", "หน้า", "แม่แบบ (JSON)"]); }
  return sh;
}

function saveTemplate(d) {
  if (TPL_PAGES.indexOf(d.page) < 0 || !d.data || typeof d.data !== "object") return ContentService.createTextOutput("bad");
  var json = JSON.stringify(d.data);
  if (json.length > 49000) return ContentService.createTextOutput("too big");
  var sh = tplSheet();
  sh.appendRow([new Date(), d.page, "'" + json]);
  return ContentService.createTextOutput("ok");
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  var out = { ok: false };
  if (TPL_PAGES.indexOf(p.tpl) >= 0) {
    var back = Math.max(0, parseInt(p.back, 10) || 0);
    var rows = tplSheet().getDataRange().getValues().slice(1).filter(function (r) { return r[1] === p.tpl; });
    out = { ok: true, data: null, at: null, versions: rows.length };
    var r = rows[rows.length - 1 - back];
    if (r) {
      try { out.data = JSON.parse(String(r[2]).replace(/^'/, "")); out.at = new Date(r[0]).toISOString(); } catch (err) { out.data = null; }
    }
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
