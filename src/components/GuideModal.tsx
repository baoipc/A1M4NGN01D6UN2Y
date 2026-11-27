import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Download, ExternalLink, Lightbulb, MousePointerClick, X } from 'lucide-react';
import type { FormItem } from '../data/forms';

interface GuideModalProps {
  form: FormItem;
  onClose: () => void;
}

export default function GuideModal({ form, onClose }: GuideModalProps) {
  const [entered, setEntered] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const guide = form.guide;

  // Hiệu ứng mở, khóa cuộn nền, phím ESC, focus vào nút đóng
  useEffect(() => {
    const raf = requestAnimationFrame(() => setEntered(true));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (!guide) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] flex items-end justify-center bg-gray-900/60 backdrop-blur-sm transition-opacity duration-200 sm:items-center sm:p-6 ${
        entered ? 'opacity-100' : 'opacity-0'
      }`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-title"
        className={`flex h-full w-full flex-col overflow-hidden bg-white shadow-2xl transition-all duration-200 sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:rounded-2xl ${
          entered ? 'translate-y-0 scale-100' : 'translate-y-4 scale-[0.98]'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 bg-red-700 px-6 py-5 text-white">
          <div>
            <p className="text-sm text-red-100">Hướng dẫn điền biểu mẫu</p>
            <h2 id="guide-title" className="mt-1 text-xl font-bold leading-snug">
              {form.name}
            </h2>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Đóng hướng dẫn"
            className="-mr-2 -mt-1 rounded-lg p-2 transition-colors hover:bg-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {guide.intro && <p className="text-sm leading-relaxed text-gray-700">{guide.intro}</p>}

          {guide.selectInForm && (
            <div className="flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4">
              <MousePointerClick size={20} className="mt-0.5 shrink-0 text-amber-700" />
              <div className="text-sm text-amber-900">
                <p>Form này dùng chung cho nhiều biểu mẫu. Khi mở form, hãy chọn mục:</p>
                <p className="mt-1 font-bold">{guide.selectInForm}</p>
              </div>
            </div>
          )}

          {guide.attachment && (
            <div className="rounded-xl border-2 border-dashed border-red-300 bg-red-50 p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-700 text-white">
                  <Download size={22} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900">{guide.attachment.label}</p>
                  {guide.attachment.description && (
                    <p className="mt-0.5 text-sm text-gray-600">{guide.attachment.description}</p>
                  )}
                </div>
              </div>
              <a
                href={guide.attachment.href}
                download={guide.attachment.fileName}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-800 sm:w-auto"
              >
                <Download size={16} />
                Tải file mẫu
              </a>
            </div>
          )}

          {/* Các bước (nội dung là một quy trình nên đánh số) */}
          <ol className="space-y-0">
            {guide.steps.map((step, i) => {
              const isLast = i === guide.steps.length - 1;
              return (
                <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
                  {!isLast && (
                    <span aria-hidden className="absolute left-4 top-9 h-[calc(100%-2.25rem)] w-px bg-red-200" />
                  )}
                  <span className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-700 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1 pt-1">
                    <p className="font-semibold text-gray-900">{step.title}</p>
                    {step.detail && (
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{step.detail}</p>
                    )}
                    {step.points && (
                      <ul className="ml-5 mt-2 list-disc space-y-1 text-sm leading-relaxed text-gray-600">
                        {step.points.map((p, k) => (
                          <li key={k}>{p}</li>
                        ))}
                      </ul>
                    )}
                    {step.image && (
                      <figure className="mt-3">
                        <a href={step.image} target="_blank" rel="noopener noreferrer">
                          <img
                            src={step.image}
                            alt={step.imageCaption ?? step.title}
                            loading="lazy"
                            className="w-full rounded-lg border border-gray-200"
                          />
                        </a>
                        {step.imageCaption && (
                          <figcaption className="mt-1 text-xs text-gray-500">
                            {step.imageCaption} (bấm vào ảnh để phóng to)
                          </figcaption>
                        )}
                      </figure>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          {guide.tips && guide.tips.length > 0 && (
            <div className="rounded-lg border-l-4 border-blue-500 bg-blue-50 p-4">
              <div className="mb-2 flex items-center gap-2 font-semibold text-blue-900">
                <Lightbulb size={18} />
                Lưu ý
              </div>
              <ul className="ml-5 list-disc space-y-1 text-sm text-blue-900">
                {guide.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {guide.checklist && (
            <div className="rounded-lg border border-gray-200 p-4">
              <p className="mb-3 font-semibold text-gray-900">Kiểm tra trước khi nộp</p>
              <ul className="space-y-2">
                {guide.checklist.map((c, i) => (
                  <li key={i}>
                    <label className="flex items-start gap-2 text-sm text-gray-700">
                      <input type="checkbox" className="mt-0.5 h-4 w-4 accent-red-700" />
                      {c}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="flex items-start gap-2 text-xs text-gray-500">
            <AlertCircle size={14} className="mt-0.5 shrink-0" />
            Gặp lỗi khi điền? Xem phần liên hệ ở đầu trang Biểu mẫu & Thủ tục.
          </p>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4 sm:flex-row sm:justify-end">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
          >
            Đóng
          </button>
          {form.formLink && (
            <a
              href={form.formLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-800"
            >
              <ExternalLink size={16} />
              Mở form để điền
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
