import type { FormGuide } from './forms';

const BASE = import.meta.env.BASE_URL;
const img = (name: string) => `${BASE}guides/${name}.jpg`;

const LEGEND =
  'Trong ảnh: chữ xanh là ví dụ của đảng viên giả định Nguyễn Văn A, khung đỏ là vùng đang được hướng dẫn. Chỉ tham khảo cách viết, hãy điền theo thực tế của bạn.';

// ---------------------------------------------------------------------
// Phụ lục 4 (tải file, tự chấm điểm)
// ---------------------------------------------------------------------
export const guidePhuLuc4: FormGuide = {
  intro:
    'Bảng tự chấm điểm cho đảng viên không làm việc trong hệ thống chính trị. Làm bảng này trước, rồi chép điểm sang Mẫu 02C. ' +
    LEGEND,
  attachment: {
    label: 'File Phụ lục 4: Khung tiêu chí, biểu điểm',
    description: 'Tải về, tự chấm điểm vào cột “Điểm tự chấm”, cộng điểm rồi chép sang Mẫu 02C.',
    href: `${BASE}files/02_BangDiem_.docx`,
    fileName: '02_BangDiem_.docx',
  },
  steps: [
    {
      title: 'Quy tắc chấm',
      points: [
        'Chỉ ghi điểm vào cột Điểm tự chấm. Không sửa nội dung tiêu chí và cột điểm tối đa.',
        'Không chấm vượt điểm tối đa của từng tiêu chí.',
        'Biểu mẫu không có dòng tổng, bạn tự cộng.',
        'Điểm phải có căn cứ và minh chứng phù hợp.',
      ],
    },
    {
      title: 'Nhóm I: Tiêu chí chung (tối đa 30)',
      points: [
        'Tiêu chí 1 (tối đa 21): chấm ba dòng bên dưới, mỗi dòng tối đa 7. Điểm tiêu chí 1 là tổng ba dòng. Ví dụ 7 + 7 + 6 = 20; dòng thứ ba chấm 6 vì có lúc chưa chủ động phát biểu xây dựng chi bộ.',
        'Tiêu chí 2 (tối đa 9): tự phê bình và phê bình. Không chia điểm con: ghi cùng một số ở dòng tiêu chí và dòng nội dung. Ví dụ 7.',
        'Điểm nhóm I = tiêu chí 1 + tiêu chí 2. Ví dụ 20 + 7 = 27.',
      ],
      image: img('phuluc4-1'),
      imageCaption: 'Nhóm I: cột Điểm tự chấm được tô đỏ',
    },
    {
      title: 'Nhóm II: Kết quả thực hiện nhiệm vụ (tối đa 70)',
      points: [
        'Dòng 1 (tối đa 25): thực hiện quyền, nghĩa vụ và nhiệm vụ được phân công. Nếu được phân công công tác Đoàn – Hội, kết quả cũng tính ở đây.',
        'Dòng 2 (tối đa 20): học tập nghị quyết, phát biểu xây dựng chi bộ, vai trò tiên phong trong Chi đoàn, Đoàn khoa, Hội Sinh viên.',
        'Dòng 3 (tối đa 25): nhiệm vụ đột xuất và hoạt động Đoàn – Hội cấp khoa, cấp trường. Ví dụ 6 hoạt động cấp khoa và 3 hoạt động cấp trường thì tự chấm 21/25. Mức độ tham gia xét phù hợp với điều kiện, sức khỏe.',
      ],
      image: img('phuluc4-2'),
      imageCaption: 'Nhóm II: ba dòng chấm 20, 17, 21',
    },
    {
      title: 'Cộng điểm và chép sang Mẫu 02C',
      points: [
        'Nhóm I = tiêu chí 1 + tiêu chí 2 (tối đa 30). Ví dụ 20 + 7 = 27.',
        'Nhóm II = tổng ba dòng (tối đa 70). Ví dụ 20 + 17 + 21 = 58.',
        'Tổng = nhóm I + nhóm II (tối đa 100). Ví dụ 27 + 58 = 85.',
      ],
      detail: 'Chép đúng ba số (ví dụ 27, 58, 85) sang Phần B của Mẫu 02C.',
    },
  ],
  checklist: [
    'Không dòng nào chấm vượt điểm tối đa.',
    'Điểm tiêu chí 1 bằng tổng ba dòng.',
    'Tiêu chí 2 ghi cùng một số ở hai dòng.',
    'Đã cộng nhóm I, nhóm II và tổng.',
    'Điểm chép sang Mẫu 02C đã khớp.',
  ],
};

