import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

interface LeadFormProps {
  source: string;
  defaultInterest?: string;
  propertyTitle?: string;
  defaultRegion?: string;
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  dark?: boolean;
}

export function LeadForm({
  source,
  defaultInterest = 'Comprar imóvel',
  propertyTitle = '',
  defaultRegion = '',
  title,
  subtitle,
  submitLabel = 'Solicitar Atendimento',
  dark = false,
}: LeadFormProps) {
  const { store, submitLead, navigate } = usePlatform();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(defaultInterest);
  const [region, setRegion] = useState(defaultRegion);
  const [notes, setNotes] = useState('');
  const [lgpdConsent, setLgpdConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!lgpdConsent) {
      setErrorMsg('Confirme a Política de Privacidade (LGPD) antes de enviar.');
      return;
    }
    setSubmitting(true);
    const result = await submitLead({
      name,
      email,
      phone,
      interest,
      propertyTitle,
      region,
      source,
      notes,
      lgpdConsent,
    });
    setSubmitting(false);
    if (!result.ok) {
      setErrorMsg(result.error || 'Erro ao enviar.');
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className={`p-8 border rounded-2xl ${dark ? 'border-white/15 bg-white/5 text-white' : 'border-stone-200 bg-white text-[#14181F]'}`}>
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#C89D46] shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h3 className="font-serif text-2xl">Solicitação registrada com sucesso</h3>
            <p className={`text-sm leading-relaxed ${dark ? 'text-white/75' : 'text-stone-600'}`}>
              Nossa equipe da UP Seven Imóveis RJ recebeu seus dados e retornará com atendimento personalizado.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setName('');
                setEmail('');
                setPhone('');
                setNotes('');
              }}
              className="text-xs uppercase tracking-wider text-[#C89D46] hover:underline pt-2"
            >
              Enviar outra solicitação
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass = dark
    ? 'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder:text-white/45 text-sm focus:outline-none focus:border-[#C89D46] transition-colors'
    : 'w-full px-4 py-3 rounded-xl bg-white border border-stone-300 text-[#14181F] placeholder:text-stone-400 text-sm focus:outline-none focus:border-[#0B192C] transition-colors';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {title && (
        <div className="space-y-1 mb-4">
          <h3 className={`font-serif text-2xl md:text-3xl ${dark ? 'text-white' : 'text-[#0B192C]'}`}>{title}</h3>
          {subtitle && <p className={`text-sm ${dark ? 'text-white/75' : 'text-stone-600'}`}>{subtitle}</p>}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          required
          placeholder="Seu nome completo *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
        <input
          type="tel"
          placeholder="WhatsApp / Telefone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="email"
          required
          placeholder="E-mail *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
        <select value={interest} onChange={(e) => setInterest(e.target.value)} className={inputClass}>
          <option className="text-[#14181F]" value="Comprar imóvel">Comprar imóvel</option>
          <option className="text-[#14181F]" value="Alugar imóvel">Alugar imóvel</option>
          <option className="text-[#14181F]" value="Anunciar / Vender imóvel">Anunciar / Vender imóvel</option>
          <option className="text-[#14181F]" value="Agendar visita">Agendar visita</option>
          <option className="text-[#14181F]" value="Lista VIP Oportunidades">Lista VIP Oportunidades</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <select value={region} onChange={(e) => setRegion(e.target.value)} className={inputClass}>
          <option className="text-[#14181F]" value="">Região de interesse (opcional)</option>
          {store.regions.map((r) => (
            <option className="text-[#14181F]" key={r.id} value={r.name}>
              {r.name}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Observações ou perfil desejado"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={inputClass}
        />
      </div>

      <label className={`flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer ${dark ? 'text-white/75' : 'text-stone-600'}`}>
        <input
          type="checkbox"
          checked={lgpdConsent}
          onChange={(e) => setLgpdConsent(e.target.checked)}
          className="mt-0.5 accent-[#C89D46]"
        />
        <span>
          Concordo com o tratamento dos meus dados para retorno comercial conforme a{' '}
          <button
            type="button"
            onClick={() => navigate('/privacidade')}
            className="underline hover:text-[#C89D46]"
          >
            Política de Privacidade (LGPD)
          </button>
          .
        </span>
      </label>

      {errorMsg && <p className="text-xs text-red-500 font-medium">{errorMsg}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase tracking-widest hover:bg-[#d8ad56] hover:scale-[1.02] transition-all disabled:opacity-60 shadow-sm"
      >
        {submitting ? 'Enviando...' : submitLabel}
      </button>
    </form>
  );
}
