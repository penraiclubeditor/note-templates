// ฝากข้ามเครื่อง: ที่เก็บข้อความ/ไฟล์ใน Google Drive ของโอม สำหรับหน้า clip.html
// วิธีตั้ง: script.google.com > โปรเจกต์ใหม่ > วางโค้ดนี้ทั้งหมด
// ตั้งรหัส: ⚙ การตั้งค่าโปรเจกต์ > คุณสมบัติของสคริปต์ > เพิ่ม CLIP_PASS = รหัสที่โอมตั้งเอง (อย่างน้อย 8 ตัว)
// รหัสอยู่ในบัญชี Google ของโอมเท่านั้น ไม่มีในโค้ดหรือในเว็บ
// ของที่ฝากเก็บในโฟลเดอร์ Drive "ฝากข้ามเครื่อง" และถูกย้ายไปถังขยะเองเมื่อครบ 24 ชม.

var KEEP_HOURS = 24;
var FOLDER_NAME = "ฝากข้ามเครื่อง";
var MAX_B64 = 14 * 1024 * 1024; // ไฟล์ละประมาณ 10 MB
var MAX_TEXT = 200000;

function doGet() {
  return ContentService.createTextOutput("ฝากข้ามเครื่อง: ทำงานอยู่");
}

function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, err: "bad" }); }
  var pass = PropertiesService.getScriptProperties().getProperty("CLIP_PASS") || "";
  if (pass.length < 8) return out_({ ok: false, err: "nopass" });
  var cache = CacheService.getScriptCache();
  var fails = Number(cache.get("fails") || 0);
  if (fails >= 10) return out_({ ok: false, err: "locked" });
  if (typeof d.pass !== "string" || d.pass !== pass) {
    cache.put("fails", String(fails + 1), 900); // ผิด 10 ครั้ง ล็อก 15 นาที
    Utilities.sleep(800);
    return out_({ ok: false, err: "pass" });
  }
  try {
    var folder = folder_();
    switch (d.act) {
      case "list": return out_({ ok: true, items: list_(folder) });
      case "addText": return out_(addText_(folder, d));
      case "addFile": return out_(addFile_(folder, d));
      case "get": return out_(get_(folder, d.id));
      case "del": return out_(del_(folder, d.id));
      default: return out_({ ok: false, err: "bad" });
    }
  } catch (err) {
    return out_({ ok: false, err: "server" });
  }
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function folder_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty("FOLDER_ID");
  if (id) { try { var f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (x) {} }
  var nf = DriveApp.createFolder(FOLDER_NAME);
  props.setProperty("FOLDER_ID", nf.getId());
  return nf;
}

function meta_(file) {
  try { return JSON.parse(file.getDescription() || "{}"); } catch (x) { return {}; }
}

function inFolder_(folder, id) {
  var file = DriveApp.getFileById(String(id || ""));
  var ps = file.getParents();
  while (ps.hasNext()) if (ps.next().getId() === folder.getId()) return file;
  throw new Error("not in folder");
}

function list_(folder) {
  var cutoff = Date.now() - KEEP_HOURS * 3600 * 1000;
  var items = [], it = folder.getFiles();
  while (it.hasNext()) {
    var f = it.next();
    var at = f.getDateCreated().getTime();
    if (at < cutoff) { f.setTrashed(true); continue; }
    var m = meta_(f);
    var row = { id: f.getId(), kind: m.k === "text" ? "text" : "file", name: f.getName(), size: f.getSize(), type: f.getMimeType(), from: m.from || "", at: at };
    if (row.kind === "text") row.text = f.getBlob().getDataAsString("UTF-8");
    items.push(row);
  }
  items.sort(function (a, b) { return b.at - a.at; });
  return items;
}

function addText_(folder, d) {
  var t = String(d.text || "");
  if (!t.trim()) return { ok: false, err: "empty" };
  if (t.length > MAX_TEXT) return { ok: false, err: "big" };
  var f = folder.createFile("ข้อความ-" + Date.now() + ".txt", t, MimeType.PLAIN_TEXT);
  f.setDescription(JSON.stringify({ k: "text", from: String(d.from || "").slice(0, 20) }));
  return { ok: true };
}

function addFile_(folder, d) {
  var b64 = String(d.b64 || "");
  if (!b64) return { ok: false, err: "empty" };
  if (b64.length > MAX_B64) return { ok: false, err: "big" };
  var name = String(d.name || "ไฟล์").replace(/[\/\\]/g, "_").slice(0, 200);
  var blob = Utilities.newBlob(Utilities.base64Decode(b64), String(d.type || "application/octet-stream"), name);
  var f = folder.createFile(blob);
  f.setDescription(JSON.stringify({ k: "file", from: String(d.from || "").slice(0, 20) }));
  return { ok: true };
}

function get_(folder, id) {
  var f = inFolder_(folder, id);
  return { ok: true, name: f.getName(), type: f.getMimeType(), b64: Utilities.base64Encode(f.getBlob().getBytes()) };
}

function del_(folder, id) {
  inFolder_(folder, id).setTrashed(true);
  return { ok: true };
}
