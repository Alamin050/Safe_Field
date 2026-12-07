"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SafeFieldLogo } from "@/components/shared/SafeFieldLogo";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "SIMOPS Radar", href: "#simops-preview" },
  { label: "Equipment", href: "#equipment" },
  { label: "Workflow", href: "#workflow" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/85 shadow-[0_6px_16px_-6px_rgba(17,24,39,0.08)] backdrop-blur-md">
      <div className="flex w-full max-w-none items-center justify-between px-4 py-3.5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <SafeFieldLogo />

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-[#111827]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/workspace?role=supervisor"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-[#111827]"
          >
            Supervisor
          </Link>
          <Link
            href="/workspace"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#111827] px-5 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(17,24,39,0.22)] transition-all hover:-translate-y-0.5 hover:bg-zinc-800"
          >
            <span>Open Workspace</span>
            <ArrowUpRight className="h-4 w-4 text-[#C6F264]" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#111827] shadow-[0_6px_16px_-6px_rgba(17,24,39,0.10)] md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="bg-white px-4 py-4 shadow-[0_12px_28px_-8px_rgba(17,24,39,0.12)] sm:px-6 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-zinc-800 hover:bg-zinc-100"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 pt-3">
              <Link
                href="/workspace?role=supervisor"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center justify-center rounded-xl bg-[#FAFAFA] px-4 text-sm font-semibold text-[#111827] shadow-[0_6px_16px_-6px_rgba(17,24,39,0.10)]"
              >
                HSE Supervisor View
              </Link>
              <Link
                href="/workspace"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#111827] px-4 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(17,24,39,0.20)]"
              >
                Open Workspace
                <ArrowUpRight className="h-4 w-4 text-[#C6F264]" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
