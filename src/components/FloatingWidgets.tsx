import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, ArrowUpRight, Send, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { buildWhatsAppLink } from '../utils/formatters';

interface ChatMessage {
  id: string;
  sender: 'clara' | 'user';
  text: string;
  showSocialActions?: boolean;
}

const QUICK_TOPICS = [
  'Comprar imóvel',
  'Alugar',
  'Anunciar / Vender',
  'Regiões atendidas',
  'Falar com a equipe',
];

function buildReply(query: string, handle: string): { text: string; showSocialActions: boolean } {
  const q = query.toLowerCase();
  if (q.includes('alug') || q.includes('loca')) {
    return {
      text: 'Temos opções selecionadas para locação no catálogo. Para disponibilidade imediata e agendamento de visita, fale direto com nossa equipe pelo WhatsApp ou Instagram:',
      showSocialActions: true,
    };
  }
  if (q.includes('vend') || q.includes('anunc') || q.includes('avali')) {
    return {
      text: 'Para anunciar ou avaliar seu imóvel com Fábio Soares & Paloma Brasil, você pode usar a página "Anuncie seu Imóvel" ou chamar nossa equipe diretamente nas redes oficiais:',
      showSocialActions: true,
    };
  }
  if (q.includes('regi') || q.includes('onde') || q.includes('bairr') || q.includes('barra') || q.includes('recreio') || q.includes('zona sul')) {
    return {
      text: 'Atuamos com consultoria imobiliária na Barra da Tijuca, Recreio dos Bandeirantes, Freguesia, Barra Olímpica e Zona Sul do Rio de Janeiro. Acompanhe os destaques atualizados em nossas redes:',
      showSocialActions: true,
    };
  }
  if (q.includes('falar') || q.includes('equip') || q.includes('fabio') || q.includes('paloma') || q.includes('whats') || q.includes('insta')) {
    return {
      text: `Você pode conversar diretamente com a equipe da UP Seven Imóveis RJ pelo nosso perfil oficial ${handle} ou pelo botão de WhatsApp abaixo:`,
      showSocialActions: true,
    };
  }
  if (q.includes('compr') || q.includes('financi') || q.includes('valor') || q.includes('imovel') || q.includes('imóvel')) {
    return {
      text: 'Você pode filtrar apartamentos, coberturas e lançamentos no catálogo ou falar direto com nossa equipe para receber oportunidades alinhadas ao seu perfil:',
      showSocialActions: true,
    };
  }
  return {
    text: `Obrigada pela mensagem! Para atendimento rápido e acesso às novidades diárias da UP Seven (${handle}), escolha um de nossos canais oficiais abaixo:`,
    showSocialActions: true,
  };
}

