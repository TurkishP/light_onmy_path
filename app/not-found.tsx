import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="panel-strong rounded-[36px] p-10 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Not found</p>
      <h1 className="display-font mt-4 text-5xl text-slate-900">That page could not be found.</h1>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600">
        The route may not exist in the pilot data yet, or the profile and QT entry you requested is not visible to this demo user.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/feed" className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
          Go to feed
        </Link>
        <Link href="/" className="rounded-full border border-white/80 bg-white/75 px-6 py-3 text-sm font-semibold text-slate-700">
          Back home
        </Link>
      </div>
    </div>
  );
}
