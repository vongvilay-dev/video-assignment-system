export const SUPPORTED_LANGUAGES = [
  { code: "lo", label: "ລາວ", nativeName: "ພາສາລາວ" },
  { code: "th", label: "ໄທ", nativeName: "ภาษาไทย" },
  { code: "en", label: "English", nativeName: "English" },
  { code: "ko", label: "한국어", nativeName: "한국어" },
  { code: "zh", label: "中文", nativeName: "简体中文" },
  { code: "vi", label: "Tiếng Việt", nativeName: "Tiếng Việt" }
];

const STORAGE_KEY = "live_video_submission_lang_v1";

export const TRANSLATIONS = {
  lo: {
    pageTitle: "ລະບົບສົ່ງວິດີໂອຖ່າຍສົດ ແລະ ກວດຄະແນນ",
    navTitle: "📹 ລະບົບສົ່ງວິດີໂອຖ່າຍສົດ",
    navUser: "ສົ່ງງານ",
    navScores: "ກວດຄະແນນ",
    navAdmin: "ແອັດມິນ",
    langLabel: "ພາສາ:",

    blockedTitle: "⛔ ບໍ່ອະນຸຍາດໃຫ້ສົ່ງງານໃນອຸປະກອນ ຫຼື ບາວເຊີນີ້",
    blockedHelp:
      "ກະລຸນາເປີດລິ້ງນີ້ຜ່ານ <strong>ມືຖື ຫຼື ແທັບເລັດstrong> ໂດຍໃຊ້ <strong>Chrome, Safari, Edge, Firefox ຫຼື Samsung Internetstrong> (ຫ້າມເປີດຜ່ານບາວເຊີໃນແອັບ Facebook, Line, TikTok, Instagram, Zalo).",
    blockedDesktop:
      "ກວດພົບວ່າເຈົ້າກຳລັງໃຊ້ງານຜ່ານຄອມພິວເຕີ (PC/Laptop). ລະບົບອະນຸຍາດໃຫ້ສົ່ງງານສະເພາະມືຖື ແລະ ແທັບເລັດເທົ່ານັ້ນ.",
    blockedInApp:
      "ກວດພົບວ່າເຈົ້າເປີດຜ່ານບາວເຊີໃນແອັບພາຍນອກ (ເຊັ່ນ Facebook, Line, TikTok, Instagram, Zalo). ກະລຸນາເປີດໃນ Chrome ຫຼື Safari ໂດຍກົງ.",
    blockedBrowser:
      "ບາວເຊີທີ່ໃຊ້ຢູ່ບໍ່ໄດ້ຢູ່ໃນລາຍຊື່ບາວເຊີມາດຕະຖານທີ່ລະບົບຍອມຮັບ (Chrome, Safari, Edge, Firefox, Samsung Internet).",

    formHeading: "📤 ຟອມສົ່ງວິດີໂອງານ (ຖ່າຍສົດເທົ່ານັ້ນ)",
    rulesTitle: "ກົດການສົ່ງງານ:",
    ruleRoom: "ຊ່ອງ <strong>ຫ້ອງstrong> ຕ້ອງເປັນ <strong>ຕົວເລກເທົ່ານັ້ນstrong> (ເຊັ່ນ: 104, 105, 108).",
    ruleLiveOnly: "ຕ້ອງເປັນ <strong>ວິດີໂອຖ່າຍສົດຜ່ານກ້ອງເທົ່ານັ້ນstrong> (ບໍ່ສາມາດເລືອກໄຟລ໌ເກົ່າຈາກເຄື່ອງໄດ້).",
    ruleMaxDuration: "ຖ່າຍໄດ້ຍາວສຸດ <strong>2 ນາທີ (02:00)strong> ຕໍ່ 1 ຄັ້ງ.",
    ruleWeeklyQuota: "<strong>1 ຫ້ອງ ສົ່ງໄດ້ 1 ຄັ້ງຕໍ່ອາທິດstrong> ນອກຈາກໄດ້ຮັບສິດເພີ່ມຈາກແອັດມິນ.",
    ruleDevice: "ອະນຸຍາດສະເພາະ <strong>ມືຖື / ແທັບເລັດstrong> ຜ່ານ <strong>ບາວເຊີມາດຕະຖານstrong>.",

    roomLabel: "ເລກຫ້ອງ (ຕົວເລກເທົ່ານັ້ນ):",
    roomPlaceholder: "ຕົວຢ່າງ: 105",
    taskTitleLabel: "ຫົວຂໍ້ງານ / ລາຍລະອຽດ:",
    taskTitlePlaceholder: "ຕົວຢ່າງ: ວິດີໂອອະນາໄມປະຈຳອາທິດ",
    videoLabel: "ວິດີໂອຖ່າຍສົດ (ຍາວສຸດ 2 ນາທີ):",
    btnOpenCamera: "🎥 ຖ່າຍວິດີໂອ",
    attachedLabel: "✅ ແນບວິດີໂອຖ່າຍສົດແລ້ວ",
    btnRetakeAttached: "🔄 ຖ່າຍໃໝ່",
    btnDeleteAttached: "🗑 ລົບວິດີໂອ",
    btnSubmit: "ສົ່ງວິດີໂອຖ່າຍສົດ",
    btnSubmitting: "⏳ ກຳລັງອັບໂຫຼດວິດີໂອຖ່າຍສົດ ກະລຸນາລໍຖ້າ...",

    camLiveBadge: "● ກຳລັງຖ່າຍສົດ",
    camBack: "ກ້ອງຫຼັງ",
    camFront: "ກ້ອງໜ້າ",
    btnSwitchCamera: "🔄 ສະຫຼັບກ້ອງ",
    btnCloseCamera: "✕ ປິດ",
    btnStartRec: "🎥 ເລີ່ມຖ່າຍສົດ (ສຸດ 2 ນາທີ)",
    btnStopRec: "⏹ ຢຸດຖ່າຍ",
    btnRetake: "🔄 ຖ່າຍໃໝ່",
    btnUseVideo: "✅ ໃຊ້ວິດີໂອນີ້",
    camFallbackAlert: "⚠️ ບໍ່ສາມາດເປີດກ້ອງໃນໜ້າຕ່າງນີ້ໄດ້ ລະບົບໄດ້ເປີດຊ່ອງຖ່າຍວິດີໂອສຳຮອງໃຫ້ແລ້ວ.",
    camPermissionError: "❌ ບໍ່ສາມາດເຂົ້າເຖິງກ້ອງໄດ້ ກະລຸນາອະນຸຍາດສິດກ້ອງໃນບາວເຊີ.",
    camSwitchError: "ບໍ່ສາມາດສະຫຼັບກ້ອງໄດ້ໃນອຸປະກອນນີ້",

    errDigitsOnly: "❌ ຫ້ອງຕ້ອງເປັນຕົວເລກເທົ່ານັ້ນ (0-9)!",
    warnDigitsOnly: "⚠️ ຫ້ອງຕ້ອງເປັນຕົວເລກເທົ່ານັ້ນ (0-9)",
    errNeedRecord: '❌ ກະລຸນາກົດປຸ່ມ "ຖ່າຍວິດີໂອ" ແລ້ວຖ່າຍສົດ ແລະ ກົດ "ໃຊ້ວິດີໂອນີ້" ກ່ອນສົ່ງ.',
    errNeedFallbackVideo: "❌ ກະລຸນາຖ່າຍວິດີໂອສົດຜ່ານກ້ອງກ່ອນ.",
    errFileTooLarge: "❌ ໄຟລ໌ວິດີໂອໃຫຍ່ເກີນ 15MB! ກະລຸນາຖ່າຍໃຫ້ສັ້ນລົງ.",
    errServerConnect: "❌ ບໍ່ສາມາດເຊື່ອມຕໍ່ Server ໄດ້",
    errReadFile: "ອ່ານໄຟລ໌ວິດີໂອບໍ່ສຳເລັດ",

    scoreHeading: "📊 ກວດເບິ່ງຄະແນນ (ທຸກອາທິດ / ທຸກເດືອນ / ທຸກປີ)",
    checkRoomLabel: "ປ້ອນເລກຫ້ອງຂອງເຈົ້າ (ຕົວເລກ):",
    btnCheckScores: "🔍 ກວດເບິ່ງຄະແນນ",
    btnCheckingScores: "ກຳລັງຄົ້ນຫາ...",
    btnPeriodWeek: "ສະຫຼຸບທຸກອາທິດ",
    btnPeriodMonth: "ສະຫຼຸບທຸກເດືອນ",
    btnPeriodYear: "ສະຫຼຸບທຸກປີ",
    selectPeriodLabel: "ເລືອກຊ່ວງເວລາ:",
    optionAll: "ທັງໝົດ",
    noScoreHistory: "ຍັງບໍ່ມີປະຫວັດການສົ່ງງານ ແລະ ຄະແນນຂອງຫ້ອງ",
    errFetchScores: "❌ ບໍ່ສາມາດດຶງຂໍ້ມູນຄະແນນໄດ້",

    periodWeekPrefix: "ອາທິດ",
    periodMonthPrefix: "ເດືອນ",
    periodYearPrefix: "ປີ",
    unspecifiedWeek: "ບໍ່ລະບຸອາທິດ",
    unspecifiedMonth: "ບໍ່ລະບຸເດືອນ",
    unspecifiedYear: "ບໍ່ລະບຸປີ",
    summarySubmittedTimes: "ສົ່ງແລ້ວ:",
    summaryTimesUnit: "ຄັ້ງ",
    summaryTotalScore: "ຄະແນນລວມ:",
    summaryAvgScore: "ສະເລ່ຍ:",

    thWeek: "ອາທິດ",
    thMonth: "ເດືອນ",
    thYear: "ປີ",
    thTimestamp: "ວັນທີ/ເວລາ",
    thRoom: "ເລກຫ້ອງ",
    thTaskTitle: "ຫົວຂໍ້ງານ",
    thVideo: "ວິດີໂອ",
    thStatus: "ສະຖານະ",
    thScore: "ຄະແນນ",
    thRemark: "ໝາຍເຫດ",
    thActions: "ຈັດການ / ສິດ / ລົບ",

    statusChecked: "ກວດແລ້ວ",
    statusWaiting: "ລໍຖ້າກວດ",
    watchVideo: "▶ ເບິ່ງວິດີໂອ",

    adminLoginHeading: "🔐 ເຂົ້າສູ່ລະບົບແອັດມິນ",
    adminPassLabel: "ລະຫັດຜ່ານແອັດມິນ:",
    adminPassPlaceholder: "ປ້ອນລະຫັດຜ່ານ...",
    btnLogin: "ເຂົ້າສູ່ລະບົບ",
    errWrongPass: "❌ ລະຫັດຜ່ານແອັດມິນບໍ່ຖືກຕ້ອງ!",

    adminDashHeading: "📋 ສະຫຼຸບລາຍອາທິດ ແລະ ລາຍການສົ່ງວິດີໂອ",
    btnReload: "🔄 ໂຫຼດໃໝ່",
    btnLogout: "ອອກຈາກລະບົບ",
    selectWeekLabel: "ເລືອກອາທິດ:",
    allWeeksOption: "ທຸກອາທິດ",
    itemsUnit: "ລາຍການ",
    loadingData: "ກຳລັງໂຫຼດຂໍ້ມູນ...",
    errLoadData: "❌ ໂຫຼດຂໍ້ມູນລົ້ມເຫຼວ",
    roomsUnit: "ຫ້ອງ",
    checkedLabel: "ກວດແລ້ວ:",
    avgScoreLabel: "ຄະແນນສະເລ່ຍ:",
    scorePlaceholder: "0-10",
    remarkPlaceholder: "ຄຳເຫັນ...",
    btnSave: "ບັນທຶກ",
    btnGranted: "✓ ໃຫ້ສິດແລ້ວ",
    btnGrantExtra: "+ ອະນຸມັດສົ່ງເພີ່ມ",
    btnDeleteItem: "🗑 ລົບລາຍການ",
    alertSaveSuccess: "✅ ບັນທຶກຄະແນນສຳເລັດ!",
    errGrantFail: "❌ ອະນຸມັດສິດບໍ່ສຳເລັດ",
    confirmDeletePrefix: "ຢືນຢັນລົບລາຍງານຂອງຫ້ອງ",
    confirmDeleteSuffix: "ບໍ່? (ຈະລົບທັງໃນ Sheet ແລະ ຍ້າຍໄຟລ໌ວິດີໂອໄປ Trash)",
    errDeleteFail: "❌ ລົບລາຍການບໍ່ສຳເລັດ"
  },

  th: {
    pageTitle: "ระบบส่งวิดีโอถ่ายทอดสดและตรวจคะแนน",
    navTitle: "📹 ระบบส่งวิดีโอถ่ายทอดสด",
    navUser: "ส่งงาน",
    navScores: "ตรวจคะแนน",
    navAdmin: "แอดมิน",
    langLabel: "ภาษา:",

    blockedTitle: "⛔ ไม่อนุญาตให้ส่งงานในอุปกรณ์หรือเบราว์เซอร์นี้",
    blockedHelp:
      "กรุณาเปิดลิงก์นี้ผ่าน <strong>มือถือหรือแท็บเล็ตstrong> โดยใช้ <strong>Chrome, Safari, Edge, Firefox หรือ Samsung Internetstrong> (ห้ามเปิดผ่านเบราว์เซอร์ในแอป Facebook, Line, TikTok, Instagram, Zalo)",
    blockedDesktop:
      "ตรวจพบว่าคุณกำลังใช้งานผ่านคอมพิวเตอร์ (PC/Laptop) ระบบอนุญาตให้ส่งงานเฉพาะมือถือและแท็บเล็ตเท่านั้น",
    blockedInApp:
      "ตรวจพบว่าคุณเปิดผ่านเบราว์เซอร์ในแอปภายนอก (เช่น Facebook, Line, TikTok, Instagram, Zalo) กรุณาเปิดใน Chrome หรือ Safari โดยตรง",
    blockedBrowser:
      "เบราว์เซอร์ที่ใช้อยู่ไม่ได้อยู่ในรายการเบราว์เซอร์มาตรฐานที่ระบบรองรับ (Chrome, Safari, Edge, Firefox, Samsung Internet)",

    formHeading: "📤 แบบฟอร์มส่งวิดีโองาน (ถ่ายทอดสดเท่านั้น)",
    rulesTitle: "กติกาการส่งงาน:",
    ruleRoom: "ช่อง <strong>ห้องstrong> ต้องเป็น <strong>ตัวเลขเท่านั้นstrong> (เช่น 104, 105, 108)",
    ruleLiveOnly: "ต้องเป็น <strong>วิดีโอถ่ายทอดสดผ่านกล้องเท่านั้นstrong> (ไม่สามารถเลือกไฟล์เก่าจากเครื่องได้)",
    ruleMaxDuration: "ถ่ายได้ยาวสูงสุด <strong>2 นาที (02:00)strong> ต่อ 1 ครั้ง",
    ruleWeeklyQuota: "<strong>1 ห้อง ส่งได้ 1 ครั้งต่อสัปดาห์strong> ยกเว้นได้รับสิทธิ์เพิ่มเติมจากแอดมิน",
    ruleDevice: "อนุญาตเฉพาะ <strong>มือถือ / แท็บเล็ตstrong> ผ่าน <strong>เบราว์เซอร์มาตรฐานstrong>",

    roomLabel: "เลขห้อง (ตัวเลขเท่านั้น):",
    roomPlaceholder: "ตัวอย่าง: 105",
    taskTitleLabel: "หัวข้องาน / รายละเอียด:",
    taskTitlePlaceholder: "ตัวอย่าง: วิดีโอทำความสะอาดประจำสัปดาห์",
    videoLabel: "วิดีโอถ่ายทอดสด (ยาวสูงสุด 2 นาที):",
    btnOpenCamera: "🎥 ถ่ายวิดีโอ",
    attachedLabel: "✅ แนบวิดีโอถ่ายทอดสดแล้ว",
    btnRetakeAttached: "🔄 ถ่ายใหม่",
    btnDeleteAttached: "🗑 ลบวิดีโอ",
    btnSubmit: "ส่งวิดีโอถ่ายทอดสด",
    btnSubmitting: "⏳ กำลังอัปโหลดวิดีโอถ่ายทอดสด กรุณารอสักครู่...",

    camLiveBadge: "● กำลังถ่ายทอดสด",
    camBack: "กล้องหลัง",
    camFront: "กล้องหน้า",
    btnSwitchCamera: "🔄 สลับกล้อง",
    btnCloseCamera: "✕ ปิด",
    btnStartRec: "🎥 เริ่มถ่ายสด (สูงสุด 2 นาที)",
    btnStopRec: "⏹ หยุดถ่าย",
    btnRetake: "🔄 ถ่ายใหม่",
    btnUseVideo: "✅ ใช้วิดีโอนี้",
    camFallbackAlert: "⚠️ ไม่สามารถเปิดกล้องในหน้าต่างนี้ได้ ระบบได้เปิดช่องถ่ายวิดีโอสำรองให้แล้ว",
    camPermissionError: "❌ ไม่สามารถเข้าถึงกล้องได้ กรุณาอนุญาตสิทธิ์กล้องในเบราว์เซอร์",
    camSwitchError: "ไม่สามารถสลับกล้องได้ในอุปกรณ์นี้",

    errDigitsOnly: "❌ ห้องต้องเป็นตัวเลขเท่านั้น (0-9)!",
    warnDigitsOnly: "⚠️ ห้องต้องเป็นตัวเลขเท่านั้น (0-9)",
    errNeedRecord: '❌ กรุณากดปุ่ม "ถ่ายวิดีโอ" แล้วถ่ายสดและกด "ใช้วิดีโอนี้" ก่อนส่ง',
    errNeedFallbackVideo: "❌ กรุณาถ่ายวิดีโอสดผ่านกล้องก่อน",
    errFileTooLarge: "❌ ไฟล์วิดีโอใหญ่เกิน 15MB! กรุณาถ่ายให้สั้นลง",
    errServerConnect: "❌ ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้",
    errReadFile: "อ่านไฟล์วิดีโอไม่สำเร็จ",

    scoreHeading: "📊 ตรวจสอบคะแนน (ทุกสัปดาห์ / ทุกเดือน / ทุกปี)",
    checkRoomLabel: "กรอกเลขห้องของคุณ (ตัวเลข):",
    btnCheckScores: "🔍 ตรวจสอบคะแนน",
    btnCheckingScores: "กำลังค้นหา...",
    btnPeriodWeek: "สรุปรายสัปดาห์",
    btnPeriodMonth: "สรุปรายเดือน",
    btnPeriodYear: "สรุปรายปี",
    selectPeriodLabel: "เลือกช่วงเวลา:",
    optionAll: "ทั้งหมด",
    noScoreHistory: "ยังไม่มีประวัติการส่งงานและคะแนนของห้อง",
    errFetchScores: "❌ ไม่สามารถดึงข้อมูลคะแนนได้",

    periodWeekPrefix: "สัปดาห์",
    periodMonthPrefix: "เดือน",
    periodYearPrefix: "ปี",
    unspecifiedWeek: "ไม่ระบุสัปดาห์",
    unspecifiedMonth: "ไม่ระบุเดือน",
    unspecifiedYear: "ไม่ระบุปี",
    summarySubmittedTimes: "ส่งแล้ว:",
    summaryTimesUnit: "ครั้ง",
    summaryTotalScore: "คะแนนรวม:",
    summaryAvgScore: "เฉลี่ย:",

    thWeek: "สัปดาห์",
    thMonth: "เดือน",
    thYear: "ปี",
    thTimestamp: "วัน/เวลา",
    thRoom: "เลขห้อง",
    thTaskTitle: "หัวข้องาน",
    thVideo: "วิดีโอ",
    thStatus: "สถานะ",
    thScore: "คะแนน",
    thRemark: "หมายเหตุ",
    thActions: "จัดการ / สิทธิ์ / ลบ",

    statusChecked: "ตรวจแล้ว",
    statusWaiting: "รอตรวจ",
    watchVideo: "▶ ดูวิดีโอ",

    adminLoginHeading: "🔐 เข้าสู่ระบบแอดมิน",
    adminPassLabel: "รหัสผ่านแอดมิน:",
    adminPassPlaceholder: "กรอกรหัสผ่าน...",
    btnLogin: "เข้าสู่ระบบ",
    errWrongPass: "❌ รหัสผ่านแอดมินไม่ถูกต้อง!",

    adminDashHeading: "📋 สรุปรายสัปดาห์และรายการส่งวิดีโอ",
    btnReload: "🔄 โหลดใหม่",
    btnLogout: "ออกจากระบบ",
    selectWeekLabel: "เลือกสัปดาห์:",
    allWeeksOption: "ทุกสัปดาห์",
    itemsUnit: "รายการ",
    loadingData: "กำลังโหลดข้อมูล...",
    errLoadData: "❌ โหลดข้อมูลล้มเหลว",
    roomsUnit: "ห้อง",
    checkedLabel: "ตรวจแล้ว:",
    avgScoreLabel: "คะแนนเฉลี่ย:",
    scorePlaceholder: "0-10",
    remarkPlaceholder: "ความคิดเห็น...",
    btnSave: "บันทึก",
    btnGranted: "✓ ให้สิทธิ์แล้ว",
    btnGrantExtra: "+ อนุมัติส่งเพิ่ม",
    btnDeleteItem: "🗑 ลบรายการ",
    alertSaveSuccess: "✅ บันทึกคะแนนสำเร็จ!",
    errGrantFail: "❌ อนุมัติสิทธิ์ไม่สำเร็จ",
    confirmDeletePrefix: "ยืนยันลบรายงานของห้อง",
    confirmDeleteSuffix: "หรือไม่? (จะลบทั้งใน Sheet และย้ายไฟล์วิดีโอไปถังขยะ)",
    errDeleteFail: "❌ ลบรายการไม่สำเร็จ"
  },

  en: {
    pageTitle: "Live Video Submission & Grading System",
    navTitle: "📹 Live Video Submission",
    navUser: "Submit",
    navScores: "Check Scores",
    navAdmin: "Admin",
    langLabel: "Language:",

    blockedTitle: "⛔ Submission Not Allowed on This Device or Browser",
    blockedHelp:
      "Please open this link on a <strong>mobile phone or tabletstrong> using <strong>Chrome, Safari, Edge, Firefox, or Samsung Internetstrong> (do not open inside in-app browsers such as Facebook, Line, TikTok, Instagram, or Zalo).",
    blockedDesktop:
      "Detected access from a computer (PC/Laptop). Submissions are allowed on mobile phones and tablets only.",
    blockedInApp:
      "Detected an in-app browser (such as Facebook, Line, TikTok, Instagram, or Zalo). Please open directly in Chrome or Safari.",
    blockedBrowser:
      "Your current browser is not on the list of supported standard browsers (Chrome, Safari, Edge, Firefox, Samsung Internet).",

    formHeading: "📤 Live Video Submission Form (Live Camera Only)",
    rulesTitle: "Submission Rules:",
    ruleRoom: "The <strong>Roomstrong> field must contain <strong>digits onlystrong> (e.g., 104, 105, 108).",
    ruleLiveOnly: "Must be a <strong>live camera recordingstrong> (selecting existing files from storage is not allowed).",
    ruleMaxDuration: "Maximum recording length is <strong>2 minutes (02:00)strong> per attempt.",
    ruleWeeklyQuota: "<strong>1 room can submit once per weekstrong> unless granted extra permission by an admin.",
    ruleDevice: "Allowed only on <strong>mobile / tabletstrong> via a <strong>standard browserstrong>.",

    roomLabel: "Room Number (Digits Only):",
    roomPlaceholder: "Example: 105",
    taskTitleLabel: "Task Title / Description:",
    taskTitlePlaceholder: "Example: Weekly cleaning video",
    videoLabel: "Live Video (Max 2 minutes):",
    btnOpenCamera: "🎥 Record Video",
    attachedLabel: "✅ Live video attached",
    btnRetakeAttached: "🔄 Retake",
    btnDeleteAttached: "🗑 Remove Video",
    btnSubmit: "Submit Live Video",
    btnSubmitting: "⏳ Uploading live video, please wait...",

    camLiveBadge: "● LIVE RECORDING",
    camBack: "Rear Camera",
    camFront: "Front Camera",
    btnSwitchCamera: "🔄 Switch Camera",
    btnCloseCamera: "✕ Close",
    btnStartRec: "🎥 Start Live Recording (Max 2 min)",
    btnStopRec: "⏹ Stop",
    btnRetake: "🔄 Retake",
    btnUseVideo: "✅ Use This Video",
    camFallbackAlert: "⚠️ Unable to open the camera in this window. A fallback camera input has been opened.",
    camPermissionError: "❌ Unable to access the camera. Please allow camera permission in your browser.",
    camSwitchError: "Unable to switch camera on this device",

    errDigitsOnly: "❌ Room number must contain digits only (0-9)!",
    warnDigitsOnly: "⚠️ Room number must contain digits only (0-9)",
    errNeedRecord: '❌ Please tap "Record Video", record live, and tap "Use This Video" before submitting.',
    errNeedFallbackVideo: "❌ Please record a live video using the camera first.",
    errFileTooLarge: "❌ Video file exceeds 15MB! Please record a shorter video.",
    errServerConnect: "❌ Unable to connect to the server",
    errReadFile: "Failed to read video file",

    scoreHeading: "📊 Check Scores (Weekly / Monthly / Yearly)",
    checkRoomLabel: "Enter your room number (digits):",
    btnCheckScores: "🔍 Check Scores",
    btnCheckingScores: "Searching...",
    btnPeriodWeek: "Weekly Summary",
    btnPeriodMonth: "Monthly Summary",
    btnPeriodYear: "Yearly Summary",
    selectPeriodLabel: "Select period:",
    optionAll: "All",
    noScoreHistory: "No submission or score history found for room",
    errFetchScores: "❌ Unable to fetch score data",

    periodWeekPrefix: "Week",
    periodMonthPrefix: "Month",
    periodYearPrefix: "Year",
    unspecifiedWeek: "Unspecified Week",
    unspecifiedMonth: "Unspecified Month",
    unspecifiedYear: "Unspecified Year",
    summarySubmittedTimes: "Submitted:",
    summaryTimesUnit: "times",
    summaryTotalScore: "Total Score:",
    summaryAvgScore: "Average:",

    thWeek: "Week",
    thMonth: "Month",
    thYear: "Year",
    thTimestamp: "Date/Time",
    thRoom: "Room",
    thTaskTitle: "Task Title",
    thVideo: "Video",
    thStatus: "Status",
    thScore: "Score",
    thRemark: "Remark",
    thActions: "Manage / Quota / Delete",

    statusChecked: "Graded",
    statusWaiting: "Pending",
    watchVideo: "▶ Watch Video",

    adminLoginHeading: "🔐 Admin Login",
    adminPassLabel: "Admin Password:",
    adminPassPlaceholder: "Enter password...",
    btnLogin: "Sign In",
    errWrongPass: "❌ Invalid admin password!",

    adminDashHeading: "📋 Weekly Summary & Video Submissions",
    btnReload: "🔄 Reload",
    btnLogout: "Sign Out",
    selectWeekLabel: "Select Week:",
    allWeeksOption: "All Weeks",
    itemsUnit: "items",
    loadingData: "Loading data...",
    errLoadData: "❌ Failed to load data",
    roomsUnit: "rooms",
    checkedLabel: "Graded:",
    avgScoreLabel: "Avg Score:",
    scorePlaceholder: "0-10",
    remarkPlaceholder: "Comment...",
    btnSave: "Save",
    btnGranted: "✓ Granted",
    btnGrantExtra: "+ Allow Extra Submit",
    btnDeleteItem: "🗑 Delete",
    alertSaveSuccess: "✅ Score saved successfully!",
    errGrantFail: "❌ Failed to grant extra submission",
    confirmDeletePrefix: "Confirm deleting submission for room",
    confirmDeleteSuffix: "? (Will delete from Sheet and move video file to Trash)",
    errDeleteFail: "❌ Failed to delete item"
  },

  ko: {
    pageTitle: "실시간 영상 제출 및 채점 시스템",
    navTitle: "📹 실시간 영상 제출",
    navUser: "제출하기",
    navScores: "점수 확인",
    navAdmin: "관리자",
    langLabel: "언어:",

    blockedTitle: "⛔ 이 기기 또는 브라우저에서는 제출이 허용되지 않습니다",
    blockedHelp:
      "<strong>Chrome, Safari, Edge, Firefox 또는 Samsung Internetstrong>을 사용하여 <strong>휴대폰 또는 태블릿strong>에서 이 링크를 열어 주세요 (Facebook, Line, TikTok, Instagram, Zalo 등 앱 내 브라우저 사용 금지).",
    blockedDesktop:
      "컴퓨터(PC/Laptop)에서 접속한 것이 감지되었습니다. 제출은 휴대폰 및 태블릿에서만 가능합니다.",
    blockedInApp:
      "외부 앱 내 브라우저(Facebook, Line, TikTok, Instagram, Zalo 등) 접속이 감지되었습니다. Chrome 또는 Safari에서 직접 열어 주세요.",
    blockedBrowser:
      "현재 사용 중인 브라우저는 지원되는 표준 브라우저 목록(Chrome, Safari, Edge, Firefox, Samsung Internet)에 없습니다.",

    formHeading: "📤 실시간 영상 제출 양식 (실시간 촬영 전용)",
    rulesTitle: "제출 규칙:",
    ruleRoom: "<strong>호실strong> 입력란은 <strong>숫자만strong> 입력해야 합니다 (예: 104, 105, 108).",
    ruleLiveOnly: "반드시 <strong>카메라로 실시간 촬영한 영상strong>이어야 합니다 (저장된 기존 파일 선택 불가).",
    ruleMaxDuration: "1회 최대 촬영 길이는 <strong>2분(02:00)strong>입니다.",
    ruleWeeklyQuota: "관리자 추가 권한이 없는 한 <strong>1개 호실당 주 1회strong> 제출할 수 있습니다.",
    ruleDevice: "<strong>표준 브라우저strong>를 통한 <strong>휴대폰 / 태블릿strong>에서만 허용됩니다.",

    roomLabel: "호실 번호 (숫자만):",
    roomPlaceholder: "예시: 105",
    taskTitleLabel: "과제 제목 / 상세 내용:",
    taskTitlePlaceholder: "예시: 주간 청소 영상",
    videoLabel: "실시간 영상 (최대 2분):",
    btnOpenCamera: "🎥 영상 촬영",
    attachedLabel: "✅ 실시간 영상이 첨부되었습니다",
    btnRetakeAttached: "🔄 다시 촬영",
    btnDeleteAttached: "🗑 영상 삭제",
    btnSubmit: "실시간 영상 제출",
    btnSubmitting: "⏳ 실시간 영상 업로드 중입니다. 잠시만 기다려 주세요...",

    camLiveBadge: "● 실시간 촬영 중",
    camBack: "후면 카메라",
    camFront: "전면 카메라",
    btnSwitchCamera: "🔄 카메라 전환",
    btnCloseCamera: "✕ 닫기",
    btnStartRec: "🎥 촬영 시작 (최대 2분)",
    btnStopRec: "⏹ 촬영 중지",
    btnRetake: "🔄 다시 촬영",
    btnUseVideo: "✅ 이 영상 사용",
    camFallbackAlert: "⚠️ 이 창에서 카메라를 열 수 없어 대체 카메라 촬영 입력란을 열었습니다.",
    camPermissionError: "❌ 카메라에 접근할 수 없습니다. 브라우저에서 카메라 권한을 허용해 주세요.",
    camSwitchError: "이 기기에서는 카메라를 전환할 수 없습니다",

    errDigitsOnly: "❌ 호실 번호는 숫자만 입력해야 합니다 (0-9)!",
    warnDigitsOnly: "⚠️ 호실 번호는 숫자만 입력해야 합니다 (0-9)",
    errNeedRecord: '❌ 제출하기 전에 "영상 촬영"을 눌러 촬영한 뒤 "이 영상 사용"을 눌러 주세요.',
    errNeedFallbackVideo: "❌ 먼저 카메라로 실시간 영상을 촬영해 주세요.",
    errFileTooLarge: "❌ 영상 파일이 15MB를 초과합니다! 더 짧게 촬영해 주세요.",
    errServerConnect: "❌ 서버에 연결할 수 없습니다",
    errReadFile: "영상 파일을 읽지 못했습니다",

    scoreHeading: "📊 점수 확인 (주간 / 월간 / 연간)",
    checkRoomLabel: "호실 번호를 입력하세요 (숫자):",
    btnCheckScores: "🔍 점수 확인",
    btnCheckingScores: "검색 중...",
    btnPeriodWeek: "주간 요약",
    btnPeriodMonth: "월간 요약",
    btnPeriodYear: "연간 요약",
    selectPeriodLabel: "기간 선택:",
    optionAll: "전체",
    noScoreHistory: "해당 호실의 제출 및 점수 내역이 없습니다:",
    errFetchScores: "❌ 점수 데이터를 불러올 수 없습니다",

    periodWeekPrefix: "주차",
    periodMonthPrefix: "월",
    periodYearPrefix: "년",
    unspecifiedWeek: "주차 미지정",
    unspecifiedMonth: "월 미지정",
    unspecifiedYear: "연도 미지정",
    summarySubmittedTimes: "제출 횟수:",
    summaryTimesUnit: "회",
    summaryTotalScore: "총점:",
    summaryAvgScore: "평균:",

    thWeek: "주차",
    thMonth: "월",
    thYear: "년",
    thTimestamp: "날짜/시간",
    thRoom: "호실",
    thTaskTitle: "과제 제목",
    thVideo: "영상",
    thStatus: "상태",
    thScore: "점수",
    thRemark: "비고",
    thActions: "관리 / 권한 / 삭제",

    statusChecked: "채점 완료",
    statusWaiting: "채점 대기",
    watchVideo: "▶ 영상 보기",

    adminLoginHeading: "🔐 관리자 로그인",
    adminPassLabel: "관리자 비밀번호:",
    adminPassPlaceholder: "비밀번호를 입력하세요...",
    btnLogin: "로그인",
    errWrongPass: "❌ 관리자 비밀번호가 올바르지 않습니다!",

    adminDashHeading: "📋 주간 요약 및 영상 제출 목록",
    btnReload: "🔄 새로고침",
    btnLogout: "로그아웃",
    selectWeekLabel: "주차 선택:",
    allWeeksOption: "전체 주차",
    itemsUnit: "건",
    loadingData: "데이터를 불러오는 중...",
    errLoadData: "❌ 데이터 불러오기 실패",
    roomsUnit: "개 호실",
    checkedLabel: "채점 완료:",
    avgScoreLabel: "평균 점수:",
    scorePlaceholder: "0-10",
    remarkPlaceholder: "의견...",
    btnSave: "저장",
    btnGranted: "✓ 권한 부여됨",
    btnGrantExtra: "+ 추가 제출 승인",
    btnDeleteItem: "🗑 항목 삭제",
    alertSaveSuccess: "✅ 점수가 저장되었습니다!",
    errGrantFail: "❌ 추가 제출 승인 실패",
    confirmDeletePrefix: "다음 호실의 제출 내역을 삭제하시겠습니까:",
    confirmDeleteSuffix: "? (Sheet에서 삭제되고 영상 파일이 휴지통으로 이동합니다)",
    errDeleteFail: "❌ 항목 삭제 실패"
  },

  zh: {
    pageTitle: "实时视频提交与评分系统",
    navTitle: "📹 实时视频提交",
    navUser: "提交作业",
    navScores: "查询成绩",
    navAdmin: "管理员",
    langLabel: "语言：",

    blockedTitle: "⛔ 当前设备或浏览器不允许提交",
    blockedHelp:
      "请使用<strong>手机或平板电脑strong>，并通过 <strong>Chrome、Safari、Edge、Firefox 或 Samsung Internetstrong> 打开此链接（请勿在 Facebook、Line、TikTok、Instagram、Zalo 等应用内置浏览器中打开）。",
    blockedDesktop:
      "检测到您正在使用电脑（PC/Laptop）访问。系统仅允许通过手机和平板电脑提交。",
    blockedInApp:
      "检测到您正在使用外部应用内置浏览器（如 Facebook、Line、TikTok、Instagram、Zalo）。请直接在 Chrome 或 Safari 中打开。",
    blockedBrowser:
      "您当前使用的浏览器不在系统支持的常规浏览器列表中（Chrome、Safari、Edge、Firefox、Samsung Internet）。",

    formHeading: "📤 实时视频提交表单（仅限现场拍摄）",
    rulesTitle: "提交规则：",
    ruleRoom: "<strong>房间号strong>栏必须为<strong>纯数字strong>（例如：104、105、108）。",
    ruleLiveOnly: "必须是<strong>通过摄像头实时拍摄的视频strong>（无法从设备选择已有文件）。",
    ruleMaxDuration: "单次最长录制时间为 <strong>2 分钟（02:00）strong>。",
    ruleWeeklyQuota: "除非获得管理员额外授权，否则<strong>每个房间每周可提交 1 次strong>。",
    ruleDevice: "仅允许通过<strong>常规浏览器strong>在<strong>手机 / 平板电脑strong>上提交。",

    roomLabel: "房间号（仅限数字）：",
    roomPlaceholder: "例如：105",
    taskTitleLabel: "任务标题 / 说明：",
    taskTitlePlaceholder: "例如：每周清洁视频",
    videoLabel: "实时视频（最长 2 分钟）：",
    btnOpenCamera: "🎥 拍摄视频",
    attachedLabel: "✅ 已附加实时视频",
    btnRetakeAttached: "🔄 重拍",
    btnDeleteAttached: "🗑 删除视频",
    btnSubmit: "提交实时视频",
    btnSubmitting: "⏳ 正在上传实时视频，请稍候...",

    camLiveBadge: "● 正在拍摄",
    camBack: "后置摄像头",
    camFront: "前置摄像头",
    btnSwitchCamera: "🔄 切换摄像头",
    btnCloseCamera: "✕ 关闭",
    btnStartRec: "🎥 开始拍摄（最长 2 分钟）",
    btnStopRec: "⏹ 停止拍摄",
    btnRetake: "🔄 重拍",
    btnUseVideo: "✅ 使用此视频",
    camFallbackAlert: "⚠️ 无法在此窗口打开摄像头，已为您打开备用视频拍摄框。",
    camPermissionError: "❌ 无法访问摄像头，请在浏览器中授予摄像头权限。",
    camSwitchError: "此设备无法切换摄像头",

    errDigitsOnly: "❌ 房间号必须为纯数字（0-9）！",
    warnDigitsOnly: "⚠️ 房间号必须为纯数字（0-9）",
    errNeedRecord: '❌ 提交前请先点击“拍摄视频”进行录制，然后点击“使用此视频”。',
    errNeedFallbackVideo: "❌ 请先通过摄像头拍摄实时视频。",
    errFileTooLarge: "❌ 视频文件超过 15MB！请缩短录制时长。",
    errServerConnect: "❌ 无法连接服务器",
    errReadFile: "读取视频文件失败",

    scoreHeading: "📊 查询成绩（每周 / 每月 / 每年）",
    checkRoomLabel: "输入您的房间号（数字）：",
    btnCheckScores: "🔍 查询成绩",
    btnCheckingScores: "正在查询...",
    btnPeriodWeek: "每周汇总",
    btnPeriodMonth: "每月汇总",
    btnPeriodYear: "每年汇总",
    selectPeriodLabel: "选择时间段：",
    optionAll: "全部",
    noScoreHistory: "暂无该房间的提交与成绩记录：",
    errFetchScores: "❌ 无法获取成绩数据",

    periodWeekPrefix: "第几周",
    periodMonthPrefix: "月份",
    periodYearPrefix: "年份",
    unspecifiedWeek: "未指定周次",
    unspecifiedMonth: "未指定月份",
    unspecifiedYear: "未指定年份",
    summarySubmittedTimes: "已提交：",
    summaryTimesUnit: "次",
    summaryTotalScore: "总分：",
    summaryAvgScore: "平均分：",

    thWeek: "周次",
    thMonth: "月份",
    thYear: "年份",
    thTimestamp: "日期/时间",
    thRoom: "房间号",
    thTaskTitle: "任务标题",
    thVideo: "视频",
    thStatus: "状态",
    thScore: "成绩",
    thRemark: "备注",
    thActions: "管理 / 权限 / 删除",

    statusChecked: "已批改",
    statusWaiting: "待批改",
    watchVideo: "▶ 查看视频",

    adminLoginHeading: "🔐 管理员登录",
    adminPassLabel: "管理员密码：",
    adminPassPlaceholder: "请输入密码...",
    btnLogin: "登录",
    errWrongPass: "❌ 管理员密码错误！",

    adminDashHeading: "📋 每周汇总与视频提交列表",
    btnReload: "🔄 刷新",
    btnLogout: "退出登录",
    selectWeekLabel: "选择周次：",
    allWeeksOption: "所有周次",
    itemsUnit: "条",
    loadingData: "正在加载数据...",
    errLoadData: "❌ 加载数据失败",
    roomsUnit: "个房间",
    checkedLabel: "已批改：",
    avgScoreLabel: "平均分：",
    scorePlaceholder: "0-10",
    remarkPlaceholder: "评语...",
    btnSave: "保存",
    btnGranted: "✓ 已授权",
    btnGrantExtra: "+ 批准额外提交",
    btnDeleteItem: "🗑 删除记录",
    alertSaveSuccess: "✅ 成绩保存成功！",
    errGrantFail: "❌ 批准额外提交失败",
    confirmDeletePrefix: "确认删除以下房间的提交记录吗：",
    confirmDeleteSuffix: "？（将从表格中删除并将视频文件移至回收站）",
    errDeleteFail: "❌ 删除记录失败"
  },

  vi: {
    pageTitle: "Hệ thống nộp video quay trực tiếp & chấm điểm",
    navTitle: "📹 Nộp video trực tiếp",
    navUser: "Nộp bài",
    navScores: "Xem điểm",
    navAdmin: "Quản trị",
    langLabel: "Ngôn ngữ:",

    blockedTitle: "⛔ Không cho phép nộp bài trên thiết bị hoặc trình duyệt này",
    blockedHelp:
      "Vui lòng mở liên kết này trên <strong>điện thoại hoặc máy tính bảngstrong> bằng <strong>Chrome, Safari, Edge, Firefox hoặc Samsung Internetstrong> (không mở qua trình duyệt trong ứng dụng Facebook, Line, TikTok, Instagram, Zalo).",
    blockedDesktop:
      "Phát hiện bạn đang truy cập bằng máy tính (PC/Laptop). Hệ thống chỉ cho phép nộp bài trên điện thoại và máy tính bảng.",
    blockedInApp:
      "Phát hiện bạn đang mở qua trình duyệt trong ứng dụng bên ngoài (như Facebook, Line, TikTok, Instagram, Zalo). Vui lòng mở trực tiếp bằng Chrome hoặc Safari.",
    blockedBrowser:
      "Trình duyệt hiện tại không nằm trong danh sách trình duyệt chuẩn được hỗ trợ (Chrome, Safari, Edge, Firefox, Samsung Internet).",

    formHeading: "📤 Biểu mẫu nộp video bài làm (Chỉ quay trực tiếp)",
    rulesTitle: "Quy định nộp bài:",
    ruleRoom: "Ô <strong>Phòngstrong> phải là <strong>chữ sốstrong> (ví dụ: 104, 105, 108).",
    ruleLiveOnly: "Phải là <strong>video quay trực tiếp bằng camerastrong> (không thể chọn tệp có sẵn từ thiết bị).",
    ruleMaxDuration: "Thời lượng quay tối đa <strong>2 phút (02:00)strong> cho mỗi lần.",
    ruleWeeklyQuota: "<strong>1 phòng được nộp 1 lần mỗi tuầnstrong> trừ khi được quản trị viên cấp thêm quyền.",
    ruleDevice: "Chỉ cho phép trên <strong>điện thoại / máy tính bảngstrong> qua <strong>trình duyệt chuẩnstrong>.",

    roomLabel: "Số phòng (Chỉ nhập chữ số):",
    roomPlaceholder: "Ví dụ: 105",
    taskTitleLabel: "Tiêu đề công việc / Mô tả:",
    taskTitlePlaceholder: "Ví dụ: Video vệ sinh hằng tuần",
    videoLabel: "Video quay trực tiếp (Tối đa 2 phút):",
    btnOpenCamera: "🎥 Quay video",
    attachedLabel: "✅ Đã đính kèm video quay trực tiếp",
    btnRetakeAttached: "🔄 Quay lại",
    btnDeleteAttached: "🗑 Xóa video",
    btnSubmit: "Nộp video trực tiếp",
    btnSubmitting: "⏳ Đang tải video trực tiếp lên, vui lòng chờ...",

    camLiveBadge: "● Đang quay trực tiếp",
    camBack: "Camera sau",
    camFront: "Camera trước",
    btnSwitchCamera: "🔄 Đổi camera",
    btnCloseCamera: "✕ Đóng",
    btnStartRec: "🎥 Bắt đầu quay (Tối đa 2 phút)",
    btnStopRec: "⏹ Dừng quay",
    btnRetake: "🔄 Quay lại",
    btnUseVideo: "✅ Dùng video này",
    camFallbackAlert: "⚠️ Không thể mở camera trong cửa sổ này. Hệ thống đã mở ô quay video dự phòng.",
    camPermissionError: "❌ Không thể truy cập camera. Vui lòng cấp quyền camera trong trình duyệt.",
    camSwitchError: "Không thể đổi camera trên thiết bị này",

    errDigitsOnly: "❌ Số phòng chỉ được chứa chữ số (0-9)!",
    warnDigitsOnly: "⚠️ Số phòng chỉ được chứa chữ số (0-9)",
    errNeedRecord: '❌ Vui lòng nhấn "Quay video", quay trực tiếp và nhấn "Dùng video này" trước khi nộp.',
    errNeedFallbackVideo: "❌ Vui lòng quay video trực tiếp bằng camera trước.",
    errFileTooLarge: "❌ Tệp video vượt quá 15MB! Vui lòng quay ngắn hơn.",
    errServerConnect: "❌ Không thể kết nối tới máy chủ",
    errReadFile: "Không thể đọc tệp video",

    scoreHeading: "📊 Tra cứu điểm (Theo tuần / Theo tháng / Theo năm)",
    checkRoomLabel: "Nhập số phòng của bạn (chữ số):",
    btnCheckScores: "🔍 Tra cứu điểm",
    btnCheckingScores: "Đang tìm kiếm...",
    btnPeriodWeek: "Tổng hợp theo tuần",
    btnPeriodMonth: "Tổng hợp theo tháng",
    btnPeriodYear: "Tổng hợp theo năm",
    selectPeriodLabel: "Chọn khoảng thời gian:",
    optionAll: "Tất cả",
    noScoreHistory: "Chưa có lịch sử nộp bài và điểm của phòng",
    errFetchScores: "❌ Không thể lấy dữ liệu điểm",

    periodWeekPrefix: "Tuần",
    periodMonthPrefix: "Tháng",
    periodYearPrefix: "Năm",
    unspecifiedWeek: "Chưa xác định tuần",
    unspecifiedMonth: "Chưa xác định tháng",
    unspecifiedYear: "Chưa xác định năm",
    summarySubmittedTimes: "Đã nộp:",
    summaryTimesUnit: "lần",
    summaryTotalScore: "Tổng điểm:",
    summaryAvgScore: "Trung bình:",

    thWeek: "Tuần",
    thMonth: "Tháng",
    thYear: "Năm",
    thTimestamp: "Ngày/Giờ",
    thRoom: "Số phòng",
    thTaskTitle: "Tiêu đề công việc",
    thVideo: "Video",
    thStatus: "Trạng thái",
    thScore: "Điểm",
    thRemark: "Ghi chú",
    thActions: "Quản lý / Quyền / Xóa",

    statusChecked: "Đã chấm",
    statusWaiting: "Chờ chấm",
    watchVideo: "▶ Xem video",

    adminLoginHeading: "🔐 Đăng nhập quản trị viên",
    adminPassLabel: "Mật khẩu quản trị:",
    adminPassPlaceholder: "Nhập mật khẩu...",
    btnLogin: "Đăng nhập",
    errWrongPass: "❌ Mật khẩu quản trị viên không đúng!",

    adminDashHeading: "📋 Tổng hợp theo tuần & Danh sách video đã nộp",
    btnReload: "🔄 Tải lại",
    btnLogout: "Đăng xuất",
    selectWeekLabel: "Chọn tuần:",
    allWeeksOption: "Tất cả các tuần",
    itemsUnit: "mục",
    loadingData: "Đang tải dữ liệu...",
    errLoadData: "❌ Tải dữ liệu thất bại",
    roomsUnit: "phòng",
    checkedLabel: "Đã chấm:",
    avgScoreLabel: "Điểm TB:",
    scorePlaceholder: "0-10",
    remarkPlaceholder: "Nhận xét...",
    btnSave: "Lưu",
    btnGranted: "✓ Đã cấp quyền",
    btnGrantExtra: "+ Duyệt nộp thêm",
    btnDeleteItem: "🗑 Xóa mục",
    alertSaveSuccess: "✅ Lưu điểm thành công!",
    errGrantFail: "❌ Duyệt quyền nộp thêm thất bại",
    confirmDeletePrefix: "Xác nhận xóa bài nộp của phòng",
    confirmDeleteSuffix: "? (Sẽ xóa trên Sheet và chuyển tệp video vào Thùng rác)",
    errDeleteFail: "❌ Xóa mục thất bại"
  }
};

