import { Instagram, Check } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SafeImage } from '../components/SafeImage';
import { LeadForm } from '../components/LeadForm';

export function AboutPage() {
  const { store, navigate } = usePlatform();
  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Institucional</p>
            <h1 className="font-serif text-4xl md:text-6xl text-[#0B192C]">
              Mais que imóveis, conectamos pessoas a novos começos.
            </h1>
            <p className="text-base text-stone-700 leading-relaxed">
              A UP Seven Imóveis RJ nasce com foco em atendimento consultivo, segurança jurídica e acompanhamento
              personalizado do início ao fim. Atuamos na Barra da Tijuca, Recreio dos Bandeirantes, Freguesia,
              Barra Olímpica e Zona Sul do Rio de Janeiro.
            </p>
            <p className="text-base text-stone-700 leading-relaxed">
              Sob liderança de Fábio Soares e Paloma Brasil, estruturamos cada processo de compra, venda ou locação
              como uma decisão patrimonial estratégica.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('/equipe')}
                className="px-7 py-3.5 rounded-full bg-[#0B192C] text-white text-xs uppercase tracking-widest hover:bg-[#132540] transition-colors"
              >
                Conhecer a Equipe
              </button>
              <button
                type="button"
                onClick={() => navigate('/imoveis')}
                className="px-7 py-3.5 rounded-full border border-[#0B192C] text-[#0B192C] text-xs uppercase tracking-widest hover:bg-[#0B192C] hover:text-white transition-colors"
              >
                Explorar Imóveis
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 w-full aspect-[1280/855] rounded-2xl overflow-hidden shadow-xl bg-[#0B192C]">
            <SafeImage
              src="/src/assets/images/retrato_paloma_fabio_oficial.jpg"
              alt="Paloma Brasil e Fábio Soares — Sócios da UP Seven Imóveis RJ"
              priority
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-stone-200">
          {[
            {
              title: 'Atendimento Personalizado',
              body: 'Seleção criteriosa de imóveis alinhada ao momento de vida e ao objetivo patrimonial de cada cliente.',
            },
            {
              title: 'Compra e Venda com Segurança',
              body: 'Acompanhamento documental transparente e leitura objetiva de valores de mercado por região.',
            },
            {
              title: 'Relacionamento de Longo Prazo',
              body: 'Atendimento próximo conduzido diretamente pelos especialistas responsáveis pela operação.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-white border border-stone-200 rounded-2xl p-8 space-y-3 hover:shadow-md transition-shadow">
              <h2 className="font-serif text-2xl text-[#0B192C]">{item.title}</h2>
              <p className="text-sm text-stone-600 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-8">
          <p className="text-xs text-stone-500">
            Instagram oficial: <strong className="text-[#0B192C]">{store.settings.instagramHandle}</strong>
            {store.settings.creci && ` · CRECI: ${store.settings.creci}`}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TeamPage() {
  const { store } = usePlatform();
  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Liderança & Consultoria</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C]">Equipe UP Seven Imóveis RJ</h1>
          <p className="text-base text-stone-600">
            Especialistas dedicados ao atendimento consultivo em compra, venda e posicionamento patrimonial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {store.profiles.map((member) => {
            const isFabio = member.id === 'prof-fabio-soares';
            const isPaloma = member.id === 'prof-paloma-brasil';
            const photoUrl =
              member.photoUrl ||
              (isFabio
                ? '/src/assets/images/fabio_soares_oficial.jpg'
                : isPaloma
                ? '/src/assets/images/paloma_brasil_oficial.jpg'
                : undefined);
            const roleLabel = isFabio
              ? 'Sócio | UP Seven Imóveis'
              : isPaloma
              ? 'Sócia | UP Seven Imóveis'
              : member.role;
            const highlights =
              member.highlights && member.highlights.length > 0
                ? member.highlights
                : isFabio
                ? [
                    'Administrador de Empresas | Perito Judicial',
                    'Especialista em Gestão Comercial e Vendas',
                    '20 anos impulsionando negócios (Automotivo & Imobiliário)',
                    'Especialista em lançamentos imobiliários nas maiores construtoras de Alto Padrão: RJZ Cyrela • Patrimar • Balassiano',
                    'Pai de 3 meninos',
                  ]
                : isPaloma
                ? [
                    'Advogada · Pós-graduada em Direito Tributário',
                    'Especialista em Gestão de Vendas',
                    'Experiência no mercado imobiliário em grande construtora',
                    'Sócia da UP Seven',
                    'Mãe de 1 menino',
                  ]
                : [];
            const bioText = isFabio
              ? 'Administrador de Empresas e Perito Judicial, especialista em Gestão Comercial e Vendas com 20 anos impulsionando negócios nos setores Automotivo e Imobiliário, atuando em lançamentos das maiores construtoras de alto padrão.'
              : isPaloma
              ? 'Advogada pós-graduada em Direito Tributário, especialista em Gestão de Vendas e sócia da UP Seven Imóveis, unindo segurança jurídica, experiência em grande construtora e atendimento consultivo do início ao fim.'
              : member.bio;

            return (
              <div
                key={member.id}
                className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8 hover:shadow-md transition-shadow"
              >
                <div className={photoUrl ? 'grid grid-cols-1 sm:grid-cols-12 gap-6 items-start' : 'space-y-4'}>
                  {photoUrl && (
                    <div className="sm:col-span-5 w-full aspect-[585/800] rounded-xl overflow-hidden bg-[#0B192C] shadow-md shrink-0">
                      <SafeImage
                        src={photoUrl}
                        alt={`${member.name} — ${roleLabel}`}
                        priority
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  )}
                  <div className={photoUrl ? 'sm:col-span-7 space-y-4' : 'space-y-4'}>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#B08836]">{roleLabel}</p>
                      <h2 className="font-serif text-3xl text-[#0B192C] mt-1">{member.name}</h2>
                    </div>

                    <p className="text-sm text-stone-600 leading-relaxed">{bioText}</p>

                    {highlights.length > 0 && (
                      <ul className="space-y-2 pt-1 text-xs md:text-sm text-[#0B192C]">
                        {highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#C89D46] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
                      <span>{member.focusRegions}</span>
                      <span className="inline-flex items-center gap-1 text-[#0B192C] font-medium">
                        <Instagram className="w-3.5 h-3.5 text-[#C89D46]" />
                        {member.instagramHandle}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function BuyersPage() {
  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Para Compradores</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C]">
            Como comprar com segurança no Rio de Janeiro
          </h1>
          <p className="text-base text-stone-700 leading-relaxed">
            Estruturamos a jornada do comprador para eliminar visitas improdutivas e garantir segurança documental.
          </p>
          <div className="space-y-4 pt-2">
            {[
              '01. Briefing patrimonial e definição de bairros prioritários',
              '02. Seleção personalizada com comparativo técnico de mercado',
              '03. Visitas assistidas e análise de infraestrutura condominial',
              '04. Negociação, revisão de certidões e acompanhamento até o registro',
            ].map((step) => (
              <div key={step} className="bg-white border border-stone-200 rounded-2xl p-5 flex items-center gap-3">
                <Check className="w-4 h-4 text-[#C89D46] shrink-0" />
                <span className="text-sm font-medium text-[#0B192C]">{step}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6 bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
          <LeadForm
            source="pagina-compradores"
            defaultInterest="Comprar imóvel"
            title="Conte o imóvel que você procura"
            submitLabel="Solicitar Atendimento"
          />
        </div>
      </div>
    </div>
  );
}

export function SellersPage() {
  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Para Vendedores & Proprietários</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C]">
            Posicionamento comercial e venda com critério técnico
          </h1>
          <p className="text-base text-stone-700 leading-relaxed">
            Apresentamos seu imóvel com produção editorial, qualificação rigorosa de interessados e leitura de valor por
            metro quadrado para preservar seu patrimônio.
          </p>
          <div className="bg-[#0B192C] text-white rounded-2xl p-7 space-y-3">
            <h2 className="font-serif text-2xl text-[#C89D46]">Estimativa de Posicionamento Comercial</h2>
            <p className="text-xs text-white/80 leading-relaxed">
              Solicite uma reunião com nossa equipe para análise comparativa de oferta na região. Este atendimento
              orientativo não substitui laudo técnico formal de avaliação imobiliária quando exigido por terceiros.
            </p>
          </div>
        </div>
        <div className="lg:col-span-6 bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
          <LeadForm
            source="anuncie-seu-imovel"
            defaultInterest="Anunciar / Vender imóvel"
            title="Quero anunciar meu imóvel"
            subtitle="Informe os dados iniciais para contato da nossa equipe."
            submitLabel="Solicitar Atendimento ao Proprietário"
          />
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { store } = usePlatform();
  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Atendimento</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C]">Fale com a UP Seven</h1>
          <p className="text-base text-stone-600 leading-relaxed">
            Agende uma visita, tire dúvidas sobre imóveis publicados ou solicite atendimento personalizado.
          </p>
          <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-2 text-sm text-stone-700">
            <p><strong>Instagram oficial:</strong> {store.settings.instagramHandle}</p>
            <p><strong>Regiões:</strong> {store.settings.address}</p>
            {store.settings.email && <p><strong>E-mail:</strong> {store.settings.email}</p>}
            {store.settings.creci && <p><strong>CRECI:</strong> {store.settings.creci}</p>}
          </div>
        </div>
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-8 md:p-10 shadow-sm">
          <LeadForm source="pagina-contato" title="Envie sua mensagem" submitLabel="Enviar Mensagem" />
        </div>
      </div>
    </div>
  );
}

export function LegalPage({ mode }: { mode: 'privacy' | 'terms' }) {
  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-3xl mx-auto px-6 space-y-6">
        <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Conformidade & LGPD</p>
        <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C]">
          {mode === 'privacy' ? 'Política de Privacidade (LGPD)' : 'Termos de Uso'}
        </h1>
        {mode === 'privacy' ? (
          <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
            <p>
              A UP Seven Imóveis RJ coleta nome, e-mail, telefone e preferências de busca apenas mediante consentimento
              explícito nos formulários da plataforma, com finalidade exclusiva de atendimento imobiliário.
            </p>
            <p>
              Os dados não são compartilhados com terceiros sem autorização e base legal adequada. O titular pode
              solicitar atualização ou exclusão de seus registros a qualquer momento pelos canais oficiais da empresa.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
            <p>
              As informações sobre imóveis, valores, condomínio, IPTU e disponibilidade exibidas neste portal estão
              sujeitas a confirmação e atualização junto aos proprietários e incorporadoras no momento do atendimento.
            </p>
            <p>
              Relatórios de mercado exibem explicitamente a fonte e a data de referência publicadas pela equipe.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
