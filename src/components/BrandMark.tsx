export function BrandLogo({
  alt = 'UP Seven Imóveis RJ',
  className = 'h-12 w-auto',
  priority = false,
}: {
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src="/src/assets/images/logo_up_seven_oficial.png"
      alt={alt}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      className={`object-contain select-none bg-transparent drop-shadow-[0_3px_12px_rgba(0,0,0,0.55)] ${className}`}
    />
  );
}

export function BrandEmblem({
  size = 56,
  alt = 'UP Seven Imóveis RJ',
  className = '',
}: {
  size?: number;
  alt?: string;
  className?: string;
}) {
  return (
    <img
      src="/src/assets/images/logo_up_seven_oficial.png"
      alt={alt}
      style={{ height: `${size}px`, width: 'auto' }}
      decoding="async"
      className={`shrink-0 object-contain select-none bg-transparent drop-shadow-[0_3px_12px_rgba(0,0,0,0.55)] ${className}`}
    />
  );
}