const LANG_CODE_MAP = {
  lo: "lo",
  la: "lo",
  th: "th",
  en: "en",
  "en-us": "en",
  "en-gb": "en",
  ko: "ko",
  "ko-kr": "ko",
  zh: "zh",
  "zh-cn": "zh",
  "zh-sg": "zh",
  "zh-hans": "zh",
  vi: "vi",
  "vi-vn": "vi"
};

export function normalizeLang(lang) {
  if (!lang) return "lo";
  const key = String(lang).trim().toLowerCase();
  if (TRANSLATIONS[key]) return key;
  if (LANG_CODE_MAP[key]) return LANG_CODE_MAP[key];
  const prefix = key.split("-")[0];
  return TRANSLATIONS[prefix] ? prefix : "lo";
}

export function getSavedLanguage(fallback = "lo") {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch (_) {}
  return normalizeLang(fallback);
}

export function setLanguage(lang, { root = document } = {}) {
  const normalized = normalizeLang(lang);
  try {
    localStorage.setItem(STORAGE_KEY, normalized);
  } catch (_) {}

  if (root && root.documentElement) {
    root.documentElement.setAttribute("lang", normalized);
  }

  applyTranslations(root, normalized);
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("languagechange", { detail: { lang: normalized } })
    );
  }
  return normalized;
}

