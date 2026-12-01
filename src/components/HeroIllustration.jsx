import { CheckCircle2, Clock } from 'lucide-react';

function HeroIllustration() {
  return (
    <div className="illustration">
      <svg
        viewBox="0 0 520 460"
        role="img"
        aria-label="Illustration of a city street with a location pin marking a reported issue"
        className="illustration-svg"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8f1fc" />
            <stop offset="100%" stopColor="#f4f8ff" />
          </linearGradient>
          <linearGradient id="bldgA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e4a9a" />
            <stop offset="100%" stopColor="#0f2a5c" />
          </linearGradient>
          <linearGradient id="bldgB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16377a" />
            <stop offset="100%" stopColor="#0a1f44" />
          </linearGradient>
        </defs>

        {/* Background blob */}
        <circle cx="260" cy="220" r="205" fill="url(#skyGrad)" />
        <circle cx="260" cy="220" r="205" fill="none" stroke="#cfe1f8" strokeWidth="1.5" strokeDasharray="4 8" />

        {/* Back buildings */}
        <rect x="70" y="190" width="70" height="150" rx="8" fill="#cfe1f8" />
        <rect x="380" y="170" width="76" height="170" rx="8" fill="#cfe1f8" />

        {/* Front buildings */}
        <rect x="110" y="140" width="90" height="200" rx="10" fill="url(#bldgA)" />
        <rect x="215" y="200" width="80" height="140" rx="10" fill="url(#bldgB)" />
        <rect x="310" y="120" width="86" height="220" rx="10" fill="url(#bldgA)" />

        {/* Windows */}
        <g fill="#e8f1fc" opacity="0.9">
          <rect x="124" y="160" width="14" height="14" rx="3" />
          <rect x="150" y="160" width="14" height="14" rx="3" />
          <rect x="176" y="160" width="14" height="14" rx="3" />
          <rect x="124" y="192" width="14" height="14" rx="3" />
          <rect x="176" y="192" width="14" height="14" rx="3" />
          <rect x="124" y="224" width="14" height="14" rx="3" />
          <rect x="150" y="224" width="14" height="14" rx="3" />
          <rect x="229" y="220" width="14" height="14" rx="3" />
          <rect x="257" y="220" width="14" height="14" rx="3" />
          <rect x="229" y="252" width="14" height="14" rx="3" />
          <rect x="324" y="140" width="14" height="14" rx="3" />
          <rect x="350" y="140" width="14" height="14" rx="3" />
          <rect x="376" y="140" width="10" height="14" rx="3" />
          <rect x="324" y="172" width="14" height="14" rx="3" />
          <rect x="376" y="172" width="10" height="14" rx="3" />
          <rect x="350" y="204" width="14" height="14" rx="3" />
          <rect x="324" y="236" width="14" height="14" rx="3" />
        </g>
        <g fill="#16a34a">
          <rect x="150" y="192" width="14" height="14" rx="3" />
          <rect x="350" y="172" width="14" height="14" rx="3" />
        </g>

        {/* Road */}
        <rect x="40" y="340" width="440" height="70" rx="14" fill="#0a1f44" />
        <g stroke="#e8f1fc" strokeWidth="4" strokeLinecap="round" strokeDasharray="22 18">
          <line x1="64" y1="375" x2="456" y2="375" />
        </g>

        {/* Pothole */}
        <ellipse cx="300" cy="392" rx="26" ry="8" fill="#050f24" />
        <ellipse cx="300" cy="390" rx="26" ry="8" fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="4 4" />

        {/* Streetlight */}
        <g>
          <rect x="94" y="250" width="6" height="92" rx="3" fill="#0f2a5c" />
          <path d="M97 252 Q 97 232 122 232" stroke="#0f2a5c" strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x="116" y="228" width="22" height="9" rx="4" fill="#16a34a" />
        </g>

        {/* Trees */}
        <g>
          <rect x="432" y="300" width="6" height="42" rx="3" fill="#0f2a5c" />
          <circle cx="435" cy="292" r="22" fill="#16a34a" />
          <circle cx="422" cy="304" r="14" fill="#12873e" />
        </g>

        {/* Pin */}
        <g className="illustration-pin">
          <ellipse cx="300" cy="352" rx="16" ry="5" fill="#0a1f44" opacity="0.25" />
          <path
            d="M300 345 C 276 318, 268 300, 268 284 A 32 32 0 1 1 332 284 C 332 300, 324 318, 300 345 Z"
            fill="#16a34a"
          />
          <circle cx="300" cy="284" r="13" fill="#ffffff" />
          <circle cx="300" cy="284" r="5.5" fill="#16a34a" />
        </g>
      </svg>

      {/* Floating sample cards */}
      <div className="float-card float-card-top">
        <span className="float-icon float-icon-amber">
          <Clock size={16} />
        </span>
        <div>
          <strong>Pothole on Main Road</strong>
          <small>Under review · Sample</small>
        </div>
      </div>

      <div className="float-card float-card-bottom">
        <span className="float-icon float-icon-green">
          <CheckCircle2 size={16} />
        </span>
        <div>
          <strong>Streetlight repaired</strong>
          <small>Resolved · Sample</small>
        </div>
      </div>
    </div>
  );
}

export default HeroIllustration;
