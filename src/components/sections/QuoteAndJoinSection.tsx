"use client";

import { FormEvent, useState } from "react";
import { siteCopy } from "@/config/siteContent";

type QuoteFormState = {
  name: string;
  email: string;
  phone: string;
  origin: string;
  destination: string;
  vehicleType: string;
  shipDate: string;
  notes: string;
};

type JoinFormState = {
  name: string;
  email: string;
  phone: string;
  licenseType: "cdl" | "non-cdl" | "";
  equipment: string;
  experience: string;
  message: string;
};

const initialQuote: QuoteFormState = {
  name: "",
  email: "",
  phone: "",
  origin: "",
  destination: "",
  vehicleType: "",
  shipDate: "",
  notes: "",
};

const initialJoin: JoinFormState = {
  name: "",
  email: "",
  phone: "",
  licenseType: "",
  equipment: "",
  experience: "",
  message: "",
};

export function QuoteAndJoinSection() {
  const [quote, setQuote] = useState<QuoteFormState>(initialQuote);
  const [join, setJoin] = useState<JoinFormState>(initialJoin);
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [joinSubmitting, setJoinSubmitting] = useState(false);
  const [quoteMessage, setQuoteMessage] = useState<string | null>(null);
  const [joinMessage, setJoinMessage] = useState<string | null>(null);

  const handleQuoteSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setQuoteMessage(null);

    if (!quote.name || !quote.email || !quote.origin || !quote.destination) {
      setQuoteMessage("Please fill in all required fields.");
      return;
    }

    setQuoteSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setQuoteSubmitting(false);
    setQuote(initialQuote);
    setQuoteMessage(
      "Thank you! Your quote request has been received. Our team will contact you shortly."
    );
  };

  const handleJoinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setJoinMessage(null);

    if (!join.name || !join.email || !join.phone || !join.licenseType) {
      setJoinMessage("Please complete all required fields.");
      return;
    }

    setJoinSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setJoinSubmitting(false);
    setJoin(initialJoin);
    setJoinMessage(
      "Thank you for your interest in joining our fleet. Our recruiting team will follow up with next steps."
    );
  };

  return (
    <section
      id="quote"
      className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pb-16 pt-12 text-slate-50 md:pb-20 md:pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-400">
            Quote &amp; Fleet Opportunities
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            {siteCopy.footerCtaHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            {siteCopy.footerCtaBody}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <form
            onSubmit={handleQuoteSubmit}
            className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/80"
            aria-labelledby="quote-form-heading"
          >
            <h3
              id="quote-form-heading"
              className="text-lg font-semibold text-slate-50"
            >
              Get a Quote
            </h3>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              Share your shipment details and we&apos;ll return a tailored rate
              and timeline.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-200">
                  Name *
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={quote.name}
                  onChange={(e) =>
                    setQuote((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  Email *
                </label>
                <input
                  type="email"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={quote.email}
                  onChange={(e) =>
                    setQuote((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  Phone
                </label>
                <input
                  type="tel"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={quote.phone}
                  onChange={(e) =>
                    setQuote((prev) => ({ ...prev, phone: e.target.value }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  Origin City &amp; State *
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={quote.origin}
                  onChange={(e) =>
                    setQuote((prev) => ({ ...prev, origin: e.target.value }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  Destination City &amp; State *
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={quote.destination}
                  onChange={(e) =>
                    setQuote((prev) => ({
                      ...prev,
                      destination: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  Vehicle Type
                </label>
                <input
                  type="text"
                  placeholder="Sedan, SUV, fleet, etc."
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={quote.vehicleType}
                  onChange={(e) =>
                    setQuote((prev) => ({
                      ...prev,
                      vehicleType: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  Target Ship Date
                </label>
                <input
                  type="date"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={quote.shipDate}
                  onChange={(e) =>
                    setQuote((prev) => ({ ...prev, shipDate: e.target.value }))
                  }
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-200">
                  Notes
                </label>
                <textarea
                  rows={3}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={quote.notes}
                  onChange={(e) =>
                    setQuote((prev) => ({ ...prev, notes: e.target.value }))
                  }
                />
              </div>
            </div>

            {quoteMessage && (
              <p className="mt-4 text-xs text-sky-300 sm:text-sm">
                {quoteMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={quoteSubmitting}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-sky-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/40 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {quoteSubmitting ? "Submitting..." : "Submit Quote Request"}
            </button>
          </form>

          <form
            id="join-fleet"
            onSubmit={handleJoinSubmit}
            className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/80"
            aria-labelledby="join-form-heading"
          >
            <h3
              id="join-form-heading"
              className="text-lg font-semibold text-slate-50"
            >
              Join Our Fleet
            </h3>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              Owner-operators and fleets, share your information and routes to
              explore opportunities with Prime Triangle.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-200">
                  Name *
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={join.name}
                  onChange={(e) =>
                    setJoin((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  Email *
                </label>
                <input
                  type="email"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={join.email}
                  onChange={(e) =>
                    setJoin((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  Phone *
                </label>
                <input
                  type="tel"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={join.phone}
                  onChange={(e) =>
                    setJoin((prev) => ({ ...prev, phone: e.target.value }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  License Type *
                </label>
                <select
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={join.licenseType}
                  onChange={(e) =>
                    setJoin((prev) => ({
                      ...prev,
                      licenseType: e.target.value as JoinFormState["licenseType"],
                    }))
                  }
                >
                  <option value="">Select</option>
                  <option value="cdl">CDL</option>
                  <option value="non-cdl">Non-CDL</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  Equipment Type
                </label>
                <input
                  type="text"
                  placeholder="Hotshot, box truck, cargo van..."
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={join.equipment}
                  onChange={(e) =>
                    setJoin((prev) => ({
                      ...prev,
                      equipment: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200">
                  Years of Experience
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={join.experience}
                  onChange={(e) =>
                    setJoin((prev) => ({
                      ...prev,
                      experience: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-200">
                  Message
                </label>
                <textarea
                  rows={3}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  value={join.message}
                  onChange={(e) =>
                    setJoin((prev) => ({ ...prev, message: e.target.value }))
                  }
                />
              </div>
            </div>

            {joinMessage && (
              <p className="mt-4 text-xs text-sky-300 sm:text-sm">
                {joinMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={joinSubmitting}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-slate-50 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-slate-50/10 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {joinSubmitting ? "Submitting..." : "Submit Fleet Application"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

