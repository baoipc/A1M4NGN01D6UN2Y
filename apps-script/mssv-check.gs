/**
 * Google Apps Script: kiểm tra MSSV đã điền Form thu thập thông tin chưa.
 *
 * Triển khai:
 *  1. Mở Google Sheet là nơi Form thu thập thông tin ghi câu trả lời → Tiện ích mở rộng → Apps Script.
 *  2. Dán toàn bộ file này, sửa CONFIG bên dưới.
 *  3. Triển khai → Triển khai mới → Loại: Ứng dụng web
 *       - Thực thi dưới tên: Tôi
 *       - Người có quyền truy cập: Bất kỳ ai
 *  4. Copy URL (kết thúc bằng /exec) dán vào MSSV_CHECK_URL trong src/data/forms.ts.
 *  Mỗi lần sửa script phải "Quản lý triển khai → Chỉnh sửa → Phiên bản mới" thì URL cũ mới nhận bản sửa.
 */
const CONFIG = {
  SHEET_NAME: 'Câu trả lời biểu mẫu 1',        // Tên tab chứa câu trả lời của form
  MSSV_HEADER: 'MSSV',                           // Tiêu đề cột MSSV (đúng từng ký tự)
  EMAIL_HEADER: 'Email',                         // Tiêu đề cột email Google; để '' nếu không đối chiếu email
  GOOGLE_CLIENT_ID: '690072405542-bifdg16ikg74tph9tdikr9cmkok9pk8p.apps.googleusercontent.com',
};

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.action !== 'verifyMssv') return json_({ ok: false, reason: 'BAD_REQUEST' });

    // 1. Xác minh token đăng nhập Google, lấy email thật từ Google (không tin email client gửi)
    const payload = verifyIdToken_(body.token);
    if (!payload) return json_({ ok: false, reason: 'BAD_TOKEN' });

    // 2. Tìm MSSV trong sheet
    const mssv = String(body.mssv || '').trim();
    if (!/^\d{6,10}$/.test(mssv)) return json_({ ok: false, reason: 'NOT_FOUND' });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
    const rows = sheet.getDataRange().getValues();
    const header = rows[0].map(function (h) { return String(h).trim(); });
    const mssvCol = header.indexOf(CONFIG.MSSV_HEADER);
    const emailCol = CONFIG.EMAIL_HEADER ? header.indexOf(CONFIG.EMAIL_HEADER) : -1;
    if (mssvCol === -1) return json_({ ok: false, reason: 'CONFIG_ERROR' });

    const email = String(payload.email).toLowerCase();
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][mssvCol]).trim() !== mssv) continue;
      // Nếu có cột email: MSSV phải khớp với email đang đăng nhập (chặn nhập MSSV người khác)
      if (emailCol !== -1 && String(rows[i][emailCol]).trim().toLowerCase() !== email) continue;
      return json_({ ok: true });
    }
    return json_({ ok: false, reason: 'NOT_FOUND' });
  } catch (err) {
    return json_({ ok: false, reason: 'SERVER_ERROR' });
  }
}

function verifyIdToken_(token) {
  if (!token) return null;
  const res = UrlFetchApp.fetch(
    'https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(token),
    { muteHttpExceptions: true }
  );
  if (res.getResponseCode() !== 200) return null;
  const p = JSON.parse(res.getContentText());
  if (p.aud !== CONFIG.GOOGLE_CLIENT_ID) return null;
  if (String(p.email_verified) !== 'true') return null;
  return p;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
