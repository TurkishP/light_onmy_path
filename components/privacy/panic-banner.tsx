"use client";

import Link from "next/link";
import { usePrivacy } from "@/components/privacy/privacy-provider";

export function PanicBanner() {
  const { panicModeEnabled, setPanicModeEnabled } = usePrivacy();

  if (!panicModeEnabled) {
    return null;
  }

  return (
    <div className="mb-6 rounded-[28px] border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-900">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold">Panic private mode is active.</p>
          <p className="mt-1 text-rose-800">All of your QT entries are currently treated as private until you turn this off.</p>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => setPanicModeEnabled(false)} className="rounded-full bg-rose-600 px-4 py-2 font-semibold text-white">
            Turn off
          </button>
          <Link href="/settings" className="rounded-full border border-rose-200 bg-white px-4 py-2 font-semibold text-rose-800">
            Review privacy
          </Link>
        </div>
      </div>
    </div>
  );
}
