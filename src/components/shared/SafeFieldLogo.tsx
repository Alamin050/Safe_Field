import Link from "next/link";
import Image from "next/image";

interface SafeFieldLogoProps {
  href?: string;
}

export function SafeFieldLogo({ href = "/" }: SafeFieldLogoProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.2 focus:outline-none"
    >
      <Image
        src="/images/safefield/Gemini_Generated_Image_6vr9iz6vr9iz6vr9.jfif"
        alt=""
        width={45}
        height={45}
        className="h-24 w-24 shrink-0 rounded-xl object-cover"
      />
      <span className="font-display text-xl font-bold tracking-tight text-[#111827]">
        SafeField
      </span>
    </Link>
  );
}
