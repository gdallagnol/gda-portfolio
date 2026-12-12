import { productDesign, type Project } from '@i18n/projects';
import { ui, defaultLang } from '@i18n/ui';

type Lang = keyof typeof ui;

function localize(path: string, lang: Lang) {
  return lang === defaultLang ? path : `/${lang}${path}`;
}

/**
 * Botão sobre a imagem do card. Sempre visível, para funcionar no toque.
 * Em telas com ponteiro, expande de pílula para círculo e inverte as cores.
 */
function OpenBadge({ label }: { label: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-5 right-5 z-10 flex h-11 w-16 items-center justify-center rounded-full bg-white text-cold-gray shadow-sm transition-[width,background-color,color] duration-300 ease-out group-hover:w-11 group-hover:bg-cold-gray group-hover:text-white motion-reduce:transition-none"
      title={label}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Card({ project, lang }: { project: Project; lang: Lang }) {
  const openLabel = ui[lang]['card.open'] ?? ui[defaultLang]['card.open'];

  // Sem link, a imagem fica estática. Com link, ganha o zoom no hover.
  const imgClass = 'block w-full rounded-2xl';
  const zoomClass =
    'block w-full rounded-2xl transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100';

  const media = (className: string) =>
    project.imageSquare ? (
      <picture>
        <source srcSet={project.imageSquare.src} media="(min-width: 768px)" />
        <source srcSet={project.image.src} media="(max-width: 767px)" />
        <img src={project.image.src} alt="" className={className} />
      </picture>
    ) : (
      <img src={project.image.src} alt="" className={className} />
    );

  const text = (
    <>
      <p className="flex flex-wrap gap-x-5 gap-y-1 text-blue-gray text-sm">
        {project.tags[lang].split('|').map((tag) => (
          <span key={tag}>{tag.trim()}</span>
        ))}
      </p>
      <p className="text-blue-gray text-lg font-light">{project.client}</p>
      <p className="text-cold-gray text-2xl font-light">{project.headline[lang]}</p>
    </>
  );

  if (!project.path) {
    return (
      <div className="block space-y-4">
        {media(imgClass)}
        {text}
      </div>
    );
  }

  return (
    <a className="group block space-y-4" href={localize(project.path, lang)}>
      <span className="relative block overflow-hidden rounded-2xl leading-none">
        {media(zoomClass)}
        <OpenBadge label={openLabel} />
      </span>
      {text}
    </a>
  );
}

/**
 * Lista de projetos da home. Mostra so Product Design.
 * Os cases de branding continuam publicados e acessiveis por link direto,
 * mas saem da home para manter o foco em UX, pesquisa e Service Design.
 */
export function Tabs({ lang = defaultLang }: { lang?: Lang }) {
  const title = ui[lang]['tabs.product'] ?? ui[defaultLang]['tabs.product'];

  return (
    <section aria-labelledby="projects-title">
      <h2 id="projects-title" className="flex items-center gap-2 text-base text-blue-gray">
        {title}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </h2>
      <div className="mt-10 space-y-20">
        {productDesign.map((project) => (
          <Card key={project.id} project={project} lang={lang} />
        ))}
      </div>
    </section>
  );
}