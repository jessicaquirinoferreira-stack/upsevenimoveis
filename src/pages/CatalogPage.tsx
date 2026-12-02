import { useState, useMemo, useEffect } from 'react';
import { LayoutGrid, List, Share2, Check, SlidersHorizontal, Heart } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { PropertyCard } from '../components/PropertyCard';

export function CatalogPage() {
  const { store, queryParams, navigate, favorites, trackEvent } = usePlatform();

  const [negocio, setNegocio] = useState(queryParams.get('negocio') || '');
  const [tipo, setTipo] = useState(queryParams.get('tipo') || '');
  const [cidade, setCidade] = useState(queryParams.get('cidade') || '');
  const [bairro, setBairro] = useState(queryParams.get('bairro') || '');
  const [minPrice, setMinPrice] = useState(queryParams.get('min') || '');
  const [maxPrice, setMaxPrice] = useState(queryParams.get('max') || '');
  const [quartos, setQuartos] = useState(queryParams.get('quartos') || '');
  const [suites, setSuites] = useState(queryParams.get('suites') || '');
  const [banheiros, setBanheiros] = useState(queryParams.get('banheiros') || '');
  const [vagas, setVagas] = useState(queryParams.get('vagas') || '');
  const [minArea, setMinArea] = useState(queryParams.get('area') || '');
  const [onlyExclusive, setOnlyExclusive] = useState(queryParams.get('exclusivo') === 'true');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const [copied, setCopied] = useState(false);

  const pageSize = 6;

  useEffect(() => {
    trackEvent('page_view', 'catalog');
  }, [trackEvent]);

  // Sync URL query params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (negocio) params.set('negocio', negocio);
    if (tipo) params.set('tipo', tipo);
    if (cidade) params.set('cidade', cidade);
    if (bairro) params.set('bairro', bairro);
    if (minPrice) params.set('min', minPrice);
    if (maxPrice) params.set('max', maxPrice);
    if (quartos) params.set('quartos', quartos);
    if (suites) params.set('suites', suites);
    if (banheiros) params.set('banheiros', banheiros);
    if (vagas) params.set('vagas', vagas);
    if (minArea) params.set('area', minArea);
    if (onlyExclusive) params.set('exclusivo', 'true');
    const qs = params.toString();
    const targetUrl = qs ? `/imoveis?${qs}` : '/imoveis';
    if (window.location.pathname + window.location.search !== targetUrl) {
      window.history.replaceState({}, '', targetUrl);
    }
  }, [negocio, tipo, cidade, bairro, minPrice, maxPrice, quartos, suites, banheiros, vagas, minArea, onlyExclusive]);

  const publishedProperties = useMemo(
    () => store.properties.filter((p) => p.status === 'published'),
    [store.properties]
  );

  const neighborhoods = useMemo(
    () => Array.from(new Set(publishedProperties.map((p) => p.neighborhood))),
    [publishedProperties]
  );

  const filtered = useMemo(() => {
    const list = publishedProperties.filter((p) => {
      if (negocio && p.transactionType !== negocio) return false;
      if (tipo && p.propertyType !== tipo) return false;
      if (cidade && !p.city.toLowerCase().includes(cidade.toLowerCase())) return false;
      if (bairro && p.neighborhood.toLowerCase() !== bairro.toLowerCase()) return false;
      if (minPrice && p.price > 0 && p.price < Number(minPrice)) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      if (quartos && p.bedrooms < Number(quartos)) return false;
      if (suites && p.suites < Number(suites)) return false;
      if (banheiros && p.bathrooms < Number(banheiros)) return false;
      if (vagas && p.parkingSpaces < Number(vagas)) return false;
      if (minArea && Math.max(p.builtArea, p.totalArea) < Number(minArea)) return false;
      if (onlyExclusive && !p.exclusive) return false;
      if (onlyFavorites && !favorites.includes(p.id)) return false;
      if (searchText.trim()) {
        const q = searchText.toLowerCase();
        const hay = `${p.title} ${p.code} ${p.neighborhood} ${p.city} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'area-desc') sorted.sort((a, b) => b.builtArea - a.builtArea);
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    return sorted;
  }, [
    publishedProperties,
    negocio,
    tipo,
    cidade,
    bairro,
    minPrice,
    maxPrice,
    quartos,
    suites,
    banheiros,
    vagas,
    minArea,
    onlyExclusive,
    onlyFavorites,
    favorites,
    searchText,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const resetFilters = () => {
    setNegocio('');
    setTipo('');
    setCidade('');
    setBairro('');
    setMinPrice('');
    setMaxPrice('');
    setQuartos('');
    setSuites('');
    setBanheiros('');
    setVagas('');
    setMinArea('');
    setOnlyExclusive(false);
    setOnlyFavorites(false);
    setSearchText('');
    setPage(1);
    navigate('/imoveis');
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="border-b border-stone-200 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Catálogo Imobiliário</p>
            <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C] mt-2">
              Imóveis Selecionados no Rio de Janeiro
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setOnlyFavorites((v) => !v);
                setPage(1);
              }}
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-medium border transition-colors ${
                onlyFavorites
                  ? 'bg-[#0B192C] text-white border-[#0B192C]'
                  : 'bg-white text-stone-700 border-stone-300'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-[#C89D46]" />
              <span>Favoritos ({favorites.length})</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-medium bg-white border border-stone-300 text-stone-700 hover:border-[#0B192C] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link copiado' : 'Compartilhar busca'}</span>
            </button>

            <div className="flex border border-stone-300 bg-white rounded-full p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Visualização em grade"
                className={`p-2 rounded-full transition-colors ${viewMode === 'grid' ? 'bg-[#0B192C] text-white' : 'text-stone-600'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="Visualização em lista"
                className={`p-2 rounded-full transition-colors ${viewMode === 'list' ? 'bg-[#0B192C] text-white' : 'text-stone-600'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3 bg-white border border-stone-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#0B192C]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C89D46]" />
                Filtros
              </span>
              <button type="button" onClick={resetFilters} className="text-xs text-[#B08836] hover:underline">
                Limpar
              </button>
            </div>

            <div className="space-y-3.5 text-sm">
              <input
                type="text"
                placeholder="Buscar por código, título ou bairro"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#0B192C]"
              />

              <select
                value={negocio}
                onChange={(e) => {
                  setNegocio(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-[#0B192C]"
              >
                <option value="">Venda e Locação</option>
                <option value="venda">À venda</option>
                <option value="locacao">Para locação</option>
              </select>

              <select
                value={tipo}
                onChange={(e) => {
                  setTipo(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-[#0B192C]"
              >
                <option value="">Todos os tipos</option>
                <option value="Apartamento">Apartamento</option>
                <option value="Cobertura">Cobertura</option>
                <option value="Casa">Casa</option>
                <option value="Terreno">Terreno</option>
                <option value="Comercial">Comercial</option>
              </select>

              <select
                value={bairro}
                onChange={(e) => {
                  setBairro(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-[#0B192C]"
              >
                <option value="">Todos os bairros</option>
                {neighborhoods.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Preço mín."
                  value={minPrice}
                  onChange={(e) => {
                    setMinPrice(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 tabular-nums focus:outline-none focus:border-[#0B192C]"
                />
                <input
                  type="number"
                  placeholder="Preço máx."
                  value={maxPrice}
                  onChange={(e) => {
                    setMaxPrice(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 tabular-nums focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  placeholder="Quartos +"
                  value={quartos}
                  onChange={(e) => {
                    setQuartos(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 tabular-nums focus:outline-none focus:border-[#0B192C]"
                />
                <input
                  type="number"
                  min={0}
                  placeholder="Suítes +"
                  value={suites}
                  onChange={(e) => {
                    setSuites(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 tabular-nums focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  placeholder="Banheiros +"
                  value={banheiros}
                  onChange={(e) => {
                    setBanheiros(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 tabular-nums focus:outline-none focus:border-[#0B192C]"
                />
                <input
                  type="number"
                  min={0}
                  placeholder="Vagas +"
                  value={vagas}
                  onChange={(e) => {
                    setVagas(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 tabular-nums focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              <input
                type="number"
                min={0}
                placeholder="Área mínima (m²)"
                value={minArea}
                onChange={(e) => {
                  setMinArea(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 tabular-nums focus:outline-none focus:border-[#0B192C]"
              />

              <label className="flex items-center gap-2 text-xs text-stone-700 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyExclusive}
                  onChange={(e) => {
                    setOnlyExclusive(e.target.checked);
                    setPage(1);
                  }}
                  className="accent-[#0B192C]"
                />
                <span>Somente imóveis exclusivos</span>
              </label>
            </div>
          </aside>

          {/* Results */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-stone-200 rounded-2xl px-5 py-3.5">
              <p className="text-sm text-stone-600 tabular-nums">
                Exibindo <strong className="text-[#0B192C]">{filtered.length}</strong> imóveis encontrados
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-stone-300 bg-white"
              >
                <option value="featured">Destaques primeiro</option>
                <option value="price-asc">Menor valor</option>
                <option value="price-desc">Maior valor</option>
                <option value="area-desc">Maior metragem</option>
              </select>
            </div>

            {paginated.length === 0 ? (
              <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center space-y-3">
                <h2 className="font-serif text-3xl text-[#0B192C]">Nenhum imóvel corresponde aos filtros</h2>
                <p className="text-sm text-stone-600">
                  Ajuste os critérios de busca ou entre em contato com nossa equipe para atendimento personalizado.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-7 py-3 rounded-full bg-[#0B192C] text-white text-xs uppercase tracking-widest hover:bg-[#132540]"
                >
                  Exibir todos os imóveis
                </button>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-6'}>
                {paginated.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} listMode={viewMode === 'list'} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-6">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    className={`w-10 h-10 rounded-full text-xs font-mono border transition-colors ${
                      page === n
                        ? 'bg-[#0B192C] text-white border-[#0B192C]'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-[#0B192C]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
