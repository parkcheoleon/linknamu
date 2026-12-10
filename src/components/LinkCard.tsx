"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  const handleClick = () => {
    // 페이지 이동을 막지 않도록 sendBeacon으로 클릭 수를 보냅니다.
    const body = JSON.stringify({ linkId: link.id });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
    } else {
      fetch("/api/click", { method: "POST", body, keepalive: true }).catch(() => {});
    }
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="group flex min-h-[64px] w-full items-center justify-between rounded-2xl border-2 border-stone-900 bg-white px-5 py-4 shadow-[4px_4px_0_0_rgba(28,25,23,1)] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:hover:-translate-y-0.5 dark:border-stone-200 dark:bg-stone-900 dark:shadow-[4px_4px_0_0_rgba(231,229,228,1)]"
    >
      <span className="flex flex-col">
        <span className="font-semibold">{link.title}</span>
        {link.description && (
          <span className="text-sm text-stone-500 dark:text-stone-400">{link.description}</span>
        )}
      </span>
      <span aria-hidden className="text-xl transition group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}
