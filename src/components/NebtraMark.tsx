import React from 'react';

interface NebtraMarkProps {
  size?: number;
  className?: string;
  monochrome?: boolean;
}

/**
 * Canonical NEBTRA 4-Polygon Angular "N" Monogram (185x180 viewBox)
 * Extracted directly from NEBTRA Brand Identity System v2.0
 */
export const NebtraMark: React.FC<NebtraMarkProps> = ({
  size = 28,
  className = '',
  monochrome = false,
}) => {
  const height = Math.round((size * 180) / 185);
  const accentFill = monochrome ? 'currentColor' : 'var(--nebtra-coral)';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 185 180"
      width={size}
      height={height}
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="0,51 58,1 127,61 127,110 58,50 0,100"
        fill="currentColor"
      />
      <polygon
        points="58,70 127,130 185,80 185,129 127,179 58,119"
        fill="currentColor"
      />
      <polygon points="0,117 43,80 43,180 0,180" fill={accentFill} />
      <polygon points="142,0 185,0 185,63 142,100" fill={accentFill} />
    </svg>
  );
};
