import Image from "next/image";
import { siteCopy } from "@/config/siteContent";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-950 pt-28 text-slate-50 md:pt-32"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-truck.jpg"
          alt="Prime Triangle Logistics truck fleet in motion"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-900/40" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-20 pt-10 md:flex-row md:items-center md:px-6 lg:px-8 lg:pb-28 lg:pt-16">
        <div className="max-w-xl space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-400">
            PRIME TRIANGLE LOGISTICS
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {siteCopy.heroTitle}
          </h1>
          <p className="text-base font-medium text-sky-100 sm:text-lg">
            {siteCopy.heroSubtitle}
          </p>
          <p className="max-w-xl text-sm text-slate-200 sm:text-base">
            From single units to complex fleets, we coordinate every mile with
            precision—so your vehicles arrive on time, in spec, and ready to
            roll.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/40 transition hover:bg-sky-400"
            >
              Get a Quote
            </a>
            <a
              href="#join-fleet"
              className="inline-flex items-center justify-center rounded-full border border-slate-300/30 bg-transparent px-7 py-3 text-sm font-semibold text-slate-50 transition hover:border-sky-400 hover:text-sky-300"
            >
              Join Our Fleet
            </a>
          </div>
        </div>

        <div className="relative hidden flex-1 md:block">
          <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-tr from-sky-500/10 via-slate-50/5 to-sky-400/5 blur-2xl" />
          <div className="relative rounded-[2rem] border border-slate-700/60 bg-slate-900/80 p-6 shadow-2xl shadow-slate-900/80 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
              FLEET SNAPSHOT
            </p>
            <p className="mt-3 text-sm text-slate-100">
              Cargo vans, box trucks, and hotshot car haulers—strategically
              positioned to cover nationwide routes with on-time performance.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-slate-400">On-time delivery</dt>
                <dd className="text-2xl font-bold text-sky-400">98%</dd>
              </div>
              <div>
                <dt className="text-slate-400">States covered</dt>
                <dd className="text-2xl font-bold text-sky-400">48</dd>
              </div>
              <div>
                <dt className="text-slate-400">Fleet assets</dt>
                <dd className="text-2xl font-bold text-sky-400">250+</dd>
              </div>
              <div>
                <dt className="text-slate-400">Claims rate</dt>
                <dd className="text-2xl font-bold text-sky-400">&lt;0.5%</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

