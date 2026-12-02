import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Instagram,
  Play,
  Search,
  BarChart3,
  Building2,
  Calendar,
  Compass,
  MapPin,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SafeImage } from '../components/SafeImage';
import { PropertyCard } from '../components/PropertyCard';
import { LeadForm } from '../components/LeadForm';
import {
  ScrollReveal,
  ImageMaskReveal,
  SplitTextReveal,
  ParallaxBackdrop,
  CounterNumber,
} from '../components/MotionPrimitives';

export function HomePage() {
  const { store, navigate, trackEvent } = usePlatform();
  const { settings } = store;

  // Real search filter bar state
  const [txType, setTxType] = useState('venda');
  const [propType, setPropType] = useState('');
  const [city, setCity] = useState('Rio de Janeiro');
  const [neighborhood, setNeighborhood] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [parking, setParking] = useState('');

  // Lux Life #our-listings 3-item carousel + category filter state
  const [listingFilter, setListingFilter] = useState<'all' | 'venda' | 'locacao' | 'Cobertura'>('all');
  const [listingOffset, setListingOffset] = useState(0);

  // Interactive Region & Market Intelligence showcase (.analitics-realtor)
  const [activeRegionSlug, setActiveRegionSlug] = useState<string>(store.regions[0]?.slug || '');

  // Schedule topic (#calendly-section)
  const [consultTopic, setConsultTopic] = useState('Compra Consultiva');

  // Testimonials carousel (.testimonial-review)
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // FAQ state (#accordionscontent)
  const [faqCategory, setFaqCategory] = useState('Todas');
  const [openFaqId, setOpenFaqId] = useState<string | null>(store.faqs[0]?.id || null);

  useEffect(() => {
    trackEvent('page_view', 'home');
  }, [trackEvent]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (txType) params.set('negocio', txType);
    if (propType) params.set('tipo', propType);
    if (city) params.set('cidade', city);
    if (neighborhood) params.set('bairro', neighborhood);
    if (minPrice) params.set('min', minPrice);
    if (maxPrice) params.set('max', maxPrice);
    if (bedrooms) params.set('quartos', bedrooms);
    if (parking) params.set('vagas', parking);
    navigate(`/imoveis?${params.toString()}`);
  };

  const publishedProperties = store.properties.filter((p) => p.status === 'published');

  // Filter exclusive/published listings for Our Exclusive Listings carousel
  const carouselPool = publishedProperties.filter((p) => {
    if (listingFilter === 'venda') return p.transactionType === 'venda';
    if (listingFilter === 'locacao') return p.transactionType === 'locacao';
    if (listingFilter === 'Cobertura') return p.propertyType === 'Cobertura';
    return p.featured || p.exclusive || true;
  });

  const safePool = carouselPool.length > 0 ? carouselPool : publishedProperties;
  const visibleListings = Array.from({ length: Math.min(3, safePool.length) }, (_, idx) => {
    return safePool[(listingOffset + idx) % safePool.length];
  });

  const uniqueNeighborhoods = Array.from(new Set(publishedProperties.map((p) => p.neighborhood)));
  const faqCategories = ['Todas', ...Array.from(new Set(store.faqs.map((f) => f.category)))];
  const filteredFaqs =
    faqCategory === 'Todas' ? store.faqs : store.faqs.filter((f) => f.category === faqCategory);

  const selectedRegion =
    store.regions.find((r) => r.slug === activeRegionSlug) || store.regions[0];
  const regionPropertiesCount = selectedRegion
    ? publishedProperties.filter(
        (p) =>
          p.neighborhood.toLowerCase().includes(selectedRegion.name.toLowerCase().split(' ')[0]) ||
          selectedRegion.name.toLowerCase().includes(p.neighborhood.toLowerCase())
      ).length
    : 0;

  // Real calculated indicators ("By the numbers") — zero fabricated data
  const indicators = [
    {
      label: 'Imóveis no Portfólio',
      value: publishedProperties.length,
      detail: 'Catálogo ativo e verificado',
    },
    {
      label: 'Regiões Atendidas',
      value: store.regions.length,
      detail: 'Barra · Recreio · Freguesia · Barra Olímpica · Zona Sul',
    },
    {
      label: 'Empreendimentos',
      value: store.developments.length,
      detail: 'Lançamentos e prontos selecionados',
    },
    {
      label: 'Estudos & Artigos',
      value: store.articles.length + store.marketReports.length,
      detail: 'Guias e análises de mercado',
    },
    ...(settings.verifiedClientsCount && settings.verifiedClientsCount > 0
      ? [
          {
            label: 'Clientes Atendidos',
            value: settings.verifiedClientsCount,
            detail: 'Registro confirmado pela administração',
          },
        ]
      : []),
    ...(settings.verifiedDealsCount && settings.verifiedDealsCount > 0
      ? [
          {
            label: 'Negociações Concluídas',
            value: settings.verifiedDealsCount,
            detail: 'Histórico comprovado',
          },
        ]
      : []),
  ];

  return (
    <div>
      {/* =====================================================================
          SEÇÃO 01 — #homeBanner: HERO CINEMATOGRÁFICO + EM NÚMEROS ("By the numbers")
         ===================================================================== */}
      <section id="homeBanner" className="relative bg-[#0B192C] text-[#FAF8F5]">
        <div className="relative min-h-[86vh] flex items-end overflow-hidden pt-28 pb-16 md:pb-24">
          <ParallaxBackdrop className="absolute inset-0 w-full h-full z-0">
            <img
              src="/src/assets/images/hero_rio_luxury_penthouse_1796229719931.jpg"
              alt="Terraço panorâmico frente mar no Rio de Janeiro — UP Seven Imóveis RJ"
              className="w-full h-full object-cover object-center hero-ken-burns"
              fetchPriority="high"
              decoding="async"
            />
          </ParallaxBackdrop>
          <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0B192C]/90 via-[#0B192C]/55 to-[#0B192C]/15 pointer-events-none" />
          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0B192C] via-transparent to-[#0B192C]/40 pointer-events-none" />

          <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl space-y-6"
            >
              <p className="text-xs uppercase tracking-[0.26em] text-[#C89D46]">
                UP Seven Imóveis RJ · Barra · Recreio · Freguesia · Barra Olímpica · Zona Sul
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] leading-[1.05] text-white font-normal">
                {settings.heroTitle}
              </h1>
              <p className="text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
                {settings.heroSubtitle}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/imoveis')}
                  className="px-8 py-4 rounded-full bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d8ad56] hover:scale-[1.02] transition-all shadow-lg"
                >
                  Explorar Imóveis
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contato')}
                  className="px-8 py-4 rounded-full border border-white/45 text-white text-xs font-semibold uppercase tracking-[0.18em] hover:bg-white hover:text-[#0B192C] hover:scale-[1.02] transition-all"
                >
                  Fale com Nossa Equipe
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Lux Life "By the numbers" Band anchored directly beneath Hero visual */}
        <div className="bg-[#0B192C] border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10 md:py-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C89D46]">Em Números</p>
                <h2 className="font-serif text-2xl md:text-3xl text-white mt-1">
                  Portfólio ativo na plataforma
                </h2>
              </div>
              <p className="text-xs text-white/55">
                Indicadores reais calculados diretamente dos registros cadastrados.
              </p>
            </div>
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {indicators.slice(0, 4).map((ind) => (
                <li
                  key={ind.label}
                  className="border-t border-white/15 pt-4 flex flex-col justify-between"
                >
                  <span className="font-serif text-4xl md:text-5xl text-[#C89D46] tabular-nums">
                    <CounterNumber value={ind.value} />
                  </span>
                  <span className="mt-2 text-xs md:text-sm font-medium uppercase tracking-wider text-white">
                    {ind.label}
                  </span>
                  <span className="mt-1 text-xs text-white/60">{ind.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 02 — BUSCA IMOBILIÁRIA INTELIGENTE
         ===================================================================== */}
      <section className="bg-[#FAF8F5] border-b border-stone-200 py-8 md:py-10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <form
            onSubmit={handleSearch}
            className="bg-white border border-stone-200 rounded-2xl shadow-md p-6 md:p-8 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B08836] font-medium">
                Busca Imobiliária Direta
              </p>
              <span className="text-xs text-stone-500 tabular-nums">
                {publishedProperties.length} opções publicadas
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-stone-500 mb-1.5">
                  Negociação
                </label>
                <select
                  value={txType}
                  onChange={(e) => setTxType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#0B192C]"
                >
                  <option value="">Comprar ou alugar</option>
                  <option value="venda">Comprar</option>
                  <option value="locacao">Alugar</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-stone-500 mb-1.5">
                  Tipo de imóvel
                </label>
                <select
                  value={propType}
                  onChange={(e) => setPropType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#0B192C]"
                >
                  <option value="">Todos os tipos</option>
                  <option value="Apartamento">Apartamento</option>
                  <option value="Cobertura">Cobertura</option>
                  <option value="Casa">Casa</option>
                  <option value="Terreno">Terreno</option>
                  <option value="Comercial">Comercial</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-stone-500 mb-1.5">
                  Cidade
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Rio de Janeiro"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#0B192C]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-stone-500 mb-1.5">
                  Bairro
                </label>
                <select
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#0B192C]"
                >
                  <option value="">Todos os bairros</option>
                  {uniqueNeighborhoods.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 items-end">
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-stone-500 mb-1.5">
                  Valor mínimo
                </label>
                <input
                  type="number"
                  min={0}
                  placeholder="R$ Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm tabular-nums focus:outline-none focus:border-[#0B192C]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-stone-500 mb-1.5">
                  Valor máximo
                </label>
                <input
                  type="number"
                  min={0}
                  placeholder="R$ Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm tabular-nums focus:outline-none focus:border-[#0B192C]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-stone-500 mb-1.5">
                  Quartos
                </label>
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#0B192C]"
                >
                  <option value="">Qualquer</option>
                  <option value="1">1+ quarto</option>
                  <option value="2">2+ quartos</option>
                  <option value="3">3+ quartos</option>
                  <option value="4">4+ quartos</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-stone-500 mb-1.5">
                  Vagas
                </label>
                <select
                  value={parking}
                  onChange={(e) => setParking(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#0B192C]"
                >
                  <option value="">Qualquer</option>
                  <option value="1">1+ vaga</option>
                  <option value="2">2+ vagas</option>
                  <option value="3">3+ vagas</option>
                </select>
              </div>
              <button
                type="submit"
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0B192C] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#132540] hover:scale-[1.02] transition-all h-[42px] shadow-sm"
              >
                <Search className="w-3.5 h-3.5 text-[#C89D46]" />
                <span>Encontrar Imóvel</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 03 — #our-listings: NOSSOS IMÓVEIS EXCLUSIVOS (Slider 3 Colunas)
         ===================================================================== */}
      <section id="our-listings" className="bg-white py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <p className="text-xs uppercase tracking-[0.26em] text-[#B08836]">Seleção Exclusiva</p>
            <h2 className="font-serif text-3xl md:text-5xl text-[#0B192C] tracking-tight">
              Nossos Imóveis Exclusivos
            </h2>
            <div className="editorial-hairline w-28 mx-auto my-3" />
            <p className="text-sm text-stone-600">
              Seleção de alto padrão com atendimento consultivo na Barra, Recreio, Freguesia, Barra Olímpica e Zona Sul.
            </p>
          </ScrollReveal>

          {/* Filter tabs + Slider Arrows (Lux Life #our-listings rhythm) */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8 mb-8 border-b border-stone-200">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(
                [
                  { id: 'all', label: 'Todos em Destaque' },
                  { id: 'venda', label: 'À Venda' },
                  { id: 'locacao', label: 'Para Locação' },
                  { id: 'Cobertura', label: 'Coberturas' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setListingFilter(tab.id);
                    setListingOffset(0);
                  }}
                  className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all ${
                    listingFilter === tab.id
                      ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-sm'
                      : 'bg-white text-stone-600 border-stone-300 hover:border-[#0B192C]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {safePool.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Imóvel anterior"
                  onClick={() =>
                    setListingOffset((prev) => (prev - 1 + safePool.length) % safePool.length)
                  }
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-stone-300 text-[#0B192C] hover:bg-[#0B192C] hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Próximo imóvel"
                  onClick={() => setListingOffset((prev) => (prev + 1) % safePool.length)}
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-stone-300 text-[#0B192C] hover:bg-[#0B192C] hover:text-white transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${listingFilter}-${listingOffset}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {visibleListings.map((prop) => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => navigate('/imoveis')}
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full bg-[#0B192C] text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#132540] hover:scale-[1.02] transition-all shadow-md"
            >
              <span>Explorar Todos os Imóveis</span>
              <ArrowUpRight className="w-4 h-4 text-[#C89D46]" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 04 — #section-about: SOBRE A UP SEVEN (Dark Atmospheric Asymmetric Split)
         ===================================================================== */}
      <section id="section-about" className="bg-[#0B192C] text-[#FAF8F5] py-20 md:py-28 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative">
              <ImageMaskReveal className="relative min-h-[420px] md:min-h-[500px] rounded-2xl overflow-hidden border border-white/10">
                <SafeImage
                  src="/src/assets/images/institutional_upseven_curadoria_1796229721554.jpg"
                  alt="Atendimento personalizado e consultoria patrimonial na UP Seven Imóveis RJ"
                  className="w-full h-full object-cover reveal-image-zoom hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/55 via-transparent to-transparent pointer-events-none" />
              </ImageMaskReveal>
              <div className="hidden md:block absolute -bottom-4 -right-4 w-40 h-40 rounded-2xl border border-[#C89D46]/35 pointer-events-none" />
            </div>

            <ScrollReveal className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.26em] text-[#C89D46]">
                Sobre a UP Seven Imóveis RJ
              </p>
              <SplitTextReveal
                as="h2"
                text="Seu patrimônio, nossa prioridade. Compra e venda com segurança."
                className="font-serif text-3xl md:text-5xl leading-[1.1] text-white"
              />
              <p className="text-base text-white/80 leading-relaxed max-w-xl">
                Liderada por <strong className="font-semibold text-white">Fábio Soares</strong> e{' '}
                <strong className="font-semibold text-white">Paloma Brasil</strong>, a UP Seven Imóveis RJ oferece
                atendimento personalizado do início ao fim na Barra da Tijuca, Recreio, Freguesia, Barra Olímpica e Zona Sul.
              </p>
              <p className="text-base text-white/75 leading-relaxed max-w-xl">
                Mais do que intermediar negociações, estruturamos decisões patrimoniais com análise técnica de mercado,
                clareza jurídica e acompanhamento próximo para compradores, investidores e proprietários.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#C89D46]">Sócios & Consultoria</p>
                  <p className="text-sm text-white/90 mt-1">Fábio Soares & Paloma Brasil</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#C89D46]">Regiões de Atuação</p>
                  <p className="text-sm text-white/90 mt-1">Barra · Recreio · Freguesia · Zona Sul</p>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/sobre')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase tracking-widest hover:bg-[#d8ad56] hover:scale-[1.02] transition-all"
                >
                  <span>Conhecer a UP Seven</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/equipe')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 text-xs uppercase tracking-widest font-semibold text-white hover:border-[#C89D46] hover:text-[#C89D46] transition-colors"
                >
                  Conhecer a Equipe
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 05 — #news & #ms-forecast: ARTIGOS MAIS LIDOS + RELATÓRIOS & ANÁLISES
          (Lux Life Editorial Horizontal Article Rows + Market Intelligence Table)
         ===================================================================== */}
      <section id="news" className="bg-[#FAF8F5] py-20 md:py-28 border-b border-stone-200">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 space-y-20">
          {/* Artigos Mais Lidos — Horizontal Stacked Lux Life Composition */}
          <div id="nr-articles">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-stone-300 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-[#B08836]">Editorial UP Seven</p>
                <h2 className="font-serif text-3xl md:text-5xl text-[#0B192C] mt-2">
                  Artigos Mais Lidos
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/conteudos')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0B192C] hover:text-[#B08836]"
              >
                <span>Ver todos os artigos</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-stone-200">
              {store.articles.slice(0, 3).map((art, idx) => (
                <ScrollReveal key={art.id} delay={idx * 0.06}>
                  <article
                    onClick={() => navigate(`/blog/${art.slug}`)}
                    className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center cursor-pointer group"
                  >
                    <div className="lg:col-span-7 space-y-3 order-2 lg:order-1">
                      <p className="text-xs text-stone-500">
                        <span className="uppercase tracking-widest text-[#B08836] font-semibold">
                          {art.category}
                        </span>
                        <span className="mx-2">·</span>
                        <span className="tabular-nums">{art.publishedAt}</span>
                      </p>
                      <h3 className="font-serif text-2xl md:text-4xl text-[#0B192C] group-hover:text-[#B08836] transition-colors leading-snug">
                        {art.title}
                      </h3>
                      <p className="text-sm md:text-base text-stone-600 leading-relaxed max-w-2xl">
                        {art.summary}
                      </p>
                      <span className="inline-flex items-center gap-1.5 pt-2 text-xs uppercase tracking-widest font-semibold text-[#0B192C]">
                        <span>Ler análise completa</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#C89D46]" />
                      </span>
                    </div>
                    <div className="lg:col-span-5 order-1 lg:order-2 rounded-2xl overflow-hidden bg-stone-200 h-60 md:h-72 border border-stone-200">
                      <SafeImage
                        src={art.coverImage}
                        alt={art.title}
                        className="w-full h-full object-cover reveal-image-zoom group-hover:scale-105"
                      />
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* #ms-forecast — Relatórios & Análises (Secovi Rio Leblon R$/m²) */}
          {store.marketReports[0] && (
            <div id="ms-forecast" className="pt-8 border-t border-stone-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <ScrollReveal className="lg:col-span-5 space-y-5">
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#B08836]">
                    <BarChart3 className="w-4 h-4" />
                    <span>Relatórios & Análises</span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-5xl text-[#0B192C]">
                    {store.marketReports[0].title}
                  </h2>
                  <p className="text-base text-stone-600 leading-relaxed">
                    {store.marketReports[0].summary}
                  </p>
                  <p className="text-xl font-medium text-[#0B192C] tabular-nums">
                    {store.marketReports[0].headlineMetric}
                  </p>
                  <div className="text-xs text-stone-500 space-y-1 pt-3 border-t border-stone-200">
                    <p>Fonte: {store.marketReports[0].source}</p>
                    <p>Referência: {store.marketReports[0].referenceDate}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/relatorios')}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B192C] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#132540] hover:scale-[1.02] transition-all"
                  >
                    <span>Acessar Relatórios Completos</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C89D46]" />
                  </button>
                </ScrollReveal>

                <ScrollReveal delay={0.1} className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl shadow-sm overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#0B192C] text-white text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-5 py-4 font-medium">Logradouro (Leblon)</th>
                        <th className="px-5 py-4 font-medium text-right">R$/m² Médio</th>
                        <th className="px-5 py-4 font-medium text-right">Podendo Chegar a</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 tabular-nums">
                      {store.marketReports[0].metrics.map((row) => (
                        <tr key={row.street} className="hover:bg-[#FAF8F5] transition-colors">
                          <td className="px-5 py-3.5 font-medium text-[#0B192C]">{row.street}</td>
                          <td className="px-5 py-3.5 text-right text-stone-700">{row.avgPricePerSqm}</td>
                          <td className="px-5 py-3.5 text-right font-semibold text-[#B08836]">{row.peakPricePerSqm}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </ScrollReveal>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 06 — #role-podcast-role: VÍDEOS & TOURS IMOBILIÁRIOS
          (Dark Atmospheric Audiovisual Spotlight)
         ===================================================================== */}
      <section id="role-podcast-role" className="bg-[#0B192C] text-[#FAF8F5] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs uppercase tracking-[0.26em] text-[#C89D46]">
                Biblioteca Audiovisual
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-white">
                Vídeos & Tours Imobiliários
              </h2>
              <p className="text-sm md:text-base text-white/75 leading-relaxed">
                Apresentações guiadas, tours em propriedades e análises diretas de mercado produzidas pela UP Seven
                para decisões seguras sem sair de casa.
              </p>
              <button
                type="button"
                onClick={() => navigate('/videos')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#C89D46] text-[#C89D46] text-xs font-semibold uppercase tracking-widest hover:bg-[#C89D46] hover:text-[#0B192C] transition-all"
              >
                <span>Ver Biblioteca Completa</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              {store.videos.slice(0, 2).map((vid) => (
                <div
                  key={vid.id}
                  onClick={() => navigate('/videos')}
                  className="bg-[#132540] border border-white/10 rounded-2xl cursor-pointer group overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative h-56 overflow-hidden">
                    <SafeImage
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-full h-full object-cover reveal-image-zoom group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full flex items-center justify-center bg-[#0B192C]/90 border border-[#C89D46]/50 text-[#C89D46] group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#0B192C]/90 text-white text-xs font-mono tabular-nums">
                      {vid.duration}
                    </span>
                  </div>
                  <div className="p-6 space-y-1.5">
                    <p className="text-xs uppercase tracking-widest text-[#C89D46]">{vid.category}</p>
                    <h3 className="font-serif text-xl text-white group-hover:text-[#C89D46] transition-colors">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-white/70 line-clamp-2">{vid.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 07 — .analitics-realtor: INTELIGÊNCIA POR REGIÃO & EMPREENDIMENTOS
          (Interactive Split Analytics + Geo & Developments Showcase)
         ===================================================================== */}
      <section className="relative bg-[#132540] text-white py-20 md:py-28 overflow-hidden border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C89D46]">
              Inteligência Geográfica & Lançamentos
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-white">
              Regiões Atendidas & Empreendimentos
            </h2>
            <p className="text-sm text-white/70">
              Explore os bairros de atuação efetiva da UP Seven e conheça projetos selecionados com suporte direto da nossa equipe.
            </p>
          </div>

          {/* Interactive Region Explorer Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#0B192C]/85 border border-white/15 rounded-2xl p-6 md:p-10">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C89D46] mb-3">
                <Compass className="w-4 h-4" />
                <span>Selecione uma região</span>
              </div>
              <div className="space-y-2">
                {store.regions.map((reg) => {
                  const active = selectedRegion?.id === reg.id;
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => setActiveRegionSlug(reg.slug)}
                      className={`w-full text-left px-5 py-3.5 rounded-full border transition-all flex items-center justify-between ${
                        active
                          ? 'bg-[#C89D46] text-[#0B192C] border-[#C89D46] font-semibold'
                          : 'bg-white/5 text-white/85 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <span className="font-serif text-lg md:text-xl">{reg.name}</span>
                      <MapPin className={`w-4 h-4 ${active ? 'text-[#0B192C]' : 'text-[#C89D46]'}`} />
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => navigate('/regioes')}
                className="inline-flex items-center gap-2 pt-3 text-xs uppercase tracking-widest text-[#C89D46] hover:underline"
              >
                <span>Ver todas as regiões</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {selectedRegion && (
              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-6 h-64 md:h-80 rounded-2xl overflow-hidden bg-[#132540]">
                  <SafeImage
                    src={selectedRegion.coverImage}
                    alt={selectedRegion.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-6 space-y-4">
                  <p className="text-xs uppercase tracking-widest text-[#C89D46]">
                    {selectedRegion.city} · {regionPropertiesCount} imóvel(is) ativo(s)
                  </p>
                  <h3 className="font-serif text-3xl text-white">{selectedRegion.name}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{selectedRegion.headline}</p>
                  <ul className="space-y-1.5 text-xs text-white/70">
                    {selectedRegion.highlights.slice(0, 3).map((h) => (
                      <li key={h}>· {h}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => navigate(`/regioes/${selectedRegion.slug}`)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B192C] text-xs font-semibold uppercase tracking-widest hover:bg-[#C89D46] transition-colors"
                  >
                    <span>Guia de {selectedRegion.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Empreendimentos em Destaque */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#C89D46]">Projetos Selecionados</p>
                <h3 className="font-serif text-2xl md:text-4xl text-white mt-1">
                  Empreendimentos em Destaque
                </h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('/empreendimentos')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C89D46] hover:underline"
              >
                <span>Ver todos os empreendimentos</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {store.developments.slice(0, 2).map((dev) => (
                <div
                  key={dev.id}
                  onClick={() => navigate(`/empreendimento/${dev.slug}`)}
                  className="border border-white/15 bg-[#0B192C]/70 rounded-2xl cursor-pointer group grid grid-cols-1 md:grid-cols-12 overflow-hidden hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="md:col-span-5 h-64 md:h-full overflow-hidden">
                    <SafeImage
                      src={dev.images[0]}
                      alt={dev.name}
                      className="w-full h-full object-cover reveal-image-zoom group-hover:scale-105"
                    />
                  </div>
                  <div className="md:col-span-7 p-7 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#C89D46]">
                        {dev.stage} · {dev.neighborhood}
                      </p>
                      <h4 className="font-serif text-2xl text-white mt-2 group-hover:text-[#C89D46] transition-colors">
                        {dev.name}
                      </h4>
                      <p className="text-xs text-white/60 mt-1">{dev.developer}</p>
                      <p className="text-sm text-white/80 mt-3 leading-relaxed line-clamp-3">
                        {dev.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs uppercase tracking-widest text-[#C89D46]">
                      <span>Solicitar apresentação</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 08 — .instagram-section: ACOMPANHE A UP SEVEN
         ===================================================================== */}
      <section id="instagram" className="bg-white py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#B08836]">UP Seven Social Intelligence</p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#0B192C] mt-2">
                Acompanhe a UP Seven
              </h2>
              <p className="text-sm text-stone-600 mt-1.5">
                Publicações oficiais e atualizações de{' '}
                <span className="font-medium text-[#0B192C]">{settings.instagramHandle}</span>.
              </p>
            </div>
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B192C] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#132540] hover:scale-[1.02] transition-all"
            >
              <Instagram className="w-4 h-4 text-[#C89D46]" />
              <span>Seguir no Instagram</span>
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {store.instagramPosts.slice(0, 4).map((post) => (
              <a
                key={post.id}
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#FAF8F5] border border-stone-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden bg-stone-100">
                  <SafeImage
                    src={post.mediaUrl}
                    alt={post.caption}
                    className="w-full h-full object-cover reveal-image-zoom group-hover:scale-105"
                  />
                </div>
                <div className="p-4 md:p-5 space-y-1.5">
                  <p className="text-[11px] uppercase tracking-widest text-[#B08836]">
                    {post.category} · {post.publishedDate}
                  </p>
                  <p className="text-xs md:text-sm text-stone-700 leading-relaxed line-clamp-2">
                    {post.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 09 — #calendly-section: AGENDE UMA CONSULTORIA COM A UP SEVEN
         ===================================================================== */}
      <section id="calendly-section" className="bg-[#132540] text-[#FAF8F5] py-20 md:py-24 border-y border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#C89D46]">
              <Calendar className="w-4 h-4" />
              <span>Atendimento Sob Medida</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl text-white">
              Agende uma Conversa com Nossa Equipe
            </h2>
            <p className="text-sm md:text-base text-white/75">
              Escolha o assunto do atendimento para agendar uma conversa ou visita presencial com Fábio Soares & Paloma Brasil.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-3">
              {['Compra Consultiva', 'Avaliação & Venda', 'Lançamentos', 'Visita Presencial'].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setConsultTopic(topic)}
                  className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider border transition-all ${
                    consultTopic === topic
                      ? 'bg-[#C89D46] text-[#0B192C] border-[#C89D46]'
                      : 'bg-white/5 text-white/80 border-white/20 hover:border-white'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#0B192C] border border-white/15 rounded-2xl p-6 md:p-10">
            <LeadForm
              source={`agendamento-${consultTopic.toLowerCase().replace(/\s+/g, '-')}`}
              defaultInterest={consultTopic}
              submitLabel={`Solicitar Horário — ${consultTopic}`}
              dark
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 10 — .testimonial-review: EXPERIÊNCIAS DE CLIENTES (Slider)
         ===================================================================== */}
      <section className="bg-[#F1EDE5] py-20 border-b border-stone-200">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="text-center mb-10 space-y-2">
            <p className="text-xs uppercase tracking-[0.26em] text-[#B08836]">Relacionamento & Confiança</p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#0B192C]">
              Experiências de Clientes
            </h2>
          </div>

          {store.testimonials.length > 0 ? (
            <div className="bg-white border border-stone-200 rounded-2xl p-8 md:p-12 text-center space-y-6">
              <p className="font-serif italic text-xl md:text-3xl text-[#0B192C] leading-relaxed max-w-3xl mx-auto">
                “{store.testimonials[testimonialIdx % store.testimonials.length].quote}”
              </p>
              <div className="text-xs text-stone-500">
                <p className="font-semibold text-[#0B192C] text-sm">
                  {store.testimonials[testimonialIdx % store.testimonials.length].clientName}
                </p>
                <p className="mt-0.5">
                  {store.testimonials[testimonialIdx % store.testimonials.length].serviceType} ·{' '}
                  {store.testimonials[testimonialIdx % store.testimonials.length].dateLabel}
                </p>
              </div>
              {store.testimonials.length > 1 && (
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    aria-label="Depoimento anterior"
                    onClick={() =>
                      setTestimonialIdx(
                        (prev) => (prev - 1 + store.testimonials.length) % store.testimonials.length
                      )
                    }
                    className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center hover:bg-[#0B192C] hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Próximo depoimento"
                    onClick={() =>
                      setTestimonialIdx((prev) => (prev + 1) % store.testimonials.length)
                    }
                    className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center hover:bg-[#0B192C] hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white border border-stone-200 rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B08836]">
                  <Building2 className="w-4 h-4" />
                  <span>Transparência Editorial</span>
                </div>
                <p className="text-base text-stone-700 leading-relaxed">
                  Publicamos exclusivamente depoimentos reais autorizados por clientes atendidos pela UP Seven Imóveis RJ.
                  Novas avaliações aprovadas no painel administrativo aparecem automaticamente nesta seção.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/contato')}
                className="px-7 py-3 rounded-full border border-[#0B192C] text-xs font-semibold uppercase tracking-widest text-[#0B192C] hover:bg-[#0B192C] hover:text-white transition-colors shrink-0"
              >
                Falar com a equipe
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 11 — #accordionscontent: PERGUNTAS FREQUENTES (Centered Narrow Editorial)
         ===================================================================== */}
      <section id="accordionscontent" className="bg-white py-20 md:py-24">
        <div className="max-w-[1015px] mx-auto px-6 md:px-10">
          <div className="text-center space-y-3 mb-10">
            <p className="text-xs uppercase tracking-[0.26em] text-[#B08836]">Esclarecimentos</p>
            <h2 className="font-serif text-3xl md:text-5xl text-[#0B192C]">FAQ — Perguntas Frequentes</h2>
            <p className="text-sm text-stone-600 max-w-xl mx-auto">
              Respostas objetivas sobre compra, venda, financiamento, documentação e agendamento de visitas.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-3">
              {faqCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFaqCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    faqCategory === cat
                      ? 'bg-[#0B192C] text-white border-[#0B192C]'
                      : 'bg-white text-stone-600 border-stone-300 hover:border-[#0B192C]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="border border-stone-200 rounded-2xl bg-[#FAF8F5] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-[#B08836]">{faq.category}</span>
                      <h3 className="font-serif text-lg md:text-xl text-[#0B192C] mt-0.5">{faq.question}</h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-stone-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0B192C]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 pt-2 text-sm text-stone-600 leading-relaxed border-t border-stone-200/70">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 12 — LISTA VIP + .form-footer ("Ask our team a question")
         ===================================================================== */}
      <section className="relative bg-[#0B192C] text-[#FAF8F5] py-20 md:py-24 overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/src/assets/images/region_barra_coastline_1796229719789.jpg"
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C] via-[#0B192C]/85 to-[#0B192C]/90" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C89D46]">Lista Privada VIP</p>
            <h2 className="font-serif text-3xl md:text-5xl text-white leading-tight">
              Receba Oportunidades Exclusivas
            </h2>
            <p className="text-base text-white/80 leading-relaxed">
              Cadastre seu perfil de busca para receber seleções antecipadas de imóveis, novos lançamentos e relatórios
              da Barra da Tijuca, Recreio, Freguesia, Barra Olímpica e Zona Sul diretamente com Fábio Soares & Paloma Brasil.
            </p>
            <div className="pt-4 border-t border-white/15 space-y-1.5 text-xs text-white/70">
              <p><strong className="text-white">Instagram oficial:</strong> {settings.instagramHandle}</p>
              <p><strong className="text-white">Regiões:</strong> Barra · Recreio · Freguesia · Barra Olímpica · Zona Sul</p>
              {settings.creci && <p><strong className="text-white">CRECI:</strong> {settings.creci}</p>}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0B192C]/90 border border-white/15 rounded-2xl p-6 md:p-9">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C89D46] mb-4">
              Fale com a UP Seven Imóveis RJ
            </p>
            <LeadForm
              source="lista-vip-footer"
              defaultInterest="Lista VIP Oportunidades"
              submitLabel="Entrar para Lista VIP"
              dark
            />
          </div>
        </div>
      </section>
    </div>
  );
}
