import { CtaButton } from "./CtaButton";

export function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] backdrop-blur-sm md:hidden">
      <CtaButton className="w-full py-3.5 text-sm" />
    </div>
  );
}