// ---------------------------------------------------------------------
// Mẫu 02C = “Bảng kiểm điểm Đảng viên” trong Google Form
// ---------------------------------------------------------------------
export const guideMau02C: FormGuide = {
  intro:
    'Bản kiểm điểm, tự đánh giá, xếp loại năm 2026. Dành cho đảng viên không làm việc trong hệ thống chính trị, Chi bộ Sinh viên 1. Hoàn thành trước ngày 03/12/2026. Hãy làm Phụ lục 4 trước để có điểm chép sang Phần B. ' +
    LEGEND,
  selectInForm: 'Bảng kiểm điểm Đảng viên',
  steps: [
    {
      title: 'Điền đầu mẫu',
      points: [
        'Đơn vị công tác: ghi lớp, khoa đang học, kèm Chi bộ Sinh viên 1.',
      ],
      image: img('mau02c-1'),
      imageCaption: 'Đầu mẫu: Chi bộ, ngày tháng, họ tên, đơn vị công tác',
    },
    {
      title: 'Mục I.1: Phẩm chất chính trị, đạo đức, lối sống',
      detail: 'Viết ngắn gọn, đúng thực tế, gồm các ý:',
      points: [
        'Tư tưởng chính trị; chấp hành chủ trương của Đảng, pháp luật, quy chế của Nhà trường.',
        'Không vi phạm Quy định về những điều đảng viên không được làm.',
        'Đạo đức, lối sống; đoàn kết trong lớp và Chi bộ; cách sử dụng mạng xã hội.',
        'Học tập nghị quyết, chuyên đề; ý thức nêu gương.',
      ],
      image: img('mau02c-2'),
      imageCaption: 'Ba đoạn trả lời cho mục I.1',
    },
    {
      title: 'Mục I.2: Quyền và nghĩa vụ của đảng viên',
      detail: 'Nêu số liệu cụ thể, mỗi ý một gạch đầu dòng:',
      points: [
        'Số buổi sinh hoạt chi bộ đã dự, số lần phát biểu.',
        'Nhiệm vụ Chi bộ giao và kết quả hoàn thành.',
        'Đóng đảng phí: số tháng đầy đủ.',
        'Kết quả học tập và rèn luyện.',
        'Hoạt động Đoàn – Hội: ghi riêng cấp khoa và cấp trường, nêu tên hoạt động, vai trò, kết quả.',
        'Giữ giấy chứng nhận tham gia các hoạt động để đối chiếu khi Chi ủy yêu cầu.',
      ],
      image: img('mau02c-3'),
      imageCaption: 'Các gạch đầu dòng ở mục I.2',
    },
    {
      title: 'Mục I.3 và mục II.1: Cam kết phấn đấu và hạn chế',
      points: [
        'I.3: đối chiếu với nội dung đã đăng ký phấn đấu đầu năm. Nói rõ nội dung nào hoàn thành, nội dung nào chưa.',
        'II.1: nêu hạn chế thẳng thắn, cụ thể, không viết chung chung. Đây là căn cứ để viết biện pháp ở mục VI.',
      ],
      image: img('mau02c-4'),
      imageCaption: 'Mục I.3 và hạn chế, khuyết điểm ở mục II.1',
    },
    {
      title: 'Mục II.2, III, IV, V',
      points: [
        'II.2 Nguyên nhân: tách rõ chủ quan (do bản thân) và khách quan (do hoàn cảnh).',
        'III: đối chiếu với hạn chế ở kỳ kiểm điểm năm 2025 và ghi mức độ: đã khắc phục, đang khắc phục hoặc chưa khắc phục. Kết nạp năm 2026 thì ghi “Không có”.',
        'IV: chỉ viết khi được gợi ý kiểm điểm bằng văn bản. Nếu không, ghi “Không có”.',
        'V: chỉ viết khi bạn là chi ủy viên hoặc được phân công phụ trách nội dung đó. Nếu không, ghi “Không có”.',
      ],
      image: img('mau02c-5'),
      imageCaption: 'Nguyên nhân, kết quả khắc phục, các mục IV và V',
    },
    {
      title: 'Mục VI: Phương hướng, biện pháp khắc phục',
      detail:
        'Mỗi hạn chế ở mục II cần một biện pháp tương ứng. Mỗi biện pháp phải có nội dung, thời gian và trách nhiệm của bản thân.',
      image: img('mau02c-6'),
      imageCaption: 'Ba biện pháp, mỗi biện pháp có thời gian thực hiện',
    },
    {
      title: 'Phần B: Tự đánh giá, xếp loại',
      points: [
        'Chép đúng điểm từ Phụ lục 4: nhóm chung /30, nhóm kết quả nhiệm vụ /70, tổng /100.',
        'Đánh dấu X vào một ô xếp loại tự đề xuất.',
        'Dưới 90 điểm: Hoàn thành tốt nhiệm vụ.',
        'Từ 90 điểm trở lên: Hoàn thành xuất sắc, chỉ khi đủ điều kiện: 100% nhiệm vụ đúng hạn, ít nhất 30% vượt mức yêu cầu, khắc phục 100% hạn chế kỳ trước.',
        'Ký tên ở ô Người tự kiểm điểm.',
      ],
      image: img('mau02c-7'),
      imageCaption: 'Phần B: điểm, ô xếp loại, chữ ký',
    },
    {
      title: 'Phần C: Kết quả đánh giá của tổ chức đảng',
      detail: 'Phần này do Chi ủy và Đảng ủy điền. Bạn không điền, để trống.',
      image: img('mau02c-8'),
      imageCaption: 'Phần C để trống',
    },
  ],
  checklist: [
    'Điểm ở Phần B khớp với Phụ lục 4.',
    'Chỉ đánh dấu X vào một ô xếp loại, phù hợp với tổng điểm.',
    'Mục III, IV, V có nội dung hoặc ghi “Không có”.',
    'Mỗi hạn chế ở mục II có biện pháp ở mục VI.',
    'Đã ký tên, Phần C để trống.',
    'Nộp trước ngày 03/12/2026.',
  ],
};

