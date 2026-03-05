"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/config/siteContent";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  const handleNavClick = () => {
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-900/70 bg-gradient-to-b from-slate-950/95 via-slate-950/90 to-slate-900/90 shadow-[0_12px_30px_rgba(15,23,42,0.6)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-3 text-slate-50"
          onClick={handleNavClick}
        >
          <div className="relative h-10 w-10">
            <Image
              src="/images/logo-prime.png"
              alt="Prime Triangle Logistics logo"
              fill
              className="object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="text-xs font-semibold tracking-[0.25em] text-sky-400">
              PRIME
            </div>
            <div className="text-xs font-semibold tracking-[0.25em] text-slate-200">
              TRIANGLE
            </div>
            <div className="text-[10px] tracking-[0.3em] text-slate-400">
              LOGISTICS
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.18em] text-slate-100 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-sky-300 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#quote"
            className="rounded-full bg-sky-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:bg-sky-400"
          >
            Get a Quote
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="sr-only">Open navigation</span>
          <div className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 bg-slate-100" />
            <span className="block h-0.5 w-5 bg-slate-100" />
            <span className="block h-0.5 w-5 bg-slate-100" />
          </div>
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800/60 bg-slate-950/95 md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-sm font-medium text-slate-100">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-2 py-2 hover:bg-slate-800/80"
                onClick={handleNavClick}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#quote"
              className="mt-1 rounded-full bg-sky-500 px-4 py-2 text-center text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:bg-sky-400"
              onClick={handleNavClick}
            >
              Get a Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

