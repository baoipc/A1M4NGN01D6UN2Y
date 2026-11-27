// =====================================================================
//  CẤU HÌNH & NỘI DUNG BIỂU MẪU
//  Chỉ cần sửa file này để đổi link, đổi nội dung hướng dẫn, ẩn/hiện biểu mẫu.
// =====================================================================

import { guidePhuLuc4, guideMau02C, guideBoSung } from './guides';

// ---- Link & endpoint (điền link thật vào đây) ------------------------

/** Form 1: thu thập thông tin người dùng (bắt buộc điền trước). */
export const INFO_FORM_URL = 'https://forms.gle/eHb1ngwZwBQvcmw9A';


/** Link Google Form dùng chung cho 3 biểu mẫu nhận xét cuối năm. */
export const YEAR_END_SHARED_FORM_URL = 'https://forms.gle/WWYgK3tgk8xYgdwU9';

/** URL Web App của Apps Script kiểm tra MSSV (xem apps-script/mssv-check.gs). */
export const MSSV_CHECK_URL = 'https://script.google.com/macros/s/AKfycbz1gtr84VW5zIOOsJkqmzoTvRPD17xlxCPATSGZvQf0zhQKuxRrImuOGV6NyAxXNB0M5A/exec';

// ---- Kiểu dữ liệu ----------------------------------------------------

export interface GuideStep {
  title: string;
  detail?: string;
  points?: string[];
  image?: string;
  imageCaption?: string;
}

export interface GuideAttachment {
  label: string;
  description?: string;
  /** Đặt file trong thư mục public/files/ */
  href: string;
  fileName: string;
}

export interface FormGuide {
  /** Mô tả ngắn hiển thị dưới tiêu đề modal */
  intro?: string;
  /** Vì 3 file dùng chung 1 form: nói rõ phải chọn mục nào trong form */
  selectInForm?: string;
  steps: GuideStep[];
  tips?: string[];
  checklist?: string[];
  attachment?: GuideAttachment;
}

export interface FormItem {
  id: string;
  name: string;
  /** Mô tả 1 dòng hiển thị trên thẻ */
  summary?: string;
  formLink?: string;
  /** Hạn nộp, hiển thị trên thẻ */
  deadline?: string;
  /** Chỉ hiển thị trên thẻ khi biểu mẫu chưa có hướng dẫn */
  notes?: string[];
  sampleFile?: string;
  guide?: FormGuide;
  /** true = tạm ẩn khỏi trang */
  hidden?: boolean;
}

export interface FormGroup {
  id: string;
  category: string;
  forms: FormItem[];
}

// ---- Dữ liệu ---------------------------------------------------------

export const formGroups: FormGroup[] = [
  {
    id: 'official-transfer',
    category: 'Biểu mẫu trực tuyến cho quy trình chuyển Đảng chính thức',
    forms: [
      {
        id: 'transfer-213-intro',
        name: 'Giấy giới thiệu nhận xét 213',
        notes: [
          'Lưu ý 1: Đảng viên dự bị điền đầy đủ thông tin cá nhân.',
          'Lưu ý 2: Kiểm tra thông tin trước khi gửi lên Chi ủy.',
        ],
        sampleFile: '#',
        formLink: '#',
      },
      {
        id: 'transfer-mentor-review',
        name: 'Giấy nhận xét của Đảng viên hướng dẫn cho Đảng viên dự bị',
        notes: [
          'Lưu ý 1: Ghi rõ quá trình phấn đấu của Đảng viên dự bị.',
          'Lưu ý 2: Không để trống phần đánh giá cuối.',
        ],
        sampleFile: '#',
        formLink: '#',
      },
      {
        id: 'transfer-self-review',
        name: 'Bảng kiểm điểm của Đảng viên dự bị',
        notes: [
          'Lưu ý 1: Viết trung thực, đầy đủ và có trách nhiệm.',
          'Lưu ý 2: Đảng viên ký và ghi rõ họ tên cuối trang.',
        ],
        sampleFile: '#',
        formLink: '#',
      },
      {
        id: 'transfer-213-opinion',
        name: 'Giấy xin ý kiến nhận xét 213',
        notes: [
          'Lưu ý 1: Gửi về địa phương theo đúng thời gian quy định.',
          'Lưu ý 2: Sau khi nhận xét, phải nộp lại cho Chi ủy.',
        ],
        sampleFile: '#',
        formLink: '#',
      },
    ],
  },
  {
    id: 'year-end',
    category: 'Biểu mẫu trực tuyến cho nhận xét cuối năm',
    forms: [
      {
        id: 'ye-phuluc4',
        name: 'Phụ lục 4: Khung tiêu chí, biểu điểm',
        summary: 'Tải file về, tự chấm điểm. Làm bước này trước, rồi chép điểm sang Bảng kiểm điểm.',
        guide: guidePhuLuc4,
      },
      {
        id: 'ye-mau02c',
        name: 'Bảng kiểm điểm Đảng viên (Mẫu 02C)',
        summary: 'Điền trực tiếp trên Google Form dùng chung.',
        formLink: YEAR_END_SHARED_FORM_URL,
        deadline: '03/12/2026',
        guide: guideMau02C,
      },
      {
        id: 'ye-bosung',
        name: 'Phiếu bổ sung hồ sơ Đảng viên',
        summary: 'Điền trực tiếp trên Google Form dùng chung. Làm sau Phụ lục 4 và Mẫu 02C.',
        formLink: YEAR_END_SHARED_FORM_URL,
        deadline: '03/12/2026',
        guide: guideBoSung,
      },
      {
        id: 'ye-221',
        name: 'Phiếu nhận xét 221 cuối năm',
        summary:
          'Chỉ cần tải file lên. Trong Google Form, ở câu “Loại biểu mẫu muốn tạo”, chọn “Phiếu nhận xét 221 cuối năm” rồi upload file.',
        formLink: YEAR_END_SHARED_FORM_URL,
        deadline: '03/12/2026',
      },
      {
        id: 'ye-profile-update',
        name: 'Phiếu cập nhật hồ sơ Đảng',
        formLink: YEAR_END_SHARED_FORM_URL,
        hidden: true, // tạm ẩn
      },
    ],
  },
];
