/**
 * TM Creation Brand Pattern Component
 * Based on the "M" shape from the logo monogram
 * As per Charte Graphique 2025-2026
 */

interface BrandPatternProps {
  opacity?: number;
  color?: string;
  className?: string;
}

export const BrandPattern = ({ 
  opacity = 0.05, 
  color = '#1F3A34',
  className = '' 
}: BrandPatternProps) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg 
        className="w-full h-full" 
        style={{ opacity }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern 
            id="tm-m-pattern" 
            x="0" 
            y="0" 
            width="120" 
            height="120" 
            patternUnits="userSpaceOnUse"
          >
            {/* M shape derived from TM Creation logo */}
            <g transform="translate(20, 30)">
              {/* Left vertical stroke of M */}
              <path 
                d="M 0,0 L 0,40" 
                stroke={color} 
                strokeWidth="2.5" 
                fill="none"
                strokeLinecap="round"
              />
              {/* Left diagonal of M */}
              <path 
                d="M 0,0 L 15,25" 
                stroke={color} 
                strokeWidth="2.5" 
                fill="none"
                strokeLinecap="round"
              />
              {/* Right diagonal of M */}
              <path 
                d="M 30,0 L 15,25" 
                stroke={color} 
                strokeWidth="2.5" 
                fill="none"
                strokeLinecap="round"
              />
              {/* Right vertical stroke of M */}
              <path 
                d="M 30,0 L 30,40" 
                stroke={color} 
                strokeWidth="2.5" 
                fill="none"
                strokeLinecap="round"
              />
              {/* Decorative dot (from logo) */}
              <circle 
                cx="40" 
                cy="35" 
                r="2" 
                fill={color}
              />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tm-m-pattern)" />
      </svg>
    </div>
  );
};

/**
 * Variant with beige color for light backgrounds
 */
export const BrandPatternBeige = ({ opacity = 0.08, className = '' }: Omit<BrandPatternProps, 'color'>) => {
  return <BrandPattern opacity={opacity} color="#938472" className={className} />;
};

/**
 * Variant with green color for beige backgrounds
 */
export const BrandPatternGreen = ({ opacity = 0.05, className = '' }: Omit<BrandPatternProps, 'color'>) => {
  return <BrandPattern opacity={opacity} color="#1F3A34" className={className} />;
};
