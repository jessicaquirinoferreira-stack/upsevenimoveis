import { Instagram, ArrowUpRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from './BrandMark';
import { buildWhatsAppLink } from '../utils/formatters';

export function Footer() {
  const { store, navigate, trackEvent } = usePlatform();
  const { settings } = store;

  const wa = buildWhatsAppLink(
    settings.whatsappNumber,
    'Olá! Gostaria de conversar com a equipe da UP Seven Imóveis RJ.',
    settings.instagramUrl
  );

  return (
    <footer id="footer" className="bg-[#0B192C] text-[#FAF8F5] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-14 md:py-20">
        {/* Centered Official Transparent Logo Header */}
        <div className="flex flex-col items-center text-center pb-12 mb-12 border-b border-white/10">
          <BrandLogo
            alt={settings.brandName || 'UP Seven Imóveis RJ'}
            className="h-20 md:h-24 w-auto mb-4"
          />
          <p className="text-xs uppercase tracking-[0.22em] text-[#C89D46]">{settings.tagline}</p>
          <p className="text-xs text-white/65 mt-2.5 max-w-xl">
            {settings.subTagline} · {settings.address}
            {settings.creci ? ` · CRECI ${settings.creci}` : ''}
          </p>
        </div>

        {/* 7-Column Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-9 pb-14 border-b border-white/10">
          {/* UP SEVEN */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#C89D46]">UP Seven</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li><button type="button" onClick={() => navigate('/sobre')} className="hover:text-white text-left">Sobre a UP Seven</button></li>
              <li><button type="button" onClick={() => navigate('/equipe')} className="hover:text-white text-left">Fábio Soares & Paloma Brasil</button></li>
              <li><button type="button" onClick={() => navigate('/compradores')} className="hover:text-white text-left">Guia de Compra</button></li>
              <li><button type="button" onClick={() => navigate('/vendedores')} className="hover:text-white text-left">Para Proprietários</button></li>
            </ul>
          </div>

          {/* IMÓVEIS */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#C89D46]">Imóveis</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li><button type="button" onClick={() => navigate('/imoveis')} className="hover:text-white">Catálogo completo</button></li>
              <li><button type="button" onClick={() => navigate('/imoveis?negocio=venda')} className="hover:text-white">À venda</button></li>
              <li><button type="button" onClick={() => navigate('/imoveis?negocio=locacao')} className="hover:text-white">Para locação</button></li>
              <li><button type="button" onClick={() => navigate('/imoveis?tipo=Cobertura')} className="hover:text-white">Coberturas</button></li>
              <li><button type="button" onClick={() => navigate('/imoveis?tipo=Apartamento')} className="hover:text-white">Apartamentos</button></li>
            </ul>
          </div>

          {/* EMPREENDIMENTOS */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#C89D46]">Empreendimentos</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li><button type="button" onClick={() => navigate('/empreendimentos')} className="hover:text-white">Todos os projetos</button></li>
              <li><button type="button" onClick={() => navigate('/empreendimentos?estagio=Lançamento')} className="hover:text-white">Lançamentos</button></li>
              <li><button type="button" onClick={() => navigate('/empreendimentos?estagio=Pronto para morar')} className="hover:text-white">Prontos para morar</button></li>
            </ul>
          </div>

          {/* REGIÕES */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#C89D46]">Regiões</p>
            <ul className="space-y-2 text-sm text-white/75">
              {store.regions.map((r) => (
                <li key={r.id}>
                  <button type="button" onClick={() => navigate(`/regioes/${r.slug}`)} className="hover:text-white text-left">
                    {r.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTEÚDOS */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#C89D46]">Conteúdos</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li><button type="button" onClick={() => navigate('/conteudos')} className="hover:text-white">Artigos e guias</button></li>
              <li><button type="button" onClick={() => navigate('/relatorios')} className="hover:text-white">Relatórios de mercado</button></li>
              <li><button type="button" onClick={() => navigate('/videos')} className="hover:text-white">Vídeos e tours</button></li>
              <li><button type="button" onClick={() => navigate('/#faq')} className="hover:text-white">Perguntas frequentes</button></li>
            </ul>
          </div>

          {/* ATENDIMENTO */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#C89D46]">Atendimento</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li><button type="button" onClick={() => navigate('/compradores')} className="hover:text-white">Compradores</button></li>
              <li><button type="button" onClick={() => navigate('/anuncie-seu-imovel')} className="hover:text-white">Anuncie seu imóvel</button></li>
              <li><button type="button" onClick={() => navigate('/contato')} className="hover:text-white">Agendar visita</button></li>
              {settings.email && <li className="text-xs text-white/60 break-all">{settings.email}</li>}
            </ul>
          </div>

          {/* REDES SOCIAIS */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#C89D46]">Redes Sociais</p>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href={wa.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', 'footer')}
                  className="inline-flex items-center gap-1.5 text-[#C89D46] hover:underline"
                >
                  <span>{wa.isWhatsApp ? 'WhatsApp Direto' : 'Direct no Instagram'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#C89D46]" />
                  <span>{settings.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {settings.brandName}. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button type="button" onClick={() => navigate('/privacidade')} className="hover:text-white">
              Política de Privacidade (LGPD)
            </button>
            <button type="button" onClick={() => navigate('/termos')} className="hover:text-white">
              Termos de Uso
            </button>
            <button type="button" onClick={() => navigate('/admin')} className="text-white/45 hover:text-[#C89D46] transition-colors">
              Administração
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