export function FloatingWidgets() {
  const { store, navigate, trackEvent } = usePlatform();
  const { settings } = store;

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [showTop, setShowTop] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'clara',
      text: 'Olá! Sou a Clara, concierge digital da UP Seven Imóveis RJ. Posso tirar dúvidas rápidas ou direcionar você para nossas redes oficiais.',
      showSocialActions: true,
    },
  ]);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 560;
      setShowTop((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const wa = buildWhatsAppLink(
    settings.whatsappNumber,
    'Olá! Vim pelo site da UP Seven Imóveis RJ e gostaria de atendimento.',
    settings.instagramUrl
  );

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = buildReply(trimmed, settings.instagramHandle || '@up_seven_imoveis_rj');
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      {
        id: `c-${Date.now() + 1}`,
        sender: 'clara',
        text: reply.text,
        showSocialActions: reply.showSocialActions,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendPrompt(input);
  };

  return (
    <>
      {/* =====================================================================
          LADO ESQUERDO — ASSISTENTE VIRTUAL CLARA (Humanizada, discreta e compacta)
         ===================================================================== */}
      <div className="fixed bottom-4 left-4 md:bottom-6 md:left-6 z-30 flex flex-col items-start">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3 w-[330px] max-w-[calc(100vw-2rem)] bg-white border border-stone-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Header Humanizado */}
              <div className="bg-[#0B192C] text-white px-4 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src="/src/assets/images/assistente_virtual_clara_1796236510286.jpg"
                      alt="Clara — Assistente UP Seven Imóveis RJ"
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-[#C89D46]"
                      decoding="async"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0B192C]"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-base leading-tight text-white">Clara</p>
                    <p className="text-[11px] text-[#C89D46]">Concierge UP Seven Imóveis RJ</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Fechar assistente Clara"
                  className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Topics */}
              <div className="px-3.5 py-2.5 bg-[#FAF8F5] border-b border-stone-200 flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => sendPrompt(topic)}
                    className="px-2.5 py-1 rounded-full bg-white border border-stone-300 text-[11px] font-medium text-[#0B192C] hover:border-[#0B192C] hover:bg-[#0B192C] hover:text-white transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>

              {/* Conversation Area */}
              <div className="p-3.5 space-y-3 max-h-64 overflow-y-auto bg-white">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#0B192C] text-white rounded-br-sm'
                          : 'bg-[#F1EDE5] text-[#14181F] rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {msg.showSocialActions && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <a
                          href={wa.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEvent('whatsapp_click', 'clara-assistant')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#25D366] text-white text-[11px] font-semibold hover:brightness-95 transition-all"
                        >
                          <span>{wa.isWhatsApp ? 'WhatsApp' : 'Direct'}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                        <a
                          href={settings.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white text-[11px] font-semibold hover:brightness-95 transition-all"
                        >
                          <span>Instagram</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            navigate('/contato');
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#0B192C] text-[#0B192C] text-[11px] font-semibold hover:bg-[#0B192C] hover:text-white transition-colors"
                        >
                          <span>Agendar</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Quick Input */}
              <form
                onSubmit={handleSubmit}
                className="p-2.5 bg-[#FAF8F5] border-t border-stone-200 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Digite sua dúvida simples..."
                  className="flex-1 px-3.5 py-2 rounded-full bg-white border border-stone-300 text-xs text-[#14181F] placeholder:text-stone-400 focus:outline-none focus:border-[#0B192C]"
                />
                <button
                  type="submit"
                  aria-label="Enviar mensagem para Clara"
                  className="w-8 h-8 rounded-full bg-[#0B192C] text-[#C89D46] flex items-center justify-center hover:bg-[#132540] transition-colors shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Humanized Trigger Pill (Closed by default, never blocks content) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Conversar com Clara, assistente virtual da UP Seven"
          className="group flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#0B192C]/95 text-white border border-[#C89D46]/45 shadow-lg hover:bg-[#0B192C] hover:scale-[1.03] transition-all duration-200"
        >
          <div className="relative shrink-0">
            <img
              src="/src/assets/images/assistente_virtual_clara_1796236510286.jpg"
              alt="Clara — Assistente Virtual UP Seven"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-[#C89D46]"
              decoding="async"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0B192C]"
            />
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-xs font-semibold leading-tight text-white">Clara</p>
            <p className="text-[10px] text-[#C89D46] leading-tight">Dúvidas & Redes</p>
          </div>
        </button>
      </div>

      {/* =====================================================================
          LADO DIREITO — ÍCONES OFICIAIS INSTAGRAM & WHATSAPP (+ Scroll Top)
         ===================================================================== */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-30 flex flex-col items-center gap-2.5">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Voltar ao topo"
            className="w-10 h-10 rounded-full bg-[#0B192C]/90 border border-[#C89D46]/50 text-[#C89D46] shadow-md hover:bg-[#C89D46] hover:text-[#0B192C] hover:scale-105 transition-all flex items-center justify-center"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* Official Instagram Button */}
        <a
          href={settings.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram oficial UP Seven Imóveis RJ"
          title="Instagram oficial @up_seven_imoveis_rj"
          className="w-11 h-11 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-200"
          style={{
            background:
              'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
          }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </a>

        {/* Official WhatsApp Button */}
        <a
          href={wa.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', 'floating-dock')}
          aria-label={wa.isWhatsApp ? 'WhatsApp oficial UP Seven Imóveis RJ' : 'Fale com a UP Seven via Instagram Direct'}
          title={wa.isWhatsApp ? 'WhatsApp oficial UP Seven' : 'Direct oficial @up_seven_imoveis_rj'}
          className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969s-4.453-10-9.969-10zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391s.406.016.578.016c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.359 2.438 1.516.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.781.844 2.094 1s.516.234.594.359c.078.125.078.734-.172 1.438z" />
          </svg>
        </a>
      </div>
    </>
  );
}
