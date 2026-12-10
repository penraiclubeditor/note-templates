// วางโค้ดนี้ใน Google Sheet ส่วนตัว: ส่วนขยาย (Extensions) > Apps Script
// รับข้อมูลจากปุ่ม Save ทั้งหมด ของหน้า Medical Record แล้วเพิ่มเป็นแถวใหม่ (เขียนได้อย่างเดียว อ่านข้อมูลออกผ่านลิงก์นี้ไม่ได้)
var HEADERS = ["เวลา", "เคส", "ปุ่มที่ใช้", "โน้ต", "วินิจฉัย (ไทย)", "ใบรับรองแพทย์", "วันพัก", "กายภาพ (ครั้ง)"];
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return ContentService.createTextOutput("bad"); }
  var safe = function (v) { v = String(v == null ? "" : v).slice(0, 5000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
  sheet.appendRow([new Date(), safe(d["case"]), safe((d.buttons || []).join(" ")), safe(d.note),
                   safe(d.certDx), safe(d.cert), Number(d.restDays) || 0, Number(d.pt) || 0]);
  return ContentService.createTextOutput("ok");
}
