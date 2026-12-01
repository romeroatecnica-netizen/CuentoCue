import type { TranslationBundle } from '../i18n/types';

interface CuentoCueSvgProps {
  t: TranslationBundle['diagram'];
}

export function CuentoCueSvg({ t }: CuentoCueSvgProps) {
  return (
    <section
      aria-labelledby="cuentocue-diagram-heading"
      className="no-print bg-white border border-slate-200 rounded-xl p-6"
    >
      <div className="mb-4">
        <h2 id="cuentocue-diagram-heading" className="text-lg font-semibold text-slate-900">
          {t.heading}
        </h2>
        <p className="text-sm text-slate-600 mt-1">{t.caption}</p>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 960 220"
          role="img"
          aria-label={t.caption}
          className="w-full min-w-[640px] h-auto block"
        >
          <defs>
            <marker
              id="cuentocue-arrow-indigo"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
            </marker>
            <marker
              id="cuentocue-arrow-emerald"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
            </marker>
          </defs>

          {/* Subtle background grid */}
          <rect x="0" y="0" width="960" height="220" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />

          {/* Stage 1: Custom Cast & Theme */}
          <rect x="28" y="34" width="260" height="152" rx="10" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="1.5" />
          <circle cx="52" cy="60" r="10" fill="#DBEAFE" />
          <path d="M47 60 L57 60 M52 55 L52 65" stroke="#1E40AF" strokeWidth="1.8" strokeLinecap="round" />
          <text x="70" y="65" fontSize="14" fontWeight="700" fill="#0F172A">
            {t.stage1Title}
          </text>
          <line x1="44" y1="82" x2="272" y2="82" stroke="#E2E8F0" />
          <text x="44" y="110" fontSize="13" fontWeight="500" fill="#334155">
            {t.stage1Line1}
          </text>
          <text x="44" y="138" fontSize="12" fill="#475569">
            {t.stage1Line2}
          </text>
          <rect x="44" y="154" width="78" height="14" rx="4" fill="#EFF6FF" />
          <rect x="128" y="154" width="64" height="14" rx="4" fill="#ECFDF5" />
          <rect x="198" y="154" width="64" height="14" rx="4" fill="#FEF3C7" />

          {/* Connector 1 -> 2 */}
          <line
            x1="288"
            y1="110"
            x2="342"
            y2="110"
            stroke="#1E40AF"
            strokeWidth="2"
            markerEnd="url(#cuentocue-arrow-indigo)"
          />

          {/* Stage 2: Voice Narrator & Extras */}
          <rect x="350" y="34" width="260" height="152" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <circle cx="374" cy="60" r="10" fill="#D1FAE5" />
          <path d="M370 55 L380 60 L370 65 Z" fill="#059669" />
          <text x="392" y="65" fontSize="14" fontWeight="700" fill="#0F172A">
            {t.stage2Title}
          </text>
          <line x1="366" y1="82" x2="594" y2="82" stroke="#E2E8F0" />
          <text x="366" y="110" fontSize="13" fontWeight="500" fill="#334155">
            {t.stage2Line1}
          </text>
          <text x="366" y="138" fontSize="12" fill="#475569">
            {t.stage2Line2}
          </text>
          {/* Soundwave bars */}
          <rect x="366" y="156" width="6" height="10" rx="2" fill="#059669" />
          <rect x="376" y="150" width="6" height="16" rx="2" fill="#059669" />
          <rect x="386" y="154" width="6" height="12" rx="2" fill="#059669" />
          <rect x="396" y="148" width="6" height="18" rx="2" fill="#10B981" />
          <rect x="406" y="155" width="6" height="11" rx="2" fill="#10B981" />

          {/* Connector 2 -> 3 */}
          <line
            x1="610"
            y1="110"
            x2="664"
            y2="110"
            stroke="#059669"
            strokeWidth="2"
            markerEnd="url(#cuentocue-arrow-emerald)"
          />

          {/* Stage 3: Saved Favorites, Print & Share */}
          <rect x="672" y="34" width="260" height="152" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
          <circle cx="696" cy="60" r="10" fill="#FEF3C7" />
          <rect x="691" y="55" width="10" height="10" rx="2" fill="none" stroke="#D97706" strokeWidth="1.8" />
          <text x="714" y="65" fontSize="14" fontWeight="700" fill="#0F172A">
            {t.stage3Title}
          </text>
          <line x1="688" y1="82" x2="916" y2="82" stroke="#E2E8F0" />
          <text x="688" y="110" fontSize="13" fontWeight="500" fill="#334155">
            {t.stage3Line1}
          </text>
          <text x="688" y="138" fontSize="12" fill="#475569">
            {t.stage3Line2}
          </text>
          <rect x="688" y="154" width="90" height="14" rx="4" fill="#FEF3C7" />
          <rect x="784" y="154" width="90" height="14" rx="4" fill="#E0E7FF" />
        </svg>
      </div>
    </section>
  );
}
