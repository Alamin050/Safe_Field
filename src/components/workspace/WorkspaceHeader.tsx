"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUp,
  Compass,
  HardHat,
  Home,
  LayoutGrid,
  Menu,
  Plus,
  Radio,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { SafeFieldLogo } from "@/components/shared/SafeFieldLogo";
import { useLenisNavigation } from "@/components/providers/SmoothScrollProvider";
import { useSafeFieldStore } from "@/store/useSafeFieldStore";

const SCROLL_HIDE_THRESHOLD = 64;

export function WorkspaceHeader() {
  const role = useSafeFieldStore((s) => s.role);
  const setRole = useSafeFieldStore((s) => s.setRole);
  const openBuilder = useSafeFieldStore((s) => s.openBuilder);
  const resetDemoData = useSafeFieldStore((s) => s.resetDemoData);
  const permits = useSafeFieldStore((s) => s.permits);

  const { scrollToTarget } = useLenisNavigation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(124);

  const headerRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const pendingCount = permits.filter((p) => p.status === "pending").length;

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (y > SCROLL_HIDE_THRESHOLD) return true;
        if (y <= 36) return false;
        return prev;
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!isScrolled) {
      setDrawerOpen(false);
    }
  }, [isScrolled]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const updateHeight = () => {
      setHeaderHeight(el.offsetHeight);
    };

    updateHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        drawerRef.current &&
        !drawerRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        setDrawerOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [drawerOpen]);

  const handleNavigateSection = (selector: string) => {
    setDrawerOpen(false);
    scrollToTarget(selector, -28);
  };

  return (
    <>
      {/* Reserve header height at top of page so hiding navbar causes zero layout shift */}
      <div style={{ height: headerHeight }} aria-hidden="true" />

      <header
        ref={headerRef}
        className={`fixed top-0 right-0 left-0 z-40 w-full bg-white/95 backdrop-blur-md sf-surface-shadow transition-[transform,opacity] duration-300 ease-out ${
          isScrolled
            ? "pointer-events-none -translate-y-full opacity-0"
            : "pointer-events-auto translate-y-0 opacity-100"
        }`}
      >
        <div className="flex w-full max-w-none flex-col gap-3 px-4 py-3 sm:px-6 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 xl:px-12">
          {/* Left: Back + Logo + Handwritten OML 34 tag */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAFAFA] text-zinc-700 sf-control-shadow transition-colors hover:bg-zinc-100 hover:text-[#111827]"
                aria-label="Back to SafeField home"
                title="Back to landing page"
              >
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <SafeFieldLogo />
              <span className="font-handwritten text-xl font-semibold text-zinc-600 sm:text-2xl">
                · OML 34
              </span>
            </div>

            <button
              type="button"
              onClick={() => openBuilder()}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#BCE852] px-4 text-xs font-bold text-[#111827] sf-control-shadow transition-colors hover:bg-[#A8DC38] lg:hidden"
            >
              <Plus className="h-4 w-4" />
              New Permit
            </button>
          </div>

          {/* Center/Right: Role Switcher + Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-end">
            <div
              role="group"
              aria-label="Dual-mode role switcher"
              className="grid w-full grid-cols-2 rounded-xl bg-zinc-100/90 p-1 sf-control-shadow sm:w-auto"
            >
              <button
                type="button"
                onClick={() => setRole("technician")}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                  role === "technician"
                    ? "bg-[#BCE852] text-[#111827] sf-control-shadow"
                    : "text-zinc-600 hover:text-[#111827]"
                }`}
              >
                <HardHat className="h-4 w-4 shrink-0" />
                <span className="truncate">Field Technician</span>
              </button>

              <button
                type="button"
                onClick={() => setRole("supervisor")}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                  role === "supervisor"
                    ? "bg-[#111827] text-white sf-control-shadow"
                    : "text-zinc-600 hover:text-[#111827]"
                }`}
              >
                <ShieldCheck
                  className={`h-4 w-4 shrink-0 ${
                    role === "supervisor" ? "text-[#BCE852]" : "text-emerald-600"
                  }`}
                />
                <span className="truncate">
                  HSE Supervisor{pendingCount > 0 ? ` (${pendingCount})` : ""}
                </span>
              </button>
            </div>

            <div className="hidden items-center gap-2.5 lg:flex">
              <button
                type="button"
                onClick={resetDemoData}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-3.5 text-xs font-semibold text-zinc-600 sf-control-shadow transition-colors hover:bg-zinc-50 hover:text-[#111827]"
                title="Reset demo permits"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => openBuilder()}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#BCE852] px-4 text-sm font-bold text-[#111827] sf-control-shadow transition-colors hover:bg-[#A8DC38]"
              >
                <Plus className="h-4 w-4" />
                New Permit
              </button>
            </div>
          </div>
        </div>

        {/* Role Context Helper Bar (borderless, handwritten contextual note) */}
        <div
          className={`px-4 py-1.5 text-center sm:px-6 md:px-8 lg:px-10 xl:px-12 ${
            role === "supervisor"
              ? "bg-[#111827] text-zinc-200"
              : "bg-[#ECFCCB]/85 text-[#111827]"
          }`}
        >
          {role === "technician" ? (
            <p className="text-xs font-medium">
              Performing Authority (PA) Mode{" "}
              <span className="font-handwritten ml-1.5 text-base font-medium opacity-85">
                — Request permits, inspect SIMOPS overlap, and carry QR passes
                to the gate.
              </span>
            </p>
          ) : (
            <p className="text-xs font-medium">
              Area Authority (AA) Mode —{" "}
              <span className="font-mono font-bold text-[#BCE852]">
                {pendingCount} pending
              </span>{" "}
              <span className="font-handwritten ml-1 text-base font-medium opacity-90">
                for review, conflict mitigation, and digital sign-off.
              </span>
            </p>
          )}
        </div>
      </header>

      {/* Floating Brand-Green Circular Hamburger Trigger (revealed on scroll) */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setDrawerOpen((prev) => !prev)}
        aria-label={drawerOpen ? "Close workspace menu" : "Open workspace menu"}
        aria-expanded={drawerOpen}
        className={`fixed top-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#BCE852] text-[#111827] shadow-md transition-[transform,opacity,background-color] duration-250 ease-out hover:bg-[#A8DC38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] ${
          isScrolled
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-75 opacity-0"
        }`}
      >
        {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Floating Navigation & Role Drawer / Popover */}
      {isScrolled && drawerOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-label="Workspace navigation and role controls"
          className="fixed top-20 right-5 z-50 w-80 max-w-[calc(100vw-2.5rem)] rounded-3xl bg-white p-5 sf-surface-shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-[#111827]">
                SafeField
              </span>
              <span className="font-handwritten text-lg font-semibold text-zinc-500">
                OML 34
              </span>
            </div>
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              className="inline-flex items-center gap-1 rounded-lg bg-[#FAFAFA] px-2.5 py-1 text-[11px] font-semibold text-zinc-600 sf-control-shadow transition-colors hover:bg-zinc-100 hover:text-[#111827]"
            >
              <ArrowUp className="h-3 w-3" />
              Top Bar
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-4 space-y-1" aria-label="Workspace quick links">
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-[#FAFAFA] hover:text-[#111827]"
            >
              <Home className="h-4 w-4 text-zinc-500" />
              Overview Landing
            </Link>
            <button
              type="button"
              onClick={() => handleNavigateSection("#kpi-strip")}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-zinc-700 transition-colors hover:bg-[#FAFAFA] hover:text-[#111827]"
            >
              <LayoutGrid className="h-4 w-4 text-zinc-500" />
              Facility Summary
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection("#simops-radar")}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-zinc-700 transition-colors hover:bg-[#FAFAFA] hover:text-[#111827]"
            >
              <Radio className="h-4 w-4 text-zinc-500" />
              SIMOPS Conflict Radar
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection("#permit-queue")}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-zinc-700 transition-colors hover:bg-[#FAFAFA] hover:text-[#111827]"
            >
              <Compass className="h-4 w-4 text-zinc-500" />
              Live Permit Queue
            </button>
          </nav>

          {/* Role Controls */}
          <div className="mt-4 rounded-2xl bg-[#FAFAFA] p-2.5 sf-control-shadow">
            <p className="font-handwritten mb-1.5 px-1 text-base font-medium text-zinc-500">
              Active Authority Mode
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setRole("technician")}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold transition-colors ${
                  role === "technician"
                    ? "bg-[#BCE852] text-[#111827] sf-control-shadow"
                    : "bg-white text-zinc-600 hover:text-[#111827]"
                }`}
              >
                <HardHat className="h-3.5 w-3.5 shrink-0" />
                Technician
              </button>
              <button
                type="button"
                onClick={() => setRole("supervisor")}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold transition-colors ${
                  role === "supervisor"
                    ? "bg-[#111827] text-white sf-control-shadow"
                    : "bg-white text-zinc-600 hover:text-[#111827]"
                }`}
              >
                <ShieldCheck
                  className={`h-3.5 w-3.5 shrink-0 ${
                    role === "supervisor" ? "text-[#BCE852]" : "text-emerald-600"
                  }`}
                />
                Supervisor
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                openBuilder();
              }}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#BCE852] px-3 text-xs font-bold text-[#111827] sf-control-shadow transition-colors hover:bg-[#A8DC38]"
            >
              <Plus className="h-4 w-4" />
              New Permit
            </button>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setDrawerOpen(false);
              }}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#FAFAFA] px-3 text-xs font-semibold text-zinc-600 sf-control-shadow transition-colors hover:bg-zinc-100 hover:text-[#111827]"
              title="Reset demo permits"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      )}
    </>
  );
}
