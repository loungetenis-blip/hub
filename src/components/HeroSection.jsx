import { Cpu, Smartphone } from "lucide-react";
import { CtaButton } from "./CtaButton";
import { VideoPlayer } from "./VideoPlayer";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna de texto + CTA */}
          <div className="max-w-4xl lg:col-span-12">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] sm:text-sm">
              <Cpu className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Inteligência Artificial</span>
            </div>

            <h1 className="text-3xl leading-[1.12] font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-[2.75rem]">
              ESTÃO PAGANDO PESSOAS PARA ENSINAR INTELIGÊNCIA ARTIFICIAL USANDO
              ATIVIDADES DO DIA A DIA!
            </h1>

            <VideoPlayer
              className="mt-6 w-full max-w-sm"
              src="https://qmtneqdrsogfbvrgblqj.supabase.co/storage/v1/object/public/vsl/vslll.mp4"
            />

            <p className="mt-5 text-lg leading-relaxed font-semibold text-[#2563EB] sm:text-xl">
              Você não precisa programar, criar aplicativos ou ser especialista
              em tecnologia.
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#64748B] sm:text-[1.0625rem]">
              <p>
                Imagine descobrir que atividades comuns, como dobrar roupas,
                lavar louça, organizar objetos e preparar alimentos, podem fazer
                parte de projetos de treinamento de inteligência artificial.
              </p>
              <p>
                Empresas de tecnologia precisam de exemplos reais para ensinar
                seus sistemas a compreender atividades do mundo físico.
              </p>
              <p className="font-medium text-[#111827]">
                E existe uma plataforma que conecta pessoas a esse tipo de
                projeto: a HUB.
              </p>
              <p className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-[#111827]">
                <Smartphone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                  aria-hidden="true"
                />
                <span>
                  O mais interessante? Você pode realizar as gravações
                  utilizando seu próprio celular!
                </span>
              </p>
            </div>

            <div className="mt-8">
              <CtaButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
