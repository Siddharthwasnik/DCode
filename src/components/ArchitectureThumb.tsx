export function ArchitectureThumb() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="block h-full w-full bg-[#072122]"
      role="img"
      aria-label="Layered software architecture diagram"
    >
      <rect width="640" height="360" fill="#072122" />
      <g stroke="#b8c7c7" strokeOpacity="0.1" strokeWidth="1">
        <path d="M0 90H640M0 180H640M0 270H640" />
        <path d="M128 0V360M256 0V360M384 0V360M512 0V360" />
      </g>

      {/* Top layer: Client / Interface */}
      <g>
        <rect x="120" y="54" width="400" height="58" fill="#000000" fillOpacity="0.6" stroke="#00c97d" strokeWidth="1.5" />
        <rect x="140" y="71" width="96" height="24" fill="#008673" fillOpacity="0.35" stroke="#00c97d" strokeWidth="1" />
        <rect x="256" y="71" width="128" height="24" fill="#072122" stroke="#b8c7c7" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="404" y="71" width="96" height="24" fill="#072122" stroke="#b8c7c7" strokeOpacity="0.4" strokeWidth="1" />
      </g>

      {/* Vertical seams */}
      <g stroke="#00c97d" strokeWidth="1.5">
        <line x1="188" y1="112" x2="188" y2="150" />
        <line x1="320" y1="112" x2="320" y2="150" />
        <line x1="452" y1="112" x2="452" y2="150" />
      </g>

      {/* Middle layer: Domain & Contracts */}
      <g>
        <rect x="86" y="150" width="468" height="62" fill="#000000" fillOpacity="0.72" stroke="#008673" strokeWidth="1.5" />
        <rect x="108" y="169" width="120" height="24" fill="#072122" stroke="#00c97d" strokeWidth="1" />
        <rect x="250" y="169" width="140" height="24" fill="#000000" stroke="#cc3366" strokeWidth="1.5" />
        <rect x="412" y="169" width="120" height="24" fill="#072122" stroke="#00c97d" strokeWidth="1" />
      </g>

      {/* Highlighted critical dependency path */}
      <g stroke="#cc3366" strokeWidth="1.5">
        <line x1="320" y1="193" x2="320" y2="248" />
        <circle cx="320" cy="248" r="3.5" fill="#cc3366" />
      </g>
      <g stroke="#008673" strokeWidth="1.5">
        <line x1="168" y1="212" x2="168" y2="248" />
        <line x1="472" y1="212" x2="472" y2="248" />
      </g>

      {/* Bottom layer: Storage & Boundaries */}
      <g>
        <rect x="120" y="248" width="126" height="58" fill="#000000" fillOpacity="0.75" stroke="#00c97d" strokeWidth="1.5" />
        <rect x="257" y="248" width="126" height="58" fill="#000000" fillOpacity="0.75" stroke="#cc3366" strokeWidth="1.5" />
        <rect x="394" y="248" width="126" height="58" fill="#000000" fillOpacity="0.75" stroke="#00c97d" strokeWidth="1.5" />

        <line x1="142" y1="270" x2="224" y2="270" stroke="#b8c7c7" strokeOpacity="0.45" strokeWidth="2" />
        <line x1="142" y1="284" x2="198" y2="284" stroke="#00c97d" strokeWidth="2" />

        <line x1="279" y1="270" x2="361" y2="270" stroke="#b8c7c7" strokeOpacity="0.45" strokeWidth="2" />
        <line x1="279" y1="284" x2="338" y2="284" stroke="#cc3366" strokeWidth="2" />

        <line x1="416" y1="270" x2="498" y2="270" stroke="#b8c7c7" strokeOpacity="0.45" strokeWidth="2" />
        <line x1="416" y1="284" x2="476" y2="284" stroke="#00c97d" strokeWidth="2" />
      </g>

      {/* Corner anchors */}
      <rect x="116" y="50" width="8" height="8" fill="#00c97d" />
      <rect x="516" y="50" width="8" height="8" fill="#00c97d" />
      <rect x="82" y="146" width="8" height="8" fill="#008673" />
      <rect x="550" y="146" width="8" height="8" fill="#008673" />
    </svg>
  );
}
