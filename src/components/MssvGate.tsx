import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, Loader2, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { INFO_FORM_URL } from '../data/forms';

// Tiêu đề cột phải khớp đúng từng chữ với sheet
const EMAIL_HEADERS = ['Email Address', 'Địa chỉ email'];
const HIDE_HEADERS = ['Timestamp', 'Dấu thời gian'];

const INFO_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/14tGWH3zHa3McyOROe4irWmlX4aIhLfzHOMmOclQoAXw/gviz/tq?tqx=out:csv&gid=1554587562';

// Đọc CSV (có xử lý dấu nháy kép và xuống dòng trong ô)
function parseCsv(text: string): Record<string, unknown>[] {
  const rows: string[][] = [];
  let cur: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { cur.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      cur.push(field); field = ''; rows.push(cur); cur = [];
    } else field += c;
  }
  if (field !== '' || cur.length) { cur.push(field); rows.push(cur); }
  const [head, ...body] = rows;
  return body
    .filter((r) => r.some((x) => x !== ''))
    .map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), r[i] ?? ''])));
}

type Status = 'loading' | 'ready' | 'not_found' | 'error';
type Row = Record<string, unknown>;

export default function MssvGate({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [status, setStatus] = useState<Status>('loading');
  const [info, setInfo] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    if (!user) return;
    setStatus('loading');
    try {
      const res = await fetch(INFO_SHEET_CSV_URL);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const rows: Row[] = parseCsv(await res.text());
      console.log('Rows loaded:', rows.length);

      const email = user.email.toLowerCase();
      // Duyệt từ dưới lên để lấy lần điền mới nhất
      const row = [...rows]
        .reverse()
        .find((r) => EMAIL_HEADERS.some((h) => String(r[h] ?? '').trim().toLowerCase() === email));

      if (!row) {
        setStatus('not_found');
        return;
      }

      const skip = [...EMAIL_HEADERS, ...HIDE_HEADERS];
      const next: Record<string, string> = {};
      Object.entries(row).forEach(([k, v]) => {
        if (!skip.includes(k) && String(v ?? '').trim() !== '') next[k] = String(v);
      });
      setInfo(next);
      setStatus('ready');
    } catch (err) {
      console.error('Load failed:', err);
      setStatus('error');
    }
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  if (!user) return null;

  const box = 'mx-auto max-w-lg rounded-2xl border bg-white p-6 shadow sm:p-8';
  const btn =
    'inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors';

  if (status === 'loading') {
    return (
      <div className={`${box} flex items-center justify-center gap-3 text-gray-700`}>
        <Loader2 className="animate-spin" size={20} />
        Đang tải thông tin của {user.email}…
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className={box}>
        <div role="alert" className="flex items-start gap-2 text-sm text-red-900">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <p>Không tải được thông tin. Kiểm tra mạng rồi thử lại. Nếu lỗi lặp lại, liên hệ người phụ trách kỹ thuật.</p>
        </div>
        <button onClick={load} className={`${btn} mt-4 bg-red-700 text-white hover:bg-red-800`}>
          <RefreshCw size={16} />
          Thử lại
        </button>
      </div>
    );
  }

  if (status === 'not_found') {
    return (
      <div className={box}>
        <h2 className="mb-2 text-xl font-bold text-gray-900">Bạn chưa có thông tin</h2>
        <p className="mb-5 text-sm leading-relaxed text-gray-700">
          Chưa tìm thấy thông tin của <strong>{user.email}</strong>. Hãy điền Form thu thập thông tin bằng đúng email
          này, đợi vài phút rồi bấm kiểm tra lại.
        </p>
        <a
          href={INFO_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} border border-red-300 bg-red-50 text-red-800 hover:bg-red-100`}
        >
          <ExternalLink size={16} />
          Điền Form thu thập thông tin
        </a>
        <button onClick={load} className={`${btn} mt-3 bg-red-700 text-white hover:bg-red-800`}>
          <RefreshCw size={16} />
          Tôi đã điền xong, kiểm tra lại
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-2.5 text-sm text-green-900">
        <span className="flex items-center gap-2">
          <CheckCircle2 size={16} />
          Đã xác thực: <strong>{user.email}</strong>
        </span>
        <button onClick={load} className="inline-flex items-center gap-1 text-green-800 underline hover:text-green-950">
          <RefreshCw size={14} />
          Làm mới
        </button>
      </div>

      <div className="rounded-lg border bg-white p-4 text-sm">
        <p className="mb-1 font-semibold text-gray-900">Thông tin của bạn</p>
        <p className="mb-3 text-gray-600">
          Nếu thông tin có sai sót, hãy điền lại Form thu thập thông tin để cập nhật.
        </p>
        <a
          href={INFO_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-3 inline-flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-3 py-1.5 font-medium text-red-800 hover:bg-red-100"
        >
          <ExternalLink size={14} />
          Điền lại Form thu thập thông tin
        </a>
        <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
          {Object.entries(info).map(([k, v]) => (
            <div key={k}>
              <dt className="text-gray-500">{k}</dt>
              <dd className="font-medium text-gray-900">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {children}
    </div>
  );
}