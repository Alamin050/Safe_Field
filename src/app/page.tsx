import { Navbar } from "@/components/shared/Navbar";
import { HeroBento } from "@/components/landing/HeroBento";
import { SafetyStatsStrip } from "@/components/landing/SafetyStatsStrip";
import { EquipmentShowcase } from "@/components/landing/EquipmentShowcase";
import { DualModePreview } from "@/components/landing/DualModePreview";
import { WorkflowSection } from "@/components/landing/WorkflowSection";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#FAFAFA]">
      <Navbar />
      <main className="flex-1">
        <HeroBento />
        <SafetyStatsStrip />
        <DualModePreview />
        <EquipmentShowcase />
        <WorkflowSection />
      </main>
      <Footer />
    </div>
  );
}
