import { ArrowUpRight, Check } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SafeImage } from '../components/SafeImage';
import { PropertyCard } from '../components/PropertyCard';
import { LeadForm } from '../components/LeadForm';

export function RegionsListPage() {
  const { store, navigate } = usePlatform();

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Regiões Atendidas</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C]">
            Onde a UP Seven Imóveis RJ atua
          </h1>
          <p className="text-base text-stone-600 leading-relaxed">
            Guias dedicados às regiões de atuação confirmadas pela equipe: Barra da Tijuca, Recreio dos Bandeirantes,
            Freguesia, Barra Olímpica e Zona Sul.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {store.regions.map((r) => (
            <article
              key={r.id}
              onClick={() => navigate(`/regioes/${r.slug}`)}
              className="bg-white border border-stone-200 rounded-2xl cursor-pointer group overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-72 overflow-hidden">
                <SafeImage
                  src={r.coverImage}
                  alt={r.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 space-y-3">
                <p className="text-xs uppercase tracking-widest text-[#B08836]">{r.city}</p>
                <h2 className="font-serif text-3xl text-[#0B192C] group-hover:text-[#B08836] transition-colors">
                  {r.name}
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed">{r.description}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#0B192C] pt-2">
                  Explorar região <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RegionDetailPage({ slug }: { slug: string }) {
  const { store, navigate } = usePlatform();
  const region = store.regions.find((r) => r.slug === slug);

  if (!region) {
    return <RegionsListPage />;
  }

  const regionalProperties = store.properties.filter(
    (p) => p.status === 'published' && (p.regionSlug === region.slug || p.neighborhood.toLowerCase().includes(region.name.toLowerCase().split(' ')[0]))
  );
  const regionalDevs = store.developments.filter(
    (d) => d.published && d.neighborhood.toLowerCase().includes(region.name.toLowerCase().split(' ')[0])
  );

  return (
    <div className="pt-20 pb-24 bg-[#FAF8F5] min-h-screen">
      <section className="relative h-[54vh] min-h-[380px] bg-[#0B192C] flex items-end pb-14">
        <SafeImage
          src={region.coverImage}
          alt={region.name}
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/45 to-transparent" />
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 md:px-10 text-white space-y-2">
          <p className="text-xs uppercase tracking-[0.24em] text-[#C89D46]">Guia Local · {region.city}</p>
          <h1 className="font-serif text-4xl md:text-6xl">{region.name}</h1>
          <p className="text-base md:text-lg text-white/85 max-w-2xl">{region.headline}</p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl text-[#0B192C]">Panorama da Região</h2>
            <p className="text-base text-stone-700 leading-relaxed">{region.description}</p>
            <div className="space-y-2 pt-2">
              {region.highlights.map((h) => (
                <p key={h} className="flex items-center gap-2 text-sm text-[#0B192C]">
                  <Check className="w-4 h-4 text-[#C89D46]" />
                  <span>{h}</span>
                </p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-7 shadow-sm">
            <LeadForm
              source={`regiao-${region.slug}`}
              defaultRegion={region.name}
              title={`Interesse em ${region.name}`}
              submitLabel="Receber Opções na Região"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-3xl text-[#0B192C]">Imóveis disponíveis em {region.name}</h2>
            <button
              type="button"
              onClick={() => navigate(`/imoveis?bairro=${encodeURIComponent(region.name.split(' ')[0])}`)}
              className="px-5 py-2.5 rounded-full border border-[#0B192C] text-xs uppercase tracking-widest font-semibold text-[#0B192C] hover:bg-[#0B192C] hover:text-white transition-colors"
            >
              Ver no catálogo
            </button>
          </div>
          {regionalProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {regionalProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-stone-600 bg-white border border-stone-200 rounded-2xl p-6">
              Consulte nossa equipe via formulário acima para receber opções reservadas nesta região.
            </p>
          )}
        </div>

        {regionalDevs.length > 0 && (
          <div>
            <h2 className="font-serif text-3xl text-[#0B192C] mb-6">Empreendimentos em {region.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {regionalDevs.map((d) => (
                <div
                  key={d.id}
                  onClick={() => navigate(`/empreendimento/${d.slug}`)}
                  className="bg-white border border-stone-200 rounded-2xl p-6 cursor-pointer hover:border-[#0B192C] hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <p className="text-xs uppercase tracking-widest text-[#B08836]">{d.stage}</p>
                  <h3 className="font-serif text-2xl text-[#0B192C] mt-1">{d.name}</h3>
                  <p className="text-sm text-stone-600 mt-2">{d.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
