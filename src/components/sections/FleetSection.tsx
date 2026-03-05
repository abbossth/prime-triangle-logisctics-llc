import Image from "next/image";
import { fleet } from "@/config/siteContent";

export function FleetSection() {
  return (
    <section
      id="fleet"
      className="bg-white pb-16 pt-8 text-slate-900 md:pb-20 md:pt-12"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
            Fleet Preview
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            The Right Equipment For Every Route
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            From nimble cargo vans to box trucks and dedicated hotshot
            equipment, our mixed fleet is built to handle dealership, auction,
            and direct-to-door moves.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {fleet.map((unit) => (
            <article
              key={unit.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_30px_rgba(15,23,42,0.2)]"
            >
              <div className="relative h-44 w-full">
                <Image
                  src={unit.image}
                  alt={unit.label}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 py-4">
                <h3 className="text-sm font-semibold tracking-[0.25em] text-sky-700">
                  {unit.label.toUpperCase()}
                </h3>
                <p className="mt-2 text-sm text-slate-700">{unit.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

