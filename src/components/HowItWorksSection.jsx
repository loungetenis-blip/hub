import {
  CheckCircle2,
  ClipboardList,
  Smartphone,
  UserPlus,
  Video,
} from "lucide-react";

const STEPS = [
  {
    number: "1",
    title: "1. Conheça a HUB",
    description: "Faça seu cadastro e confira os requisitos de participação.",
    Icon: UserPlus,
  },
  {
    number: "2",
    title: "2. Prepare seu celular",
    description:
      "Conheça o processo de gravação e as orientações para participar dos projetos.",
    Icon: Smartphone,
  },
  {
    number: "3",
    title: "3. Escolha suas atividades",
    description:
      "Confira os projetos disponíveis e as respectivas remunerações.",
    Icon: ClipboardList,
  },
  {
    number: "4",
    title: "4. Grave e envie",
    description: "Realize as tarefas seguindo as instruções da plataforma.",
    Icon: Video,
  },
  {
    number: "5",
    title: "5. Aguarde a aprovação",
    description:
      "As gravações passam por análise. Somente o conteúdo aprovado gera remuneração.",
    Icon: CheckCircle2,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="border-t border-slate-100 bg-slate-50/50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-[#111827] sm:text-3xl">
            COMO TRANSFORMAR ESSA OPORTUNIDADE EM UMA POSSIBILIDADE DE RENDA?
          </h2>
        </div>

        <div className="relative mx-auto mt-12 max-w-4xl">
          {/* Linha de conexão vertical discreta no desktop/mobile */}
          <div
            className="absolute top-8 bottom-8 left-7 hidden w-px bg-slate-200 sm:block"
            aria-hidden="true"
          />

          <ol className="space-y-5 sm:space-y-6">
            {STEPS.map(({ number, title, description, Icon }) => (
              <li
                key={number}
                className="relative flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-shadow duration-200 hover:shadow-md sm:flex-row sm:items-center sm:gap-6 sm:p-6"
              >
                <div className="flex items-center gap-4 sm:shrink-0">
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] font-['Plus_Jakarta_Sans'] text-2xl font-extrabold text-[#2563EB]">
                    {number}
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-[#64748B] sm:hidden">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#111827]">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-[#64748B]">
                    {description}
                  </p>
                </div>

                <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-[#2563EB] sm:flex">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
