type BadgeTone = 'neutral' | 'success' | 'warning';

interface TagBadgeProps {
  label: string;
  tone?: BadgeTone;
}

/**
 * Reusable badge component untuk kategori keahlian, level, maupun status proyek.
 */
export function TagBadge({ label, tone = 'neutral' }: TagBadgeProps) {
  const toneClass =
    tone === 'success'
      ? 'badge badge-selesai'
      : tone === 'warning'
        ? 'badge badge-belum'
        : 'badge badge-neutral';

  return <span className={toneClass}>{label}</span>;
}
