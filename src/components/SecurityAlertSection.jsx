import { AlertTriangle, ShieldAlert } from "lucide-react";

export function SecurityAlertSection() {
  return (
    <section id="seguranca" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div
          role="region"
          aria-labelledby="alerta-seguranca-titulo"
          className="rounded-2xl border-2 border-[#F59E0B]/40 bg-[#FEF3C7] p-6 shadow-sm sm:p-10"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#92400E]/10 text-[#92400E]">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>

            <div className="flex-1">
              <h2
                id="alerta-seguranca-titulo"
                className="text-xl leading-snug font-extrabold tracking-tight text-[#92400E] sm:text-2xl"
              >
                ⚠️ ATENÇÃO!{" "}
                <span className="inline-block rounded-md bg-[#92400E] px-2.5 py-0.5 text-white">
                  NUNCA PAGUE PARA TRABALHAR!
                </span>
              </h2>

              <div className="mt-5 space-y-3.5 text-base leading-relaxed font-medium text-[#92400E]">
                <p>
                  Você não deve pagar para começar a participar de projetos de
                  treinamento de inteligência artificial.
                </p>
                <p>
                  Desconfie de qualquer pessoa que peça dinheiro para liberar
                  cadastro, ativar sua conta, garantir aprovação ou liberar
                  tarefas.
                </p>
                <p className="flex items-start gap-2 font-bold">
                  <ShieldAlert
                    className="mt-1 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Nunca faça PIX ou transferência para terceiros prometendo
                    acesso a trabalhos.
                  </span>
                </p>
                <p>
                  Consulte sempre os canais oficiais da plataforma e verifique
                  as condições de participação.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