export function t(key, lang = null, vars = null) {
  const activeLang = normalizeLang(lang || getSavedLanguage());
  const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.lo;
  let value =
    Object.prototype.hasOwnProperty.call(dict, key)
      ? dict[key]
      : Object.prototype.hasOwnProperty.call(TRANSLATIONS.lo, key)
      ? TRANSLATIONS.lo[key]
      : key;

  if (vars && typeof value === "string") {
    for (const [k, v] of Object.entries(vars)) {
      value = value.replaceAll(`{${k}}`, String(v));
    }
  }
  return value;
}

export function applyTranslations(root = document, lang = null) {
  const activeLang = normalizeLang(lang || getSavedLanguage());
  const scope = root && root.querySelectorAll ? root : document;

  const titleEl = scope.querySelector ? scope.querySelector("title") : null;
  if (titleEl && titleEl.dataset.i18n) {
    titleEl.textContent = t(titleEl.dataset.i18n, activeLang);
  } else if (scope === document) {
    document.title = t("pageTitle", activeLang);
  }

  scope.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;
    const attr = el.getAttribute("data-i18n-attr");
    if (attr) {
      el.setAttribute(attr, t(key, activeLang));
    } else if (el.getAttribute("data-i18n-html") === "true") {
      el.innerHTML = t(key, activeLang);
    } else {
      el.textContent = t(key, activeLang);
    }
  });

  scope.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) {
      el.setAttribute("placeholder", t(key, activeLang));
    }
  });

  scope.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (key) {
      el.setAttribute("title", t(key, activeLang));
    }
  });
}

