import { Heart, ArrowUpRight, MessageCircle } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SafeImage } from './SafeImage';
import { formatBRL, buildWhatsAppLink } from '../utils/formatters';
import type { Property } from '../types/domain';

interface PropertyCardProps {
  property: Property;
  large?: boolean;
  listMode?: boolean;
}

export function PropertyCard({ property, large = false, listMode = false }: PropertyCardProps) {
  const { store, navigate, favorites, toggleFavorite, trackEvent } = usePlatform();
  const isFav = favorites.includes(property.id);

  const wa = buildWhatsAppLink(
    store.settings.whatsappNumber,
    `Olá! Encontrei o imóvel ${property.title} (${property.code}) no site da UP Seven Imóveis RJ e gostaria de receber mais informações.`,
    store.settings.instagramUrl
  );

  const metaItems = [
    `${property.builtArea || property.totalArea} m²`,
    `${property.bedrooms} quartos`,
    property.suites > 0 ? `${property.suites} suítes` : null,
    `${property.parkingSpaces} vagas`,
  ].filter(Boolean);

  return (
    <article
      className={`group bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:border-[#C89D46]/60 ${
        listMode ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col'
      }`}
    >
      <div
        onClick={() => navigate(`/imovel/${property.slug}`)}
        className={`relative overflow-hidden cursor-pointer bg-stone-100 ${
          listMode
            ? 'md:col-span-5 h-64 md:h-full'
            : large
            ? 'h-80 md:h-[420px]'
            : 'h-64 md:h-72'
        }`}
      >
        <SafeImage
          src={property.images[0]}
          alt={property.title}
          fallbackLabel={property.neighborhood}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(property.id);
          }}
          aria-label={isFav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center bg-[#0B192C]/80 text-white hover:bg-[#0B192C] transition-colors"
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-[#C89D46] text-[#C89D46]' : ''}`} />
        </button>
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/95">
          <span className="uppercase tracking-widest font-medium">
            {property.transactionType === 'venda' ? 'Venda' : 'Locação'} · {property.propertyType}
          </span>
          <span className="font-mono text-white/80">{property.code}</span>
        </div>
      </div>

      <div className={`p-6 flex flex-col justify-between flex-1 ${listMode ? 'md:col-span-7 md:p-8' : ''}`}>
        <div>
          <p className="text-xs uppercase tracking-widest text-[#B08836]">
            {property.neighborhood} · {property.city}
          </p>
          <h3
            onClick={() => navigate(`/imovel/${property.slug}`)}
            className={`font-serif text-[#0B192C] mt-1.5 cursor-pointer group-hover:text-[#B08836] transition-colors ${
              large ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
            }`}
          >
            {property.title}
          </h3>

          <p className="mt-3 text-xl md:text-2xl font-medium text-[#0B192C] tabular-nums">
            {formatBRL(property.price)}
            {property.transactionType === 'locacao' && property.price > 0 && (
              <span className="text-xs font-normal text-stone-500 ml-1">/mês</span>
            )}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-stone-500 tabular-nums">
            {metaItems.map((m, idx) => (
              <span key={m} className="inline-flex items-center gap-2.5">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{m}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(`/imovel/${property.slug}`)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest text-[#0B192C] bg-stone-100 hover:bg-[#0B192C] hover:text-white transition-colors"
          >
            <span>Ver detalhes</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <a
            href={wa.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', property.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-300 text-xs font-medium text-[#0B192C] hover:border-[#0B192C] hover:bg-[#0B192C] hover:text-white transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{wa.isWhatsApp ? 'WhatsApp' : 'Consultar'}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
