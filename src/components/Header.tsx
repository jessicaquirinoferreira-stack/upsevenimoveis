import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, ArrowUpRight, Search } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from './BrandMark';

type MegaKey = 'imoveis' | 'empreendimentos' | 'regioes' | 'conteudos' | 'empresa' | null;

export function Header() {
  const { store, currentPath, navigate } = usePlatform();
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<MegaKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeHero = currentPath === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerSolid = scrolled || !isHomeHero || activeMega !== null;

  const handleLink = (to: string) => {
    setActiveMega(null);
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <header
      id="header"
      onMouseLeave={() => setActiveMega(null)}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        headerSolid
          ? 'bg-[#0B192C]/96 text-[#FAF8F5] border-b border-[#C89D46]/20 backdrop-blur-md shadow-lg'
          : 'bg-gradient-to-b from-[#0B192C]/92 via-[#0B192C]/55 to-transparent text-[#FAF8F5]'
      }`}
    >
      {/* Strict 3-Zone Top Bar Contract */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Official Transparent PNG Logo */}
        <button
          type="button"
          onClick={() => handleLink('/')}
          aria-label={store.settings.brandName || 'UP Seven Imóveis RJ — Página inicial'}
          className="shrink-0 flex items-center py-1 bg-transparent hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D46] rounded-lg"
        >
          <BrandLogo
            alt={store.settings.brandName || 'UP Seven Imóveis RJ'}
            priority
            className="h-11 sm:h-12 md:h-[54px] w-auto"
          />
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#FAF8F5]/90" aria-label="Navegação principal">
          {(
            [
              { key: 'imoveis', label: 'Imóveis', to: '/imoveis' },
              { key: 'empreendimentos', label: 'Empreendimentos', to: '/empreendimentos' },
              { key: 'regioes', label: 'Regiões', to: '/regioes' },
              { key: 'conteudos', label: 'Conteúdos', to: '/conteudos' },
              { key: 'empresa', label: 'Empresa', to: '/sobre' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onMouseEnter={() => setActiveMega(item.key)}
              onFocus={() => setActiveMega(item.key)}
              onClick={() => handleLink(item.to)}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                activeMega === item.key || currentPath.startsWith(item.to)
                  ? 'border-[#C89D46] text-white'
                  : 'border-transparent hover:border-white/40 hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                  activeMega === item.key ? 'rotate-180 text-[#C89D46]' : ''
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('/contato')}
            className="hidden sm:inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#C89D46] text-[#0B192C] hover:bg-[#d8ad56] hover:scale-[1.02] transition-all whitespace-nowrap shrink-0 shadow-sm"
          >
            <span>Atendimento</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden p-2 rounded-full text-[#FAF8F5] hover:text-[#C89D46] hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Animated Mega Menu Panel (Lux Life Architectural Structure) */}
      <AnimatePresence>
        {activeMega && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block bg-[#0B192C] border-t border-white/10 border-b border-[#C89D46]/25 shadow-2xl"
          >
            <div className="max-w-[1440px] mx-auto px-10 py-9">
              {activeMega === 'imoveis' && (
                <div className="grid grid-cols-5 gap-8">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#C89D46] mb-3">Catálogo</p>
                    <ul className="space-y-2.5 text-sm text-white/85">
                      <li><button type="button" onClick={() => handleLink('/imoveis')} className="hover:text-[#C89D46]">Todos os imóveis</button></li>
                      <li><button type="button" onClick={() => handleLink('/imoveis?negocio=venda')} className="hover:text-[#C89D46]">Imóveis à venda</button></li>
                      <li><button type="button" onClick={() => handleLink('/imoveis?negocio=locacao')} className="hover:text-[#C89D46]">Imóveis para locação</button></li>
                      <li><button type="button" onClick={() => handleLink('/imoveis?exclusivo=true')} className="hover:text-[#C89D46]">Imóveis exclusivos</button></li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#C89D46] mb-3">Tipologias</p>
                    <ul className="space-y-2.5 text-sm text-white/85">
                      <li><button type="button" onClick={() => handleLink('/imoveis?tipo=Apartamento')} className="hover:text-[#C89D46]">Apartamentos</button></li>
                      <li><button type="button" onClick={() => handleLink('/imoveis?tipo=Cobertura')} className="hover:text-[#C89D46]">Coberturas</button></li>
                      <li><button type="button" onClick={() => handleLink('/imoveis?tipo=Casa')} className="hover:text-[#C89D46]">Casas</button></li>
                      <li><button type="button" onClick={() => handleLink('/imoveis?tipo=Terreno')} className="hover:text-[#C89D46]">Terrenos</button></li>
                      <li><button type="button" onClick={() => handleLink('/imoveis?tipo=Comercial')} className="hover:text-[#C89D46]">Imóveis comerciais</button></li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#C89D46] mb-3">Compradores</p>
                    <ul className="space-y-2.5 text-sm text-white/85">
                      <li><button type="button" onClick={() => handleLink('/compradores')} className="hover:text-[#C89D46]">Encontre seu imóvel</button></li>
                      <li><button type="button" onClick={() => handleLink('/compradores')} className="hover:text-[#C89D46]">Como comprar com segurança</button></li>
                      <li><button type="button" onClick={() => handleLink('/compradores')} className="hover:text-[#C89D46]">Financiamento e FGTS</button></li>
                      <li><button type="button" onClick={() => handleLink('/contato')} className="hover:text-[#C89D46]">Agende uma visita</button></li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#C89D46] mb-3">Vendedores</p>
                    <ul className="space-y-2.5 text-sm text-white/85">
                      <li><button type="button" onClick={() => handleLink('/anuncie-seu-imovel')} className="hover:text-[#C89D46]">Anuncie seu imóvel</button></li>
                      <li><button type="button" onClick={() => handleLink('/vendedores')} className="hover:text-[#C89D46]">Avaliação imobiliária</button></li>
                      <li><button type="button" onClick={() => handleLink('/vendedores')} className="hover:text-[#C89D46]">Como funciona a venda</button></li>
                      <li><button type="button" onClick={() => handleLink('/vendedores')} className="hover:text-[#C89D46]">Estratégia de divulgação</button></li>
                    </ul>
                  </div>
                  <div className="border border-white/10 rounded-2xl p-5 flex flex-col justify-between bg-[#132540]/60">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#C89D46]">Busca Avançada</p>
                      <p className="font-serif text-xl text-white mt-1.5">Filtre por bairro, tipologia e faixa de investimento.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleLink('/imoveis')}
                      className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C89D46]/15 border border-[#C89D46]/35 text-xs uppercase tracking-widest text-[#C89D46] hover:bg-[#C89D46] hover:text-[#0B192C] transition-colors self-start"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>Abrir Catálogo</span>
                    </button>
                  </div>
                </div>
              )}

              {activeMega === 'empreendimentos' && (
                <div className="grid grid-cols-3 gap-8">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#C89D46] mb-3">Estágios e Projetos</p>
                    <ul className="space-y-2.5 text-sm text-white/85">
                      <li><button type="button" onClick={() => handleLink('/empreendimentos')} className="hover:text-[#C89D46]">Todos os empreendimentos</button></li>
                      <li><button type="button" onClick={() => handleLink('/empreendimentos?estagio=Lançamento')} className="hover:text-[#C89D46]">Lançamentos</button></li>
                      <li><button type="button" onClick={() => handleLink('/empreendimentos?estagio=Em construção')} className="hover:text-[#C89D46]">Em construção</button></li>
                      <li><button type="button" onClick={() => handleLink('/empreendimentos?estagio=Pronto para morar')} className="hover:text-[#C89D46]">Prontos para morar</button></li>
                    </ul>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs uppercase tracking-widest text-[#C89D46] mb-3">Destaques no Portfólio</p>
                    <div className="grid grid-cols-2 gap-4">
                      {store.developments.slice(0, 2).map((dev) => (
                        <button
                          key={dev.id}
                          type="button"
                          onClick={() => handleLink(`/empreendimento/${dev.slug}`)}
                          className="text-left p-4 rounded-2xl border border-white/10 hover:border-[#C89D46] transition-colors bg-[#132540]/40"
                        >
                          <p className="text-xs text-[#C89D46] uppercase tracking-wider">{dev.stage}</p>
                          <p className="font-serif text-lg text-white mt-1">{dev.name}</p>
                          <p className="text-xs text-white/60 mt-1">{dev.neighborhood} · {dev.developer}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeMega === 'regioes' && (
                <div className="grid grid-cols-3 gap-8">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#C89D46] mb-3">Regiões atendidas</p>
                    <ul className="space-y-2.5 text-sm text-white/85">
                      <li><button type="button" onClick={() => handleLink('/regioes')} className="hover:text-[#C89D46]">Todas as regiões</button></li>
                      {store.regions.map((r) => (
                        <li key={r.id}>
                          <button type="button" onClick={() => handleLink(`/regioes/${r.slug}`)} className="hover:text-[#C89D46]">
                            {r.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-2 grid grid-cols-2 gap-4">
                    {store.regions.slice(0, 2).map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => handleLink(`/regioes/${r.slug}`)}
                        className="text-left p-4 rounded-2xl border border-white/10 hover:border-[#C89D46] transition-colors bg-[#132540]/40"
                      >
                        <p className="text-xs uppercase tracking-wider text-[#C89D46]">{r.city}</p>
                        <p className="font-serif text-xl text-white mt-1">{r.name}</p>
                        <p className="text-xs text-white/70 mt-1 line-clamp-2">{r.headline}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeMega === 'conteudos' && (
                <div className="grid grid-cols-3 gap-8">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#C89D46] mb-3">Editorial & Inteligência</p>
                    <ul className="space-y-2.5 text-sm text-white/85">
                      <li><button type="button" onClick={() => handleLink('/conteudos')} className="hover:text-[#C89D46]">Notícias e Artigos</button></li>
                      <li><button type="button" onClick={() => handleLink('/relatorios')} className="hover:text-[#C89D46]">Relatórios de Mercado</button></li>
                      <li><button type="button" onClick={() => handleLink('/videos')} className="hover:text-[#C89D46]">Vídeos e Tours</button></li>
                      <li><button type="button" onClick={() => handleLink('/regioes')} className="hover:text-[#C89D46]">Guias de Bairros</button></li>
                      <li><button type="button" onClick={() => handleLink('/#instagram')} className="hover:text-[#C89D46]">Instagram UP Seven</button></li>
                      <li><button type="button" onClick={() => handleLink('/#faq')} className="hover:text-[#C89D46]">Perguntas Frequentes</button></li>
                    </ul>
                  </div>
                  <div className="col-span-2 grid grid-cols-2 gap-4">
                    {store.articles.slice(0, 2).map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => handleLink(`/blog/${art.slug}`)}
                        className="text-left p-4 rounded-2xl border border-white/10 hover:border-[#C89D46] transition-colors bg-[#132540]/40"
                      >
                        <p className="text-xs text-[#C89D46]">{art.category}</p>
                        <p className="font-serif text-lg text-white mt-1">{art.title}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeMega === 'empresa' && (
                <div className="grid grid-cols-3 gap-8">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#C89D46] mb-3">UP Seven Imóveis RJ</p>
                    <ul className="space-y-2.5 text-sm text-white/85">
                      <li><button type="button" onClick={() => handleLink('/sobre')} className="hover:text-[#C89D46]">Sobre a UP Seven</button></li>
                      <li><button type="button" onClick={() => handleLink('/equipe')} className="hover:text-[#C89D46]">Equipe e Sócios</button></li>
                      <li><button type="button" onClick={() => handleLink('/compradores')} className="hover:text-[#C89D46]">Para Compradores</button></li>
                      <li><button type="button" onClick={() => handleLink('/vendedores')} className="hover:text-[#C89D46]">Para Vendedores</button></li>
                      <li><button type="button" onClick={() => handleLink('/contato')} className="hover:text-[#C89D46]">Contato e Agendamento</button></li>
                    </ul>
                  </div>
                  <div className="col-span-2 rounded-2xl border border-white/10 p-6 flex flex-col justify-between bg-[#132540]/40">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#C89D46]">Posicionamento</p>
                      <p className="font-serif text-2xl text-white mt-2">{store.settings.tagline}</p>
                      <p className="text-sm text-white/75 mt-2">{store.settings.subTagline}</p>
                    </div>
                    <div className="mt-4 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => handleLink('/admin')}
                        className="text-xs uppercase tracking-wider text-[#C89D46] hover:underline"
                      >
                        Acesso Administrativo
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed inset-0 top-20 bg-[#0B192C] text-[#FAF8F5] z-40 overflow-y-auto px-6 py-8"
          >
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => handleLink('/imoveis')}
                className="w-full flex items-center justify-between px-5 py-3.5 rounded-full border border-white/20 text-sm text-white/90 hover:border-[#C89D46] transition-colors"
              >
                <span>Buscar imóveis no catálogo</span>
                <Search className="w-4 h-4 text-[#C89D46]" />
              </button>

              <div className="grid grid-cols-1 divide-y divide-white/10">
                {[
                  { label: 'Todos os Imóveis', to: '/imoveis' },
                  { label: 'Empreendimentos', to: '/empreendimentos' },
                  { label: 'Regiões Atendidas', to: '/regioes' },
                  { label: 'Conteúdos & Blog', to: '/conteudos' },
                  { label: 'Relatórios de Mercado', to: '/relatorios' },
                  { label: 'Vídeos & Tours', to: '/videos' },
                  { label: 'Para Compradores', to: '/compradores' },
                  { label: 'Anuncie seu Imóvel', to: '/anuncie-seu-imovel' },
                  { label: 'Sobre & Equipe', to: '/sobre' },
                  { label: 'Contato e Visitas', to: '/contato' },
                  { label: 'Painel Administrativo', to: '/admin' },
                ].map((link) => (
                  <button
                    key={link.to}
                    type="button"
                    onClick={() => handleLink(link.to)}
                    className="py-3.5 text-left font-serif text-xl text-white hover:text-[#C89D46] transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
