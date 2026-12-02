import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  MessageCircle,
  Check,
  MapPin,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SafeImage } from '../components/SafeImage';
import { PropertyCard } from '../components/PropertyCard';
import { LeadForm } from '../components/LeadForm';
import { VirtualTourViewer } from '../components/VirtualTourViewer';
import { formatBRL, buildWhatsAppLink } from '../utils/formatters';

export function PropertyDetailPage({ slug }: { slug: string }) {
  const { store, navigate, trackEvent } = usePlatform();
  const property = store.properties.find((p) => p.slug === slug && p.status === 'published');

  const [activeImg, setActiveImg] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImg(0);
    if (property) {
      trackEvent('property_view', property.id);
    }
  }, [property, trackEvent]);

  if (!property) {
    return (
      <div className="pt-32 pb-24 max-w-[1440px] mx-auto px-6 md:px-10 text-center space-y-4">
        <h1 className="font-serif text-4xl text-[#0B192C]">Imóvel não encontrado ou indisponível</h1>
        <p className="text-sm text-stone-600">Este imóvel pode ter sido despublicado ou negociado.</p>
        <button
          type="button"
          onClick={() => navigate('/imoveis')}
          className="px-7 py-3 rounded-full bg-[#0B192C] text-white text-xs uppercase tracking-widest"
        >
          Voltar ao Catálogo
        </button>
      </div>
    );
  }

  const images = property.images.length > 0 ? property.images : ['/src/assets/images/property_leblon_residence_1796229720144.jpg'];
  const wa = buildWhatsAppLink(
    store.settings.whatsappNumber,
    `Olá! Encontrei o imóvel ${property.title} (${property.code}) no site da UP Seven Imóveis RJ e gostaria de receber mais informações.`,
    store.settings.instagramUrl
  );

  const similar = store.properties
    .filter((p) => p.id !== property.id && p.status === 'published')
    .slice(0, 2);

  return (
    <div className="pt-24 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Breadcrumb */}
        <div className="py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500">
          <button
            type="button"
            onClick={() => navigate('/imoveis')}
            className="inline-flex items-center gap-1.5 text-[#0B192C] font-medium hover:text-[#B08836]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao catálogo</span>
          </button>
          <span className="font-mono">Código: {property.code}</span>
        </div>

        {/* Galeria Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
          <div className="lg:col-span-9 relative h-[360px] md:h-[540px] rounded-2xl bg-stone-200 overflow-hidden group">
            <SafeImage
              src={images[activeImg]}
              alt={property.title}
              priority
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Abrir galeria em tela cheia"
              className="absolute bottom-4 right-4 px-5 py-2.5 rounded-full bg-[#0B192C]/85 text-white text-xs uppercase tracking-wider inline-flex items-center gap-1.5 hover:bg-[#0B192C] transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#C89D46]" />
              <span>Tela cheia</span>
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveImg((i) => (i - 1 + images.length) % images.length)}
                  aria-label="Foto anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#0B192C] flex items-center justify-center shadow-md hover:bg-white transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImg((i) => (i + 1) % images.length)}
                  aria-label="Próxima foto"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#0B192C] flex items-center justify-center shadow-md hover:bg-white transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <div className="lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-3">
            {images.slice(0, 4).map((img, idx) => (
              <button
                key={img + idx}
                type="button"
                onClick={() => setActiveImg(idx)}
                className={`h-24 lg:h-32 rounded-xl overflow-hidden border-2 transition-all ${
                  activeImg === idx ? 'border-[#C89D46]' : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <SafeImage src={img} alt={`${property.title} foto ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Main Content + Sidebar Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-10">
            <div className="border-b border-stone-200 pb-8 space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B08836]">
                {property.transactionType === 'venda' ? 'Venda' : 'Locação'} · {property.propertyType} · {property.neighborhood}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C] leading-tight">
                {property.title}
              </h1>
              <p className="inline-flex items-center gap-1.5 text-sm text-stone-600">
                <MapPin className="w-4 h-4 text-[#B08836]" />
                <span>{property.address || `${property.neighborhood}, ${property.city}`}</span>
              </p>

              <div className="pt-4 flex flex-wrap items-baseline gap-6">
                <p className="font-serif text-4xl text-[#0B192C] tabular-nums">
                  {formatBRL(property.price)}
                  {property.transactionType === 'locacao' && property.price > 0 && (
                    <span className="text-sm font-sans text-stone-500 ml-1">/mês</span>
                  )}
                </p>
                {property.condoFee > 0 && (
                  <span className="text-sm text-stone-600 tabular-nums">
                    Condomínio: {formatBRL(property.condoFee)}
                  </span>
                )}
                {property.iptu > 0 && (
                  <span className="text-sm text-stone-600 tabular-nums">
                    IPTU: {formatBRL(property.iptu)}
                  </span>
                )}
              </div>
            </div>

            {/* Technical Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-4 border-b border-stone-200 tabular-nums">
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-500">Área construída</p>
                <p className="font-serif text-2xl text-[#0B192C] mt-1">{property.builtArea || '-'} m²</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-500">Quartos / Suítes</p>
                <p className="font-serif text-2xl text-[#0B192C] mt-1">
                  {property.bedrooms} ({property.suites} suítes)
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-500">Banheiros</p>
                <p className="font-serif text-2xl text-[#0B192C] mt-1">{property.bathrooms}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-500">Vagas</p>
                <p className="font-serif text-2xl text-[#0B192C] mt-1">{property.parkingSpaces}</p>
              </div>
            </div>

            {/* Descrição */}
            <div className="space-y-3">
              <h2 className="font-serif text-3xl text-[#0B192C]">Apresentação do Imóvel</h2>
              <p className="text-base text-stone-700 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Características & Diferenciais */}
            {(property.features.length > 0 || property.differentials.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                {property.features.length > 0 && (
                  <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3">
                    <h3 className="font-serif text-2xl text-[#0B192C]">Características</h3>
                    <ul className="space-y-2 text-sm text-stone-700">
                      {property.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#C89D46] shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {property.differentials.length > 0 && (
                  <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3">
                    <h3 className="font-serif text-2xl text-[#0B192C]">Diferenciais</h3>
                    <ul className="space-y-2 text-sm text-stone-700">
                      {property.differentials.map((d) => (
                        <li key={d} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#C89D46] shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Tour Panorâmico Interativo Three.js */}
            {property.virtualTourUrl && (
              <div className="space-y-4 pt-4">
                <h2 className="font-serif text-3xl text-[#0B192C]">Tour Panorâmico Interativo</h2>
                <VirtualTourViewer imageUrl={images[0]} title={property.title} />
              </div>
            )}

            {/* Vídeo quando houver */}
            {property.videoUrl && (
              <div className="space-y-3">
                <h2 className="font-serif text-3xl text-[#0B192C]">Vídeo do Imóvel</h2>
                <a
                  href={property.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-7 py-3.5 rounded-full bg-[#0B192C] text-white text-xs uppercase tracking-widest hover:bg-[#132540]"
                >
                  Assistir apresentação em vídeo
                </a>
              </div>
            )}
          </div>

          {/* Sidebar CTA & Lead Form */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-[#0B192C] text-white rounded-2xl p-7 space-y-4">
              <p className="text-xs uppercase tracking-widest text-[#C89D46]">Atendimento Direto</p>
              <h3 className="font-serif text-2xl">Converse sobre este imóvel</h3>
              <p className="text-xs text-white/75 leading-relaxed">
                Código {property.code} · {property.neighborhood}. Receba informações completas e agende uma visita privativa.
              </p>
              <a
                href={wa.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', property.id)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase tracking-widest hover:bg-[#d8ad56] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{wa.isWhatsApp ? 'Atendimento via WhatsApp' : 'Consultar via Instagram'}</span>
              </a>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-7">
              <LeadForm
                source={`imovel-${property.code}`}
                propertyTitle={`${property.title} (${property.code})`}
                defaultInterest="Agendar visita"
                defaultRegion={property.neighborhood}
                title="Solicitar dossiê ou visita"
                submitLabel="Enviar Solicitação"
              />
            </div>
          </aside>
        </div>

        {/* Semelhantes */}
        {similar.length > 0 && (
          <div className="mt-20 pt-14 border-t border-stone-200">
            <h2 className="font-serif text-3xl text-[#0B192C] mb-8">Outras oportunidades selecionadas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {similar.map((s) => (
                <PropertyCard key={s.id} property={s} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Fechar tela cheia"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 hover:text-[#C89D46] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={images[activeImg]}
            alt={property.title}
            className="max-h-[88vh] max-w-[92vw] object-contain rounded-xl"
          />
        </div>
      )}
    </div>
  );
}
