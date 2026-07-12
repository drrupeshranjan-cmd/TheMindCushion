import React from 'react';

interface TMCLogoProps {
  variant?: 'gold' | 'light' | 'dark' | 'monochrome';
  size?: number;
  className?: string;
  darkBg?: boolean;
}

export const TMCLogo: React.FC<TMCLogoProps> = ({
  variant = 'gold',
  size = 48,
  className = '',
  darkBg = false,
}) => {
  const getColors = () => {
    const isDark = darkBg || variant === 'light';
    
    switch (variant) {
      case 'monochrome':
        return {
          circleBg: '#475569',
          text: isDark ? '#F8FAFC' : '#1E293B',
          lines: isDark ? '#94A3B8' : '#475569',
          brain: '#FFFFFF',
          cushion: '#FFFFFF',
        };
      case 'gold':
        return {
          circleBg: '#384360', // Dark Navy Circle from the logo
          text: isDark ? '#E5C158' : '#384360', // Gold/Navy text
          lines: isDark ? '#E5C158' : '#384360', // Match lines to text color
          brain: '#FFFFFF',
          cushion: '#FFFFFF',
        };
      case 'dark':
        return {
          circleBg: '#1E293B', // Slate 800
          text: '#F1F5F9',
          lines: '#E2E8F0',
          brain: '#FFFFFF',
          cushion: '#FFFFFF',
        };
      case 'light':
      default:
        return {
          circleBg: '#384360', // Navy
          text: isDark ? '#F3F4F6' : '#384360',
          lines: isDark ? '#F3F4F6' : '#384360',
          brain: '#FFFFFF',
          cushion: '#FFFFFF',
        };
    }
  };

  const colors = getColors();

  // We scale the width horizontally to maintain the 500:325 (1.54) aspect ratio
  const width = size * 1.54;
  const height = size;

  return (
    <svg
      id="tmc-premium-logo"
      width={width}
      height={height}
      viewBox="0 0 500 325"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
    >
      <defs>
        {/* Arc path for text wrapping over the top of the circle */}
        <path
          id="text-arc-path"
          d="M 120 165 A 130 130 0 0 1 380 165"
          fill="none"
        />
      </defs>

      {/* 1. Left Horizontal Line, "EST" Text, and Left Parenthesis Accent */}
      {/* Horizontal Line extending from left edge */}
      <line
        x1="10"
        y1="175"
        x2="95"
        y2="175"
        stroke={colors.lines}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Left Vertical Tick near the word EST */}
      <line
        x1="95"
        y1="140"
        x2="95"
        y2="175"
        stroke={colors.lines}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* "EST" text sitting elegantly above the line */}
      <text
        x="68"
        y="167"
        fill={colors.text}
        fontSize="16"
        fontFamily="'Cormorant Garamond', 'Cinzel', 'Playfair Display', 'Georgia', 'Times New Roman', serif"
        fontWeight="600"
        letterSpacing="2"
        textAnchor="middle"
      >
        EST
      </text>

      {/* 2. Right Horizontal Line, "2020" Text, and Right Parenthesis Accent */}
      {/* Horizontal Line extending to right edge */}
      <line
        x1="405"
        y1="175"
        x2="490"
        y2="175"
        stroke={colors.lines}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Right Vertical Tick near the year 2020 */}
      <line
        x1="405"
        y1="175"
        x2="405"
        y2="210"
        stroke={colors.lines}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* "2020" text sitting elegantly below the line */}
      <text
        x="432"
        y="199"
        fill={colors.text}
        fontSize="16"
        fontFamily="'Cormorant Garamond', 'Cinzel', 'Playfair Display', 'Georgia', 'Times New Roman', serif"
        fontWeight="600"
        letterSpacing="2"
        textAnchor="middle"
      >
        2020
      </text>

      {/* 3. Curved Parentheses-like outer framing lines (brackets) */}
      {/* Left Outer Parenthesis */}
      <path
        d="M 148 105 A 112 112 0 0 0 148 245"
        stroke={colors.lines}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right Outer Parenthesis */}
      <path
        d="M 352 105 A 112 112 0 0 1 352 245"
        stroke={colors.lines}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* 4. Arched "THE MIND CUSHION" Text over the top */}
      <text
        fill={colors.text}
        fontSize="21"
        fontFamily="'Cormorant Garamond', 'Cinzel', 'Playfair Display', 'Georgia', 'Times New Roman', serif"
        fontWeight="bold"
        letterSpacing="4.5"
      >
        <textPath href="#text-arc-path" startOffset="50%" textAnchor="middle">
          THE MIND CUSHION
        </textPath>
      </text>

      {/* 5. Center Solid Circular Emblem */}
      <circle
        cx="250"
        cy="175"
        r="95"
        fill={colors.circleBg}
        stroke={colors.lines}
        strokeWidth="1.5"
      />

      {/* 6. Hand-Drawn Styled White Brain sitting inside the circle */}
      <g id="brain-artwork">
        {/* Left Hemisphere Silhouette */}
        <path
          d="M 246 102 
             C 230 102, 212 108, 208 126 
             C 205 138, 212 145, 206 154 
             C 202 160, 206 172, 214 178 
             C 224 186, 238 184, 246 174 
             Z"
          fill={colors.brain}
        />
        {/* Right Hemisphere Silhouette */}
        <path
          d="M 254 102 
             C 270 102, 288 108, 292 126 
             C 295 138, 288 145, 294 154 
             C 298 160, 294 172, 286 178 
             C 276 186, 262 184, 254 174 
             Z"
          fill={colors.brain}
        />

        {/* Central Fissure / Cleft */}
        <line
          x1="250"
          y1="102"
          x2="250"
          y2="174"
          stroke={colors.circleBg}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Brain Left Hemisphere Convolutions / Folds (Slate Blue Strokes) */}
        <path
          d="M 240 112 C 224 114, 218 124, 222 134"
          stroke={colors.circleBg}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 244 128 C 220 128, 212 138, 216 150"
          stroke={colors.circleBg}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 244 146 C 224 148, 216 158, 226 168"
          stroke={colors.circleBg}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 238 164 C 230 166, 228 172, 234 176"
          stroke={colors.circleBg}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Brain Right Hemisphere Convolutions / Folds (Slate Blue Strokes) */}
        <path
          d="M 260 112 C 276 114, 282 124, 278 134"
          stroke={colors.circleBg}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 256 128 C 280 128, 288 138, 284 150"
          stroke={colors.circleBg}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 256 146 C 276 148, 284 158, 274 168"
          stroke={colors.circleBg}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 262 164 C 270 166, 272 172, 266 176"
          stroke={colors.circleBg}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* 7. Hand-Drawn Styled Cushion sitting under the brain */}
      <g id="cushion-artwork">
        {/* Cushion Base Silhouette */}
        <path
          d="M 172 172 
             C 168 182, 170 212, 172 225 
             C 174 235, 205 242, 250 242 
             C 295 242, 326 235, 328 225 
             C 330 212, 332 182, 328 172 
             C 318 184, 290 190, 250 190 
             C 210 190, 182 184, 172 172 
             Z"
          fill={colors.cushion}
        />

        {/* Cushion Left Wrinkles / Creases */}
        <path
          d="M 172 172 Q 210 192 250 192"
          stroke={colors.circleBg}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 176 195 C 185 202, 205 208, 222 202"
          stroke={colors.circleBg}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Cushion Right Wrinkles / Creases */}
        <path
          d="M 328 172 Q 290 192 250 192"
          stroke={colors.circleBg}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 324 195 C 315 202, 295 208, 278 202"
          stroke={colors.circleBg}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Cushion Bottom Border and Tufting crease */}
        <path
          d="M 182 225 Q 250 232 318 225"
          stroke={colors.circleBg}
          strokeWidth="2.0"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 230 212 Q 250 220 270 212"
          stroke={colors.circleBg}
          strokeWidth="2.0"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
};
