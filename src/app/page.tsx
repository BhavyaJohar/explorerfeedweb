export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F5F7FA] via-[#F5F7FA] to-[#EAF4FF] px-6">
      <div className="max-w-2xl rounded-2xl border border-[#E0E4EC] bg-white p-10 shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#003366]">
          Explorer Feed MVP
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Discover cars in a shorts-style feed.
        </h1>
        <p className="mt-3 text-lg text-slate-600">
          Jump into the /explore experience to browse vertical videos, see recommended cars, and open vehicle detail pages.
        </p>
        <div className="mt-6 flex gap-3">
          <a
            href="/explore"
            className="inline-flex items-center justify-center rounded-full bg-[#003366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#004C99] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]"
          >
            Go to Explore
          </a>
          <a
            href="https://www.carmax.com"
            className="inline-flex items-center justify-center rounded-full border border-[#C5CCD8] px-5 py-2.5 text-sm font-semibold text-[#003366] shadow-sm transition hover:-translate-y-0.5 hover:bg-gray-50"
          >
            Visit CarMax.com
          </a>
        </div>
      </div>
    </div>
  );
}