export function createLanguageSwitcher({
  container,
  initialLang = null,
  onChange = null,
  styleType = "select" // "select" | "buttons"
} = {}) {
  const el =
    typeof container === "string" ? document.querySelector(container) : container;
  if (!el) return null;

  const currentLang = normalizeLang(initialLang || getSavedLanguage());
  el.innerHTML = "";

  if (styleType === "buttons") {
    const wrap = document.createElement("div");
    wrap.className = "lang-switcher-btns";
    wrap.style.display = "inline-flex";
    wrap.style.gap = "4px";
    wrap.style.flexWrap = "wrap";

    SUPPORTED_LANGUAGES.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.lang = item.code;
      btn.textContent = item.label;
      btn.style.padding = "5px 8px";
      btn.style.borderRadius = "6px";
      btn.style.border = "1px solid rgba(255,255,255,0.2)";
      btn.style.cursor = "pointer";
      btn.style.fontSize = "0.82rem";
      btn.style.fontWeight = "600";
      btn.style.background = item.code === currentLang ? "#2563eb" : "#334155";
      btn.style.color = "#ffffff";

      btn.addEventListener("click", () => {
        const next = setLanguage(item.code);
        wrap.querySelectorAll("button").forEach((b) => {
          const active = b.dataset.lang === next;
          b.style.background = active ? "#2563eb" : "#334155";
        });
        if (typeof onChange === "function") onChange(next);
      });
      wrap.appendChild(btn);
    });

    el.appendChild(wrap);
    return wrap;
  }

  const label = document.createElement("label");
  label.setAttribute("data-i18n", "langLabel");
  label.textContent = t("langLabel", currentLang);
  label.style.margin = "0 6px 0 0";
  label.style.fontSize = "0.85rem";
  label.style.fontWeight = "600";
  label.style.display = "inline";

  const select = document.createElement("select");
  select.setAttribute("aria-label", "Language selector");
  select.style.width = "auto";
  select.style.padding = "5px 8px";
  select.style.borderRadius = "6px";
  select.style.fontSize = "0.85rem";
  select.style.fontWeight = "600";

  SUPPORTED_LANGUAGES.forEach((item) => {
    const opt = document.createElement("option");
    opt.value = item.code;
    opt.textContent = `${item.label} (${item.nativeName})`;
    if (item.code === currentLang) opt.selected = true;
    select.appendChild(opt);
  });

  select.addEventListener("change", (e) => {
    const next = setLanguage(e.target.value);
    if (typeof onChange === "function") onChange(next);
  });

  el.appendChild(label);
  el.appendChild(select);
  return select;
}

export default {
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
  normalizeLang,
  getSavedLanguage,
  setLanguage,
  t,
  applyTranslations,
  createLanguageSwitcher
};
