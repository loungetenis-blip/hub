import { Eye } from "lucide-react";
import { CtaButton } from "./CtaButton";

export function OpportunitySection() {
  return (
    <section
      id="oportunidade"
      className="border-t border-slate-100 bg-slate-50/50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Imagem ilustrativa de atividade real */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/5">
              <img
                src="/images/explain-folding.jpg"
                alt="Pessoa realizando atividade cotidiana de dobrar roupas"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Explicação */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </div>

            <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              MAS POR QUE ALGUÉM PAGARIA PARA VOCÊ GRAVAR ATIVIDADES DO
              COTIDIANO?
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#64748B] sm:text-[1.0625rem]">
              <p className="font-medium text-[#111827]">
                Imagine um robô tentando aprender a dobrar uma camiseta.
              </p>
              <p className="font-semibold text-[#2563EB]">
                Como ele vai aprender?
              </p>
              <p>
                Ele precisa observar pessoas reais executando essa tarefa,
                entender os movimentos das mãos, reconhecer objetos e aprender a
                sequência das ações.
              </p>
              <p className="font-medium text-[#111827]">
                É aí que entram os vídeos gravados por pessoas.
              </p>
              <p>
                Empresas de inteligência artificial precisam desses exemplos
                para desenvolver sistemas capazes de compreender e executar
                atividades no mundo físico.
              </p>
              <p>E esses exemplos precisam vir de algum lugar.</p>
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
