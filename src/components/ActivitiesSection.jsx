import {
  Camera,
  Droplets,
  LayoutGrid,
  Shirt,
  Sparkles,
  Utensils,
  Wrench,
} from "lucide-react";

const ACTIVITIES = [
  {
    title: "Dobrar roupas.",
    image: "/images/activity-roupas.jpg",
    alt: "Mãos dobrando roupas limpas sobre uma superfície clara",
    Icon: Shirt,
  },
  {
    title: "Organizar objetos.",
    image: "/images/activity-objetos.jpg",
    alt: "Mãos organizando cadernos e objetos sobre uma mesa branca",
    Icon: LayoutGrid,
  },
  {
    title: "Preparar alimentos.",
    image: "/images/activity-alimentos.jpg",
    alt: "Mãos preparando vegetais frescos em tábua de madeira",
    Icon: Utensils,
  },
  {
    title: "Lavar louças.",
    image: "/images/activity-loucas.jpg",
    alt: "Mãos lavando prato de cerâmica na pia da cozinha",
    Icon: Droplets,
  },
  {
    title: "Limpar ambientes.",
    image: "/images/activity-limpar.jpg",
    alt: "Pessoa limpando superfície com pano",
    Icon: Sparkles,
  },
  {
    title: "Realizar atividades manuais.",
    image: "/images/activity-manuais.jpg",
    alt: "Mãos realizando montagem manual simples com ferramenta sobre mesa",
    Icon: Wrench,
  },
];

export function ActivitiesSection() {
  return (
    <section id="atividades" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-[#111827] sm:text-3xl">
            VEJA ALGUMAS ATIVIDADES QUE PODEM FAZER PARTE DESSES PROJETOS:
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {ACTIVITIES.map(({ title, image, alt, Icon }) => (
            <article
              key={title}
              className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/30 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={image}
                  alt={alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center gap-3 p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-[#111827]">{title}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#2563EB]/15 bg-[#EFF6FF]/60 p-6 sm:p-7">
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-xs">
              <Camera className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-2 text-base leading-relaxed text-[#111827]">
              <p>
                Você registra as atividades em primeira pessoa, seguindo as
                orientações de cada tarefa.
              </p>
              <p className="text-[#64748B]">
                Não precisa aparecer na câmera. O objetivo é registrar as mãos e
                os movimentos durante a execução.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
