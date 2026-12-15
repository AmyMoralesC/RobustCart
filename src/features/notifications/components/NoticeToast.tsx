"use client";

import { useEffect } from "react";
import { CheckCircle2, TriangleAlert, X } from "lucide-react";
import { useNoticeStore, type NoticeTone } from "../store/noticeStore";

export const SUCCESS_NOTICE_MS = 4000;
/** Errors stay a little longer, so the user has time to read the reason. */
export const ERROR_NOTICE_MS = 6000;

function durationFor(tone: NoticeTone): number {
  return tone === "error" ? ERROR_NOTICE_MS : SUCCESS_NOTICE_MS;
}

/**
 * Floating notice for results of actions (order confirmed, payment refused).
 * It floats above the panel so it never pushes the controls around.
 */
export function NoticeToast() {
  const notice = useNoticeStore((state) => state.notice);
  const dismiss = useNoticeStore((state) => state.dismiss);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(dismiss, durationFor(notice.tone));
    return () => clearTimeout(timer);
  }, [notice, dismiss]);

  if (!notice) return null;

  const isError = notice.tone === "error";
  const Icon = isError ? TriangleAlert : CheckCircle2;

  return (
    <div
      key={notice.id}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className="animate-toast fixed inset-x-4 top-4 z-[60] mx-auto flex max-w-sm items-start gap-3 rounded-2xl bg-card p-4 shadow-2xl ring-1 ring-line lg:inset-x-auto lg:right-6 lg:top-6 lg:mx-0 lg:w-96 lg:max-w-none"
    >
      <Icon aria-hidden="true" size={26} className={`mt-0.5 shrink-0 ${isError ? "text-danger" : "text-success"}`} />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">{notice.title}</p>
        <p className="text-sm text-muted">{notice.description}</p>
      </div>
      <button
        type="button"
        aria-label="Cerrar aviso"
        onClick={dismiss}
        className="flex size-11 shrink-0 items-center justify-center rounded-xl text-ink hover:bg-surface"
      >
        <X aria-hidden="true" size={18} />
      </button>
    </div>
  );
}