// ---------------------------------------------------------------------
// Phiếu bổ sung hồ sơ đảng viên
// ---------------------------------------------------------------------
export const guideBoSung: FormGuide = {
  intro:
    'Cập nhật những nội dung thay đổi trong năm 2026 so với năm trước. Làm sau khi xong Phụ lục 4 và Mẫu 02C. ' + LEGEND,
  selectInForm: 'Phiếu bổ sung hồ sơ Đảng viên',
  steps: [
    {
      title: 'Quy tắc quan trọng nhất',
      detail:
        'Mục có thay đổi trong năm 2026: ghi nội dung mới kèm thời gian. Mục không thay đổi: ghi chữ “K”. Không để trống mục nào.',
    },
    {
      title: 'Điền đầu phiếu',
      points: [
        'Số LL: số lý lịch đảng viên. Số TĐV: số thẻ đảng viên. Đảng viên dự bị chưa có thẻ thì để trống Số TĐV. Không nhớ số thì hỏi Chi ủy.',
      ],
      image: img('bosung-1'),
      imageCaption: 'Đầu phiếu: cấp đảng bộ, Số LL, Số TĐV',
    },
    {
      title: 'Họ tên và chỗ ở',
      points: [
        'Họ và tên đang dùng: viết CHỮ IN HOA, đúng như trong lý lịch. Điền ngày sinh.',
        'Chỗ ở: nếu chuyển chỗ ở trong năm, ghi địa chỉ mới và thời gian chuyển. Không đổi thì ghi “K”.',
      ],
      image: img('bosung-2'),
      imageCaption: 'Họ tên, ngày sinh, chỗ ở',
    },
    {
      title: 'Chức vụ và ngoại ngữ',
      points: [
        'Chức vụ mới (Đảng, Chính quyền, Đoàn thể, Doanh nghiệp): ghi rõ chức vụ và thời gian bắt đầu. Ví dụ Ủy viên Ban Chấp hành Đoàn khoa từ tháng 10/2026. Mục nào không có thì ghi “K”.',
        'Trình độ học vấn, chuyên môn: mỗi mục nhỏ ghi nội dung mới hoặc “K”.',
        'Ngoại ngữ: ghi chứng chỉ, trình độ mới đạt trong năm. Ví dụ Tiếng Anh – IELTS 6.5 (tháng 8/2026).',
      ],
      image: img('bosung-3'),
      imageCaption: 'Chức vụ mới và ngoại ngữ',
    },
    {
      title: 'Khen thưởng, kỷ luật, gia đình, kinh tế',
      points: [
        'Khen thưởng: chỉ ghi từ bằng khen, huy chương trở lên và danh hiệu được phong. Giấy khen không ghi.',
        'Kỷ luật: ghi nếu bị xử lý kỷ luật trong năm, không thì “K”.',
        'Gia đình: ghi khi người thân có thay đổi trong năm, không thì “K”.',
        'Kinh tế: chỉ ghi khi thay đổi về thu nhập, nhà ở, đất ở, hoạt động kinh tế, hoặc tài sản mới có giá trị từ 50 triệu đồng trở lên. Không thì “K”.',
        'Miễn công tác và sinh hoạt đảng: ghi nếu có, không thì “K”.',
      ],
      image: img('bosung-4'),
      imageCaption: 'Khen thưởng, kỷ luật, gia đình, kinh tế',
    },
    {
      title: 'Cuối phiếu',
      points: [
        'Ghi địa danh và ngày tháng lập phiếu.',
        'Ký, ghi họ tên ở ô Người khai.',
        'Hai ô xác nhận của Chi ủy và Cấp ủy cơ sở do cấp có thẩm quyền ký, bạn không điền.',
        'Chỉnh khoảng cách dòng để phiếu còn 1 trang và đủ chỗ ký tên.',
      ],
      image: img('bosung-5'),
      imageCaption: 'Địa danh, ngày tháng và các ô ký tên',
    },
  ],
  checklist: [
    'Không mục nào bị bỏ trống, mục không đổi ghi “K”.',
    'Họ tên viết chữ in hoa.',
    'Khen thưởng chỉ ghi từ bằng khen trở lên.',
    'Phiếu vừa 1 trang.',
    'Đã ký ở ô Người khai.',
  ],
};
