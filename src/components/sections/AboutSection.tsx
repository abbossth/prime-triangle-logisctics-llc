import Image from "next/image";
import { featureHighlights, siteCopy } from "@/config/siteContent";

function FeatureIcon({ type }: { type: string }) {
  const base =
    "inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/40";
  switch (type) {
    case "driver":
      return <span className={base}>DR</span>;
    case "usa":
      return <span className={base}>US</span>;
    case "shield":
    default:
      return <span className={base}>IN</span>;
  }
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-slate-100 pb-16 pt-10 text-slate-900 md:pb-20 md:pt-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:flex-row md:items-center md:px-6 lg:px-8">
        <div className="flex-1 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
            {siteCopy.aboutTitle}
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {siteCopy.aboutHeading}
          </h2>
          <p className="text-sm text-slate-700 sm:text-base">
            {siteCopy.aboutBody}
          </p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {featureHighlights.map((feature) => (
              <div key={feature.id} className="flex flex-col gap-2">
                <FeatureIcon type={feature.icon} />
                <dt className="text-sm font-semibold text-slate-900">
                  {feature.title}
                </dt>
                <dd className="text-xs text-slate-600 sm:text-sm">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative flex-1">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-sky-500/20 via-white/40 to-sky-400/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_22px_45px_rgba(15,23,42,0.4)]">
            <div className="relative h-56 w-full">
              <Image
                src="/images/about-truck.jpg"
                alt="Prime Triangle Logistics semi truck at night terminal"
                fill
                className="object-cover"
              />
            </div>
            <div className="px-6 py-4 text-xs text-slate-700 sm:text-sm">
              <p className="font-medium text-sky-700">
                NEGOTIATION &amp; TRANSPORT, HANDLED
              </p>
              <p className="mt-1">
                We coordinate directly with shippers, dealerships, and fleet
                managers so you stay focused on the road and your customers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

