export function formatBRL(value: number): string {
  if (!value || value <= 0) return 'Sob consulta';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export function buildWhatsAppLink(
  whatsappNumber: string,
  message: string,
  instagramFallback = 'https://www.instagram.com/up_seven_imoveis_rj/'
): { href: string; isWhatsApp: boolean } {
  const digits = (whatsappNumber || '').replace(/\D/g, '');
  if (digits.length >= 10) {
    const normalized = digits.startsWith('55') ? digits : `55${digits}`;
    return {
      href: `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`,
      isWhatsApp: true,
    };
  }
  return {
    href: instagramFallback,
    isWhatsApp: false,
  };
}

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}
