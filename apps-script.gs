// วางโค้ดนี้ใน Google Sheet ส่วนตัว: ส่วนขยาย (Extensions) > Apps Script
// รับโน้ตจากปุ่ม Save ของหน้าแม่แบบ แล้วเพิ่มเป็นแถวใหม่ (เขียนได้อย่างเดียว ไม่มีทางอ่านข้อมูลออกผ่านลิงก์นี้)
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(["เวลา", "เคส", "ปุ่มที่ใช้", "โน้ต"]);
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return ContentService.createTextOutput("bad"); }
  var safe = function (v) { v = String(v || "").slice(0, 5000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
  sheet.appendRow([new Date(), safe(d["case"]), safe((d.buttons || []).join(" ")), safe(d.note)]);
  return ContentService.createTextOutput("ok");
}
