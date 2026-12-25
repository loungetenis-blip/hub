import { Layers } from "lucide-react";

export function FinalArgumentSection() {
  return (
    <section className="border-t border-slate-100 bg-slate-50/50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
          <Layers className="h-6 w-6" aria-hidden="true" />
        </div>

        <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
          NÃO É SOBRE SER ESPECIALISTA EM TECNOLOGIA. É SOBRE PARTICIPAR DE UMA
          NOVA INDÚSTRIA.
        </h2>

        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
          <p className="font-medium text-[#111827]">
            A inteligência artificial está avançando rapidamente.
          </p>
          <p>
            Enquanto milhões de pessoas utilizam ferramentas de IA, existe também
            uma indústria trabalhando para ensinar essas tecnologias a realizar
            atividades no mundo real.
          </p>
          <p className="font-medium text-[#111827]">
            E você pode conhecer uma das plataformas que trabalham com esse
            tipo de projeto.
          </p>
        </div>
      </div>
    </section>
  );
}
