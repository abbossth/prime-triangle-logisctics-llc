export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-800/60 bg-slate-950 py-8 text-xs text-slate-400 md:text-sm"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
        <div>
          <p className="text-slate-200">
            © {new Date().getFullYear()} Prime Triangle Logistics. All rights
            reserved.
          </p>
          <p className="mt-1">
            Nationwide auto transport and structured logistics solutions.
          </p>
        </div>
        <div className="flex flex-col gap-1 md:items-end">
          <p>
            Phone:{" "}
            <a
              href="tel:+1-000-000-0000"
              className="text-sky-400 hover:text-sky-300"
            >
              (000) 000-0000
            </a>
          </p>
          <p>
            Email:{" "}
            <a
              href="mailto:info@primetrianglelogistics.com"
              className="text-sky-400 hover:text-sky-300"
            >
              info@primetrianglelogistics.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

