import { Cpu, Smartphone } from "lucide-react";
import { CtaButton } from "./CtaButton";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna de texto + CTA (sempre primeiro no mobile) */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] sm:text-sm">
              <Cpu className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Inteligência Artificial</span>
            </div>

            <h1 className="text-3xl leading-[1.12] font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-[2.75rem]">
              ESTÃO PAGANDO PESSOAS PARA ENSINAR INTELIGÊNCIA ARTIFICIAL USANDO
              ATIVIDADES DO DIA A DIA!
            </h1>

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

          {/* Coluna da imagem em primeira pessoa (mãos visíveis) */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 shadow-lg shadow-slate-900/5">
              <img
                src="/images/hero-pov.jpg"
                alt="Visão em primeira pessoa das mãos dobrando uma camiseta sobre uma mesa iluminada"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
