import { CtaButton } from "./CtaButton";

export function FinalCtaSection() {
  return (
    <section className="border-t border-slate-100 bg-white py-16 pb-28 sm:py-20 sm:pb-24 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-lg shadow-slate-900/5 sm:p-12">
          <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
            SUA PRÓXIMA DESCOBERTA PODE COMEÇAR AQUI!
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
            Acesse a HUB, conheça as oportunidades disponíveis e confira se você
            atende aos requisitos para participar.
          </p>

          <p className="mt-4 text-sm font-bold tracking-wide text-[#2563EB] sm:text-base">
            CLIQUE NO BOTÃO ABAIXO E DESCUBRA COMO FUNCIONA!
          </p>

          <div className="mt-8 flex justify-center">
            <CtaButton />
          </div>

          <p className="mx-auto mt-6 max-w-lg text-xs leading-relaxed text-[#64748B] sm:text-sm">
            Cadastro sujeito aos requisitos da plataforma. Projetos, tarefas e
            remunerações dependem de disponibilidade e aprovação.
          </p>
        </div>
      </div>
    </section>
  );
}
