"use client";

import { Suspense, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { WorkspaceHeader } from "@/components/workspace/WorkspaceHeader";
import { FacilityKpiStrip } from "@/components/workspace/FacilityKpiStrip";
import { SimopsConflictRadar } from "@/components/workspace/SimopsConflictRadar";
import { PermitQueueBoard } from "@/components/workspace/PermitQueueBoard";
import { PermitBuilderModal } from "@/components/workspace/PermitBuilderModal";
import { DigitalQrPassModal } from "@/components/workspace/DigitalQrPassModal";
import { useSafeFieldStore } from "@/store/useSafeFieldStore";
import { PermitType } from "@/types/ptw";

const VALID_TYPES: PermitType[] = [
  "hot-work",
  "cold-work",
  "confined-space",
  "loto-isolation",
  "line-opening",
];

function WorkspaceQuerySync() {
  const searchParams = useSearchParams();
  const setRole = useSafeFieldStore((s) => s.setRole);
  const openBuilder = useSafeFieldStore((s) => s.openBuilder);

  useEffect(() => {
    const roleParam = searchParams.get("role");
    if (roleParam === "supervisor" || roleParam === "technician") {
      setRole(roleParam);
    }

    const newParam = searchParams.get("new") as PermitType | null;
    if (newParam && VALID_TYPES.includes(newParam)) {
      openBuilder(undefined, newParam);
    }
  }, [searchParams, setRole, openBuilder]);

  return null;
}

export default function WorkspacePage() {
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !mainRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-workspace-reveal]", {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAFAFA] pb-20">
      <Suspense fallback={null}>
        <WorkspaceQuerySync />
      </Suspense>

      <WorkspaceHeader />

      <main
        ref={mainRef}
        className="w-full max-w-none space-y-8 px-4 pt-6 sm:px-6 md:px-8 lg:px-10 xl:px-12"
      >
        <div id="kpi-strip" data-workspace-reveal>
          <FacilityKpiStrip />
        </div>
        <div id="simops-radar" data-workspace-reveal>
          <SimopsConflictRadar />
        </div>
        <div id="permit-queue" data-workspace-reveal>
          <PermitQueueBoard />
        </div>
      </main>

      <PermitBuilderModal />
      <DigitalQrPassModal />
    </div>
  );
}
