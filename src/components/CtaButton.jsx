import { ArrowRight } from "lucide-react";
import { HUB_REFERRAL_URL } from "../config/constants";

export function CtaButton({
  className = "",
  fullWidthMobile = true,
  size = "lg",
}) {
  const sizeClasses =
    size === "lg"
      ? "px-7 py-4 text-base sm:text-lg"
      : "px-5 py-2.5 text-sm";

  const widthClasses = fullWidthMobile ? "w-full sm:w-auto" : "w-auto";

  return (
    <a
      href={HUB_REFERRAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] font-semibold tracking-tight text-white shadow-sm shadow-[#16A34A]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-md hover:shadow-[#16A34A]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] active:translate-y-0 ${sizeClasses} ${widthClasses} ${className}`}
    >
      <span>QUERO CONHECER A HUB</span>
      <ArrowRight
        className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
