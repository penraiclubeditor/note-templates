/* ข้อมูลพื้นฐานของหน้า Medical Record (ใช้ร่วมกันทุกหน้า)
   DEFAULT = แม่แบบตั้งต้น ใช้เมื่อยังไม่ได้บันทึกแม่แบบใน Google Sheet
   แก้แม่แบบได้จากหน้า edit.html (บันทึกลง Sheet) ไม่ต้องแก้ไฟล์นี้ */
window.TPL = {
 SECTIONS: [
 {
  "id": "hx",
  "th": "ประวัติ",
  "en": "History",
  "prefix": "",
  "join": " "
 },
 {
  "id": "pe",
  "th": "ตรวจร่างกาย",
  "en": "PE",
  "prefix": "PE : ",
  "join": ", "
 },
 {
  "id": "film",
  "th": "ภาพรังสี",
  "en": "Film",
  "prefix": "Film : ",
  "join": ", "
 },
 {
  "id": "imp",
  "th": "วินิจฉัย",
  "en": "Imp",
  "prefix": "Imp : ",
  "join": ", "
 },
 {
  "id": "tx",
  "th": "ยา / หัตถการ",
  "en": "Medication",
  "prefix": "",
  "join": "\n"
 },
 {
  "id": "adv",
  "th": "คำแนะนำ",
  "en": "Advice",
  "prefix": "Advice ",
  "join": " + "
 },
 {
  "id": "fu",
  "th": "นัด",
  "en": "F/U",
  "prefix": "",
  "join": " + "
 }
],
 SIDE_OPTS: [
 {
  "en": "Rt",
  "th": "ขวา"
 },
 {
  "en": "Lt",
  "th": "ซ้าย"
 },
 {
  "en": "both",
  "th": "ทั้งสองข้าง"
 }
],
 PART_OPTS: [
 {
  "en": "knee",
  "th": "เข่า"
 },
 {
  "en": "ankle",
  "th": "ข้อเท้า"
 },
 {
  "en": "foot",
  "th": "เท้า"
 },
 {
  "en": "big toe",
  "th": "นิ้วหัวแม่เท้า"
 },
 {
  "en": "hip",
  "th": "สะโพก"
 },
 {
  "en": "shoulder",
  "th": "ไหล่"
 },
 {
  "en": "clavicle",
  "th": "ไหปลาร้า"
 },
 {
  "en": "elbow",
  "th": "ศอก"
 },
 {
  "en": "forearm",
  "th": "แขน"
 },
 {
  "en": "wrist",
  "th": "ข้อมือ"
 },
 {
  "en": "hand",
  "th": "มือ"
 },
 {
  "en": "finger",
  "th": "นิ้วมือ"
 }
],
 DEFAULT: {
  snippets: {
 "hx": [
  {
   "id": "hx-pain",
   "grp": "อวัยวะที่เลือก",
   "label": "ปวด (อวัยวะที่เลือก)",
   "text": "ปวด{PT}{ST}"
  },
  {
   "id": "hx-swell",
   "grp": "อวัยวะที่เลือก",
   "label": "บวม",
   "text": "บวม"
  },
  {
   "id": "hx-acc",
   "grp": "อวัยวะที่เลือก",
   "label": "อุบัติเหตุ",
   "text": "อุบัติเหตุ{}",
   "opts": [
    "ล้ม",
    "กระแทก",
    "บิด",
    "ของหนักทับ"
   ]
  },
  {
   "id": "hx-cantmove",
   "grp": "อวัยวะที่เลือก",
   "label": "ขยับไม่ได้",
   "text": "ขยับไม่ได้"
  },
  {
   "id": "hx-ud",
   "grp": "โรคประจำตัว",
   "label": "U/D",
   "text": "U/D : {}",
   "opts": [
    "DM, HT, DLP",
    "HT",
    "DM",
    "DLP",
    "ไม่มี"
   ]
  },
  {
   "id": "hx-back",
   "grp": "อาการหลัก",
   "label": "ปวดหลัง",
   "text": "ปวดหลัง"
  },
  {
   "id": "hx-rad",
   "grp": "อาการหลัก",
   "label": "ร้าวลงขา",
   "text": "ร้าวลงขา{}",
   "opts": [
    "Rt",
    "Lt",
    "both"
   ]
  },
  {
   "id": "hx-neck",
   "grp": "อาการหลัก",
   "label": "ปวดคอบ่าไหล่",
   "text": "ปวดคอบ่าไหล่"
  },
  {
   "id": "hx-dur",
   "grp": "ระยะเวลา",
   "label": "เป็นมา",
   "text": "{}",
   "opts": [
    "2 วัน",
    "3 วัน",
    "1 wk",
    "2 wk",
    "1 mo",
    "2 เดือน",
    "3 เดือน",
    "6 เดือน"
   ]
  },
  {
   "id": "hx-onoff",
   "grp": "ลักษณะ",
   "label": "เป็นๆหายๆ",
   "text": "เป็นๆหายๆ"
  },
  {
   "id": "hx-worse",
   "grp": "ลักษณะ",
   "label": "เป็นมากขึ้น",
   "text": "เป็นมากขึ้น"
  },
  {
   "id": "hx-better",
   "grp": "ลักษณะ",
   "label": "อาการดีขึ้น",
   "text": "วันนี้อาการดีขึ้น"
  },
  {
   "id": "hx-walk",
   "grp": "ลักษณะ",
   "label": "เดินเยอะ",
   "text": "เดินเยอะ"
  },
  {
   "id": "hx-never",
   "grp": "เคยรักษา",
   "label": "ไม่เคยรักษาที่ใด",
   "text": "ไม่เคยรักษาที่ใด"
  },
  {
   "id": "hx-self",
   "grp": "เคยรักษา",
   "label": "ซื้อยากินเอง",
   "text": "ซื้อยากินเอง"
  },
  {
   "id": "hx-thai",
   "grp": "เคยรักษา",
   "label": "เคยรักษาแผนไทย",
   "text": "เคยรักษาแพทย์แผนไทย อาการดีขึ้นบางส่วน"
  },
  {
   "id": "hx-gaba",
   "grp": "เคยรักษา",
   "label": "เคยกิน Gabapentin ดี",
   "text": "เคยกิน Gabapentin(300) แล้วดี"
  },
  {
   "id": "hx-hnp",
   "grp": "โรคเดิม",
   "label": "เป็นหมอนรองกระดูก",
   "text": "เป็นหมอนรองกระดูกอยู่แล้ว"
  },
  {
   "id": "hx-known",
   "grp": "หลังผ่าตัด",
   "label": "Known case S/P ORIF",
   "text": "Known case : Closed fracture ... {S} {P} S/P ORIF with ..."
  },
  {
   "id": "hx-wound",
   "grp": "หลังผ่าตัด",
   "label": "แผลดี",
   "text": "วันนี้ แผลดี"
  }
 ],
 "pe": [
  {
   "id": "pe-tend",
   "grp": "อวัยวะที่เลือก",
   "label": "tenderness",
   "text": "tenderness at {S} {P}"
  },
  {
   "id": "pe-tsw",
   "grp": "อวัยวะที่เลือก",
   "label": "tenderness + swelling",
   "text": "tenderness and swelling {S} {P}"
  },
  {
   "id": "pe-mswell",
   "grp": "อวัยวะที่เลือก",
   "label": "marked swelling",
   "text": "marked swelling"
  },
  {
   "id": "pe-limit",
   "grp": "อวัยวะที่เลือก",
   "label": "limit ROM due to pain",
   "text": "limit ROM due to pain"
  },
  {
   "id": "pe-full",
   "grp": "อวัยวะที่เลือก",
   "label": "full ROM",
   "text": "full ROM"
  },
  {
   "id": "pe-nv",
   "grp": "อวัยวะที่เลือก",
   "label": "distal NV intact",
   "text": "distal NV intact"
  },
  {
   "id": "pe-noecc",
   "grp": "อวัยวะที่เลือก",
   "label": "no ecchymosis",
   "text": "no ecchymosis"
  },
  {
   "id": "pe-gait",
   "grp": "อวัยวะที่เลือก",
   "label": "antalgic gait",
   "text": "antalgic gait"
  },
  {
   "id": "pe-wnl",
   "grp": "ทั่วไป",
   "label": "WNL",
   "text": "WNL"
  },
  {
   "id": "pe-noweak",
   "grp": "ทั่วไป",
   "label": "no weakness",
   "text": "no weakness"
  },
  {
   "id": "pe-wound",
   "grp": "ทั่วไป",
   "label": "good wound",
   "text": "good wound"
  },
  {
   "id": "pe-rom",
   "grp": "ทั่วไป",
   "label": "ROM F/E",
   "text": "F , extend "
  },
  {
   "id": "pe-tlb",
   "grp": "หลัง คอ",
   "label": "tender lower back",
   "text": "tenderness at lower back"
  },
  {
   "id": "pe-nonnd",
   "grp": "หลัง คอ",
   "label": "no neurological deficit",
   "text": "no neurological deficit"
  },
  {
   "id": "pe-slrneg",
   "grp": "หลัง คอ",
   "label": "SLRT -ve both",
   "text": "SLRT -ve both"
  },
  {
   "id": "pe-slrpos",
   "grp": "หลัง คอ",
   "label": "SLRT +ve",
   "text": "SLRT +ve {} leg",
   "opts": [
    "Rt",
    "Lt"
   ]
  },
  {
   "id": "pe-slrpm",
   "grp": "หลัง คอ",
   "label": "SLRT +-",
   "text": "SLRT +- {} leg",
   "opts": [
    "Rt",
    "Lt"
   ]
  },
  {
   "id": "pe-tp",
   "grp": "หลัง คอ",
   "label": "trigger point upper trapezius",
   "text": "trigger point at {S} upper trapezius, pain on stretching"
  },
  {
   "id": "pe-spur",
   "grp": "หลัง คอ",
   "label": "spurling -ve",
   "text": "spurling -ve"
  },
  {
   "id": "pe-dq",
   "grp": "มือ ข้อมือ",
   "label": "tender DQ",
   "text": "tenderness at DQ area"
  },
  {
   "id": "pe-fink",
   "grp": "มือ ข้อมือ",
   "label": "Finkelstein +ve",
   "text": "Finkelstein +ve"
  },
  {
   "id": "pe-mass",
   "grp": "มือ ข้อมือ",
   "label": "mass movable",
   "text": "mass at dorsal side of {S} {P}  cm, movable, no skin abnormality"
  },
  {
   "id": "pe-swell",
   "grp": "เข่า",
   "label": "swelling warmth",
   "text": "mild swelling and warmth, no redness"
  },
  {
   "id": "pe-ballot",
   "grp": "เข่า",
   "label": "ballotment",
   "text": "ballotment {}",
   "opts": [
    "-ve",
    "+-",
    "+ve"
   ]
  }
 ],
 "film": [
  {
   "id": "fi-nofx",
   "label": "no fracture seen",
   "text": "no fracture seen"
  },
  {
   "id": "fi-fx",
   "label": "fracture (อวัยวะที่เลือก)",
   "text": "fracture ... {S} {P}"
  },
  {
   "id": "fi-align",
   "label": "good alignment",
   "text": "good alignment"
  },
  {
   "id": "fi-ls",
   "label": "L-S spine",
   "text": "L-S spine : no spondylosis, no spondylolisthesis"
  },
  {
   "id": "fi-lord",
   "label": "loss of lordosis",
   "text": "loss of spinal lordosis"
  },
  {
   "id": "fi-spond",
   "label": "spondylosis LS",
   "text": "spondylosis LS spine"
  },
  {
   "id": "fi-oa",
   "label": "OA knee stage",
   "text": "OA both knees stage {}",
   "opts": [
    "I",
    "II",
    "III",
    "IV"
   ]
  },
  {
   "id": "fi-none",
   "label": "ไม่ได้ film",
   "text": "-",
   "whole": true
  }
 ],
 "imp": [
  {
   "id": "im-cont",
   "grp": "อวัยวะที่เลือก",
   "label": "contusion",
   "text": "contusion at {S} {P}"
  },
  {
   "id": "im-sprain",
   "grp": "อวัยวะที่เลือก",
   "label": "sprain",
   "text": "{S} {P} sprain"
  },
  {
   "id": "im-fx",
   "grp": "อวัยวะที่เลือก",
   "label": "Closed fracture",
   "text": "Closed fracture ... {S} {P}"
  },
  {
   "id": "im-ofx",
   "grp": "อวัยวะที่เลือก",
   "label": "Open fracture",
   "text": "Open fracture ... {S} {P}"
  },
  {
   "id": "im-postop",
   "grp": "อวัยวะที่เลือก",
   "label": "S/P ORIF",
   "text": "S/P ORIF {S} {P} ..."
  },
  {
   "id": "im-gang",
   "grp": "อวัยวะที่เลือก",
   "label": "Ganglion cyst",
   "text": "Ganglion cyst {S} {P}"
  },
  {
   "id": "im-strain",
   "grp": "หลัง คอ",
   "label": "LBP muscle origin",
   "text": "Low back pain (muscle origin)"
  },
  {
   "id": "im-hnp",
   "grp": "หลัง คอ",
   "label": "suspected HNP",
   "text": "suspected HNP"
  },
  {
   "id": "im-mps",
   "grp": "หลัง คอ",
   "label": "MPS",
   "text": "MPS {S} shoulder (myofascial pain syndrome)"
  },
  {
   "id": "im-dq",
   "grp": "มือ ศอก",
   "label": "De Quervain",
   "text": "De Quervain {} wrist",
   "opts": [
    "Rt",
    "Lt"
   ]
  },
  {
   "id": "im-te",
   "grp": "มือ ศอก",
   "label": "tennis elbow",
   "text": "tennis elbow {}",
   "opts": [
    "Rt",
    "Lt"
   ]
  },
  {
   "id": "im-trig",
   "grp": "มือ ศอก",
   "label": "Trigger finger",
   "text": "Trigger ... grade ... {S} hand"
  },
  {
   "id": "im-oa",
   "grp": "เข่า",
   "label": "OA knee",
   "text": "OA {} knee",
   "opts": [
    "Rt",
    "Lt",
    "both"
   ]
  },
  {
   "id": "im-acute",
   "grp": "เข่า",
   "label": "with acute inflammation",
   "text": "with acute inflammation"
  }
 ],
 "tx": [
  {
   "id": "tx-med",
   "grp": "ยา",
   "label": "Medication",
   "text": "Medication"
  },
  {
   "id": "tx-nomed",
   "grp": "ยา",
   "label": "no medication",
   "text": "no medication",
   "whole": true
  },
  {
   "id": "tx-old",
   "grp": "ยา",
   "label": "มียาเดิมแล้ว",
   "text": "มียาเดิมแล้ว",
   "whole": true
  },
  {
   "id": "tx-tria",
   "grp": "หัตถการ",
   "label": "Inject DQ Triamcinolone",
   "text": "Injection {} DQ with Triamcinolone 10mg 1:1",
   "opts": [
    "Rt",
    "Lt"
   ]
  },
  {
   "id": "tx-inj",
   "grp": "หัตถการ",
   "label": "Injection TA",
   "text": "Injection ... with TA 10mg 1:1"
  },
  {
   "id": "tx-cast",
   "grp": "หัตถการ",
   "label": "on",
   "text": "on {}",
   "opts": [
    "slab",
    "cast",
    "Thumb spica cast",
    "arm sling"
   ]
  },
  {
   "id": "tx-or",
   "grp": "หัตถการ",
   "label": "Set OR",
   "text": "Set OR for ... {S} {P}"
  },
  {
   "id": "tx-tt",
   "grp": "หัตถการ",
   "label": "TT booster IM",
   "text": "TT booster IM"
  },
  {
   "id": "tx-ct",
   "grp": "ส่งต่อ ตรวจเพิ่ม",
   "label": "CT",
   "text": "CT {S} {P} NC"
  },
  {
   "id": "tx-consult",
   "grp": "ส่งต่อ ตรวจเพิ่ม",
   "label": "Consult",
   "text": "Consult ... เรื่อง"
  },
  {
   "id": "tx-pt",
   "grp": "ส่งต่อ ตรวจเพิ่ม",
   "label": "ส่งกายภาพ",
   "text": "ส่งกายภาพบำบัด {} ครั้ง เรื่อง",
   "opts": [
    "4",
    "6",
    "8"
   ]
  }
 ],
 "adv": [
  {
   "id": "ad-rice",
   "label": "RICE",
   "text": "RICE"
  },
  {
   "id": "ad-eb",
   "label": "พัน EB",
   "text": "พัน EB"
  },
  {
   "id": "ad-use",
   "label": "การใช้งาน",
   "text": "การใช้งาน"
  },
  {
   "id": "ad-ex",
   "label": "exercise",
   "text": "exercise"
  },
  {
   "id": "ad-str",
   "label": "stretching exercise",
   "text": "stretching exercise"
  },
  {
   "id": "ad-beh",
   "label": "ปรับพฤติกรรม",
   "text": "ปรับพฤติกรรม"
  },
  {
   "id": "ad-wt",
   "label": "ลดน้ำหนัก",
   "text": "ลดน้ำหนัก"
  },
  {
   "id": "ad-stiff",
   "label": "ระวังข้อติด",
   "text": "ระวังข้อติด"
  },
  {
   "id": "ad-nowb",
   "label": "ห้ามลงน้ำหนัก",
   "text": "ห้ามลงน้ำหนักก่อน รอกระดูกติด"
  },
  {
   "id": "ad-plan",
   "label": "แนวทางการรักษาและแผน",
   "text": "แนวทางการรักษาและแผน"
  },
  {
   "id": "ad-prog",
   "label": "Prognosis + ความเสี่ยง",
   "text": "Prognosis ของโรค + ความเสี่ยงในอนาคต + แนวทางการรักษา"
  },
  {
   "id": "ad-pt",
   "label": "กายภาพ งอเหยียด สอนแล้ว",
   "text": "กายภาพ งอเหยียด สอนแล้ว"
  },
  {
   "id": "ad-detail",
   "label": "แนะนำอย่างละเอียด",
   "text": "แนะนำอย่างละเอียด",
   "last": true
  }
 ],
 "fu": [
  {
   "id": "fu-when",
   "label": "F/U ดูอาการ",
   "text": "F/U {} ดูอาการ",
   "opts": [
    "2 wk",
    "1 mo",
    "3 mo",
    "6 mo",
    "PRN"
   ],
   "replace": "^F\\/U .*ดูอาการ$",
   "first": true
  },
  {
   "id": "fu-film",
   "label": "+ film (อวัยวะที่เลือก)",
   "text": "film {S} {P} AP, lateral"
  },
  {
   "id": "fu-rf",
   "label": "+ advice อาการที่ต้องกลับมา",
   "safety": true,
   "text": "advice อาการที่ต้องกลับมาพบก่อน",
   "last": true
  },
  {
   "id": "fu-none",
   "label": "no F/U",
   "safety": true,
   "text": "no F/U + advice อาการที่ต้องกลับมาพบแพทย์",
   "whole": true
  }
 ]
},
  prefill: {
 "tx": "Medication",
 "adv": "Advice แนะนำอย่างละเอียด",
 "fu": "F/U 2 wk ดูอาการ + advice อาการที่ต้องกลับมาพบก่อน"
},
  dx: [
 {
  "id": "dx-fx",
  "label": "กระดูกหัก",
  "text": "กระดูก{PT}{ST}หัก จากอุบัติเหตุ"
 },
 {
  "id": "dx-lig",
  "label": "เอ็นอักเสบ บาดเจ็บ",
  "text": "เอ็น{PT}{ST}อักเสบ บาดเจ็บ จากอุบัติเหตุ"
 },
 {
  "id": "dx-cont",
  "label": "ฟกช้ำ",
  "text": "ฟกช้ำที่{PT}{ST} จากอุบัติเหตุ"
 },
 {
  "id": "dx-lbp",
  "label": "กล้ามเนื้อหลังอักเสบ",
  "text": "กล้ามเนื้อหลังส่วนล่างอักเสบ"
 },
 {
  "id": "dx-mps",
  "label": "กล้ามเนื้อบ่าอักเสบ",
  "text": "กล้ามเนื้อบ่า{ST}อักเสบ"
 }
],
  cases: [
 {
  "id": "cont",
  "name": "ฟกช้ำ",
  "fill": {
   "hx": "อุบัติเหตุ ปวด บวม{PT}{ST}",
   "pe": "PE : tenderness and swelling {S} {P}",
   "film": "Film : no fracture seen",
   "imp": "Imp : contusion at {S} {P}",
   "adv": "Advice RICE + พัน EB + แนะนำอย่างละเอียด"
  },
  "dxText": "ฟกช้ำที่{PT}{ST} จากอุบัติเหตุ"
 },
 {
  "id": "sprain",
  "name": "ข้อแพลง/เอ็นบาดเจ็บ",
  "rest": 3,
  "fill": {
   "hx": "ปวด{PT}{ST}",
   "pe": "PE : tenderness at {S} {P} + limit full ROM due to pain",
   "film": "Film : no fracture seen",
   "imp": "Imp : {S} {P} sprain",
   "adv": "Advice RICE + พัน EB + แนะนำอย่างละเอียด"
  },
  "dxText": "เอ็น{PT}{ST}อักเสบ บาดเจ็บ จากอุบัติเหตุ"
 },
 {
  "id": "fx",
  "name": "กระดูกหัก (ไม่ผ่าตัด)",
  "rest": 15,
  "fill": {
   "hx": "อุบัติเหตุ ปวด{PT}{ST} ขยับไม่ได้",
   "pe": "PE : tenderness at {S} {P}, distal NV intact",
   "film": "Film : fracture ... {S} {P}",
   "imp": "Imp : Closed fracture ... {S} {P}",
   "tx": "Medication\non slab",
   "adv": "Advice RICE + การใช้งาน + แนะนำอย่างละเอียด",
   "fu": "F/U 2 wk ดูอาการ + film {S} {P} AP, lateral + advice อาการที่ต้องกลับมาพบก่อน"
  },
  "dxText": "กระดูก{PT}{ST}หัก จากอุบัติเหตุ"
 },
 {
  "id": "postop",
  "name": "หลังผ่าตัด F/U",
  "rest": 15,
  "op": true,
  "fill": {
   "hx": "Known case : Closed fracture ... {S} {P} S/P ORIF with ... วันนี้ แผลดี",
   "pe": "PE : good wound",
   "film": "Film : good alignment",
   "imp": "Imp : S/P ORIF {S} {P}",
   "adv": "Advice การใช้งาน + แนะนำอย่างละเอียด",
   "fu": "F/U 2 wk + film {S} {P} AP, lateral"
  },
  "dxText": "กระดูก{PT}{ST}หัก จากอุบัติเหตุ"
 },
 {
  "id": "lbp",
  "name": "ปวดหลัง",
  "noPart": true,
  "fill": {
   "hx": "ปวดหลัง ... เดือน ใช้งานแล้วปวด",
   "pe": "PE : tenderness at lower back, no neurological deficit, SLRT -ve both",
   "film": "Film : L-S spine : no spondylosis, no spondylolisthesis",
   "imp": "Imp : Low back pain (muscle origin)",
   "adv": "Advice exercise + ปรับพฤติกรรม + stretching exercise + แนะนำอย่างละเอียด",
   "fu": "F/U 3 mo ดูอาการ + advice อาการที่ต้องกลับมาพบก่อน"
  },
  "dxText": "กล้ามเนื้อหลังส่วนล่างอักเสบ"
 },
 {
  "id": "mps",
  "name": "คอบ่าไหล่ MPS",
  "part": "shoulder",
  "fill": {
   "hx": "ปวดคอบ่าไหล่ เป็นๆหายๆ",
   "pe": "PE : trigger point at {S} upper trapezius, pain on stretching, spurling -ve",
   "imp": "Imp : MPS {S} shoulder (myofascial pain syndrome)",
   "adv": "Advice stretching exercise + ปรับพฤติกรรม + แนะนำอย่างละเอียด"
  },
  "dxText": "กล้ามเนื้อบ่า{ST}อักเสบ"
 },
 {
  "id": "gang",
  "name": "Ganglion",
  "part": "wrist",
  "fill": {
   "hx": "ก้อนที่{PT} ... เดือน ยุบได้",
   "pe": "PE : mass at dorsal side of {S} {P}  cm, movable, no skin abnormality",
   "imp": "Imp : Ganglion cyst {S} {P}",
   "tx": "no medication",
   "adv": "Advice Prognosis ของโรค + ความเสี่ยงในอนาคต + แนวทางการรักษา",
   "fu": "no F/U + advice อาการที่ต้องกลับมาพบแพทย์"
  }
 },
 {
  "id": "trig",
  "name": "นิ้วล็อก ฉีดยา",
  "part": "hand",
  "fill": {
   "hx": "Trigger ... grade ... {S} hand",
   "imp": "Imp : Trigger ... {S} hand",
   "tx": "Injection ... with TA 10mg 1:1\nMedication",
   "adv": "Advice การใช้งาน + แนะนำอย่างละเอียด",
   "fu": "F/U 1 mo ดูอาการ + advice อาการที่ต้องกลับมาพบก่อน"
  }
 },
 {
  "id": "dq",
  "name": "ข้อมือ DQ",
  "part": "wrist",
  "fill": {
   "hx": "ปวดข้อมือ{ST} ... เดือน",
   "pe": "PE : tenderness at DQ area, Finkelstein +ve",
   "imp": "Imp : De Quervain {S} wrist",
   "tx": "Medication\nInjection {S} DQ with Triamcinolone 10mg 1:1",
   "adv": "Advice การใช้งาน + แนะนำอย่างละเอียด",
   "fu": "F/U 1 mo ดูอาการ + advice อาการที่ต้องกลับมาพบก่อน"
  }
 },
 {
  "id": "knee",
  "name": "เข่า OA",
  "part": "knee",
  "fill": {
   "hx": "ปวดเข่า{ST} ... เดินเยอะ",
   "pe": "PE : mild swelling and warmth, no redness",
   "film": "Film : OA both knees stage II",
   "imp": "Imp : OA {S} knee",
   "adv": "Advice stretching exercise + ปรับพฤติกรรม + ลดน้ำหนัก + แนะนำอย่างละเอียด",
   "fu": "F/U 1 mo ดูอาการ + advice อาการที่ต้องกลับมาพบก่อน"
  }
 }
]
 }
};
