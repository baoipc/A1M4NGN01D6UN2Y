import { useMemo, useState } from 'react';
import { BookOpen, Download, ExternalLink, FileText, Info } from 'lucide-react';
import { formGroups, type FormItem } from '../data/forms';
import GuideModal from './GuideModal';
import MssvGate from './MssvGate';

function FormCard({ form, onOpenGuide }: { form: FormItem; onOpenGuide: (form: FormItem) => void }) {
  const hasGuide = Boolean(form.guide);
  const hasSample = form.sampleFile && form.sampleFile !== '#';

  return (
    <div className="rounded-lg border bg-gray-50 p-4">
      <div className="flex items-center gap-2 font-semibold text-gray-800">
        <FileText size={18} className="shrink-0" />
        {form.name}
      </div>

      {form.summary && <p className="ml-7 mt-1 text-sm text-gray-600">{form.summary}</p>}
      {form.deadline && (
        <p className="ml-7 mt-1 text-xs font-semibold text-red-700">Hạn nộp: {form.deadline}</p>
      )}

      {!hasGuide && form.notes && (
        <ul className="ml-6 mt-2 list-disc text-sm text-gray-700">
          {form.notes.map((note, i) => (
            <li key={i}>{note}</li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap gap-3">
        {form.formLink && (
          <a
            href={form.formLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-800"
          >
            <ExternalLink size={16} />
            Link điền Form
          </a>
        )}

        {form.guide?.attachment && (
          <a
            href={form.guide.attachment.href}
            download={form.guide.attachment.fileName}
            className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-800"
          >
            <Download size={16} />
            Tải file
          </a>
        )}

        {hasGuide && (
          <button
            onClick={() => onOpenGuide(form)}
            className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
          >
            <BookOpen size={16} />
            Hướng dẫn
          </button>
        )}

        {hasSample && (
          <a href={form.sampleFile} className="inline-flex items-center px-1 py-2 text-sm text-blue-700 underline">
            File kết quả mẫu
          </a>
        )}
      </div>
    </div>
  );
}

function FormsProcedures() {
  // Mở sẵn nhóm "nhận xét cuối năm"
  const [openId, setOpenId] = useState<string | null>('year-end');
  const [guideForm, setGuideForm] = useState<FormItem | null>(null);

  // Lọc biểu mẫu đang ẩn
  const groups = useMemo(
    () =>
      formGroups
        .map((g) => ({ ...g, forms: g.forms.filter((f) => !f.hidden) }))
        .filter((g) => g.forms.length > 0),
    []
  );

  return (
    <div className="p-4">
      {/* Login đã được chặn ở App (checkPermission); MssvGate yêu cầu thêm bước xác thực MSSV */}
      <MssvGate>
        <div className="space-y-6">
          <div className="flex items-start gap-2 rounded border-l-4 border-yellow-600 bg-yellow-100 p-4 text-yellow-800">
            <Info size={20} className="mt-1 shrink-0" />
            <p className="text-sm font-medium">
              <strong>Lưu ý quan trọng:</strong> Đảng viên phải hoàn thành{' '}
              <strong>Form thu thập thông tin</strong> trước khi sử dụng các biểu mẫu trong quy trình.
            </p>
          </div>

          <div className="rounded border-l-4 border-blue-500 bg-blue-50 p-4 text-blue-800">
            <p className="text-sm">Nếu có sai sót/thắc mắc về nội dung biểu mẫu:</p>
            <ul className="ml-6 list-disc text-sm">
              <li>
                Đối với Biểu mẫu trực tuyến cho quy trình chuyển Đảng chính thức, liên hệ Đồng chí Đảng viên hướng dẫn
                được phân công.
              </li>
              <li className="ml-0 mt-1 list-none">
                <b>Nếu chưa có, vui lòng liên hệ Chi ủy</b>
              </li>
              <li>Đối với Biểu mẫu trực tuyến cho nhận xét cuối năm, liên hệ Đồng chí Nguyễn Đình Khang.</li>
            </ul>
            <p className="text-sm">Nếu có sai sót về kỹ thuật, xin liên hệ Đồng chí Phạm Thái Bảo.</p>
          </div>

          {groups.map((group) => {
            const isOpen = openId === group.id;
            return (
              <div key={group.id} className="rounded-xl border bg-white p-4 shadow">
                <button
                  onClick={() => setOpenId(isOpen ? null : group.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between text-left text-xl font-bold"
                >
                  {group.category}
                  <span className="text-2xl font-bold">{isOpen ? '−' : '+'}</span>
                </button>

                {isOpen && (
                  <div className="mt-4 space-y-4">
                    {group.forms.map((form) => (
                      <FormCard key={form.id} form={form} onOpenGuide={setGuideForm} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </MssvGate>

      {guideForm && <GuideModal form={guideForm} onClose={() => setGuideForm(null)} />}
    </div>
  );
}

export default FormsProcedures;
