import { useState } from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SafeImage } from '../components/SafeImage';
import { LeadForm } from '../components/LeadForm';
import { formatBRL, buildWhatsAppLink } from '../utils/formatters';

export function DevelopmentsListPage() {
  const { store, queryParams, navigate } = usePlatform();
  const [stageFilter, setStageFilter] = useState(queryParams.get('estagio') || 'Todos');

  const stages = ['Todos', 'Lançamento', 'Em construção', 'Pronto para morar', 'Projeto especial'];
  const list = store.developments.filter(
    (d) => d.published && (stageFilter === 'Todos' || d.stage === stageFilter)
  );

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Empreendimentos</p>
            <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C] mt-2">
              Lançamentos e Projetos Selecionados
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {stages.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(st)}
                className={`px-5 py-2.5 rounded-full text-xs font-medium border transition-colors ${
                  stageFilter === st
                    ? 'bg-[#0B192C] text-white border-[#0B192C]'
                    : 'bg-white text-stone-700 border-stone-300 hover:border-[#0B192C]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {list.map((dev) => (
            <article
              key={dev.id}
              onClick={() => navigate(`/empreendimento/${dev.slug}`)}
              className="bg-white border border-stone-200 rounded-2xl cursor-pointer group overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-72 overflow-hidden">
                <SafeImage
                  src={dev.images[0]}
                  alt={dev.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 space-y-3">
                <p className="text-xs uppercase tracking-widest text-[#B08836]">
                  {dev.stage} · {dev.neighborhood}
                </p>
                <h2 className="font-serif text-3xl text-[#0B192C]">{dev.name}</h2>
                <p className="text-xs text-stone-500">{dev.developer}</p>
                <p className="text-sm text-stone-600 leading-relaxed">{dev.description}</p>
                <div className="pt-3 flex items-center justify-between border-t border-stone-100">
                  <span className="text-sm font-medium text-[#0B192C] tabular-nums">
                    {dev.startingPrice > 0 ? `A partir de ${formatBRL(dev.startingPrice)}` : 'Tabela sob consulta'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest font-semibold text-[#0B192C]">
                    Ver projeto <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DevelopmentDetailPage({ slug }: { slug: string }) {
  const { store, trackEvent } = usePlatform();
  const dev = store.developments.find((d) => d.slug === slug);

  if (!dev) return <DevelopmentsListPage />;

  const wa = buildWhatsAppLink(
    store.settings.whatsappNumber,
    `Olá! Gostaria de receber informações e plantas do empreendimento ${dev.name} pelo site da UP Seven Imóveis RJ.`,
    store.settings.instagramUrl
  );

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">
              {dev.stage} · {dev.neighborhood}
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C]">{dev.name}</h1>
            <p className="text-sm text-stone-500">{dev.developer}</p>
            <p className="text-base text-stone-700 leading-relaxed">{dev.description}</p>
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <a
                href={wa.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', dev.id)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B192C] text-white text-xs uppercase tracking-widest hover:bg-[#132540] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C89D46]" />
                <span>{wa.isWhatsApp ? 'Consultar no WhatsApp' : 'Consultar no Instagram'}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 h-[400px] rounded-2xl overflow-hidden bg-stone-200 shadow-lg">
            <SafeImage src={dev.images[0]} alt={dev.name} className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-stone-200 rounded-2xl p-8 space-y-4">
              <h2 className="font-serif text-3xl text-[#0B192C]">Tipologias e Plantas</h2>
              <ul className="space-y-2 text-sm text-stone-700">
                {dev.typologies.map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C89D46]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-stone-500 pt-2">{dev.floorPlanNotes}</p>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-8 space-y-4">
              <h2 className="font-serif text-3xl text-[#0B192C]">Diferenciais do Projeto</h2>
              <ul className="space-y-2 text-sm text-stone-700">
                {dev.differentials.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C89D46]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
            <LeadForm
              source={`empreendimento-${dev.slug}`}
              propertyTitle={dev.name}
              defaultRegion={dev.neighborhood}
              title="Receber apresentação completa"
              submitLabel="Solicitar Material"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
