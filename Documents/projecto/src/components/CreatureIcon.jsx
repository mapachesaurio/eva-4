import PropTypes from 'prop-types';

const HABITAT_COLORS = {
  Land: { bg: '#2d5016', fg: '#4a7c23', accent: '#6baa33' },
  Water: { bg: '#0c3547', fg: '#1a6b8a', accent: '#2ea3c9' },
  Air: { bg: '#3a2560', fg: '#6b3fa0', accent: '#9b6fd0' },
  'Land/Water': { bg: '#1a4040', fg: '#2a7070', accent: '#3a9a9a' },
};

const DIET_ICONS = {
  Carnivore: (color) => (
    <g>
      <circle cx="50" cy="32" r="18" fill={color.fg} />
      <polygon points="38,26 50,18 62,26" fill={color.accent} />
      <ellipse cx="50" cy="60" rx="22" ry="16" fill={color.fg} />
      <rect x="35" y="72" width="6" height="12" rx="3" fill={color.fg} />
      <rect x="59" y="72" width="6" height="12" rx="3" fill={color.fg} />
      <circle cx="44" cy="30" r="3" fill={color.bg} />
      <circle cx="56" cy="30" r="3" fill={color.bg} />
      <path d="M42,38 L50,42 L58,38" stroke={color.bg} strokeWidth="2" fill="none" />
      <polygon points="30,55 22,50 22,60" fill={color.accent} />
      <polygon points="70,55 78,50 78,60" fill={color.accent} />
      <path d="M50,76 L50,92" stroke={color.fg} strokeWidth="3" />
      <path d="M42,92 L58,92" stroke={color.fg} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  Herbivore: (color) => (
    <g>
      <ellipse cx="50" cy="35" rx="16" ry="14" fill={color.fg} />
      <ellipse cx="50" cy="60" rx="20" ry="18" fill={color.fg} />
      <rect x="36" y="74" width="6" height="14" rx="3" fill={color.fg} />
      <rect x="58" y="74" width="6" height="14" rx="3" fill={color.fg} />
      <circle cx="44" cy="33" r="2.5" fill={color.bg} />
      <circle cx="56" cy="33" r="2.5" fill={color.bg} />
      <ellipse cx="50" cy="40" rx="4" ry="2.5" fill={color.accent} />
      <polygon points="38,22 34,10 42,20" fill={color.accent} />
      <polygon points="62,22 66,10 58,20" fill={color.accent} />
      <path d="M42,20 L36,6" stroke={color.fg} strokeWidth="3" strokeLinecap="round" />
      <path d="M62,20 L68,8" stroke={color.fg} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  Omnivore: (color) => (
    <g>
      <circle cx="50" cy="32" r="16" fill={color.fg} />
      <ellipse cx="50" cy="58" rx="18" ry="16" fill={color.fg} />
      <rect x="37" y="70" width="5" height="14" rx="2.5" fill={color.fg} />
      <rect x="58" y="70" width="5" height="14" rx="2.5" fill={color.fg} />
      <circle cx="44" cy="30" r="2.5" fill={color.bg} />
      <circle cx="56" cy="30" r="2.5" fill={color.bg} />
      <ellipse cx="50" cy="38" rx="5" ry="3" fill={color.accent} />
      <polygon points="34,26 26,22 30,32" fill={color.accent} />
      <polygon points="66,26 74,22 70,32" fill={color.accent} />
    </g>
  ),
};

const WATER_CREATURE = (color) => (
  <g>
    <ellipse cx="50" cy="45" rx="30" ry="14" fill={color.fg} />
    <polygon points="18,45 6,32 6,58" fill={color.accent} />
    <circle cx="62" cy="42" r="3" fill={color.bg} />
    <path d="M35,45 Q50,35 65,45" stroke={color.accent} strokeWidth="2" fill="none" />
    <path d="M35,48 Q50,58 65,48" stroke={color.accent} strokeWidth="2" fill="none" />
    <polygon points="50,30 44,20 56,20" fill={color.fg} />
    <path d="M50,59 L50,68" stroke={color.fg} strokeWidth="2" />
    <path d="M42,68 L58,68" stroke={color.fg} strokeWidth="2" strokeLinecap="round" />
  </g>
);

const AIR_CREATURE = (color) => (
  <g>
    <ellipse cx="50" cy="45" rx="12" ry="10" fill={color.fg} />
    <polygon points="62,45 75,38 75,52" fill={color.accent} />
    <circle cx="56" cy="42" r="2.5" fill={color.bg} />
    <ellipse cx="38" cy="42" rx="4" ry="2" fill={color.accent} />
    <path d="M38,40 L10,25 L12,42 L38,42" fill={color.fg} />
    <path d="M62,40 L90,25 L88,42 L62,42" fill={color.fg} />
    <path d="M44,55 L38,72" stroke={color.fg} strokeWidth="3" strokeLinecap="round" />
    <path d="M56,55 L62,72" stroke={color.fg} strokeWidth="3" strokeLinecap="round" />
    <polygon points="38,72 34,78 42,78" fill={color.fg} />
    <polygon points="62,72 58,78 66,78" fill={color.fg} />
  </g>
);

const CreatureIcon = ({ habitat, diet, name }) => {
  const colors = HABITAT_COLORS[habitat] || HABITAT_COLORS.Land;

  let creature;

  if (habitat === 'Water') {
    creature = WATER_CREATURE(colors);
  } else if (habitat === 'Air') {
    creature = AIR_CREATURE(colors);
  } else {
    const iconFn = DIET_ICONS[diet] || DIET_ICONS.Omnivore;
    creature = iconFn(colors);
  }

  const initial = (name || '?')[0].toUpperCase();

  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id={`grad-${habitat}-${diet}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.bg} />
          <stop offset="100%" stopColor={colors.fg} stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="12" fill={`url(#grad-${habitat}-${diet})`} />
      {creature}
      <text
        x="50"
        y="98"
        textAnchor="middle"
        fill={colors.accent}
        fontSize="10"
        fontWeight="bold"
        fontFamily="sans-serif"
        opacity="0.7"
      >
        {initial}
      </text>
    </svg>
  );
};

CreatureIcon.propTypes = {
  habitat: PropTypes.string.isRequired,
  diet: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
};

export default CreatureIcon;
