import { services } from "@/config/siteContent";

function ServiceIcon({ type }: { type: string }) {
  const base =
    "inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/40";
  switch (type) {
    case "hotshot":
      return <span className={base}>HS</span>;
    case "cdl":
      return <span className={base}>CDL</span>;
    case "map":
      return <span className={base}>US</span>;
    case "car":
    default:
      return <span className={base}>AT</span>;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-slate-950 pb-16 pt-10 text-slate-50 md:pb-20 md:pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-400">
            Our Services
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Structured Transport For Every Load
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Whether you&apos;re moving a single unit or orchestrating a
            multi-state rollout, Prime Triangle designs routes and schedules
            around your business.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-950/80 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.7)] transition hover:-translate-y-1 hover:border-sky-500/60 hover:shadow-sky-900/60"
            >
              <ServiceIcon type={service.icon} />
              <h3 className="mt-4 text-lg font-semibold text-slate-50">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

