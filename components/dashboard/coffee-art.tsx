export function CoffeeArt({ running }: { running: boolean }) {
  return (
    <svg className={"coffee-art" + (running ? " steam-running" : "")} viewBox="0 0 150 110" aria-hidden="true">
      <g className="steam" fill="none" stroke="#a99d89" strokeWidth="2.4" strokeLinecap="round">
        <path d="M55 35 Q48 27 55 19 T55 6" />
        <path d="M71 33 Q64 25 71 17 T71 3" />
        <path d="M87 36 Q80 28 87 21 T87 9" />
      </g>
      <ellipse className="desk-contact" cx="75" cy="101" rx="54" ry="7" />
      <ellipse className="coffee-coaster" cx="75" cy="94" rx="54" ry="12" />
      <ellipse className="coffee-coaster-line" cx="75" cy="94" rx="47" ry="8" />
      <g stroke="#8b7765" strokeWidth="2.3">
        <path d="M106 49 Q132 43 130 60 Q129 75 108 74" fill="#e5cdb6" />
        <path d="M109 55 Q123 51 122 61 Q121 69 109 68" fill="#f3ece1" />
        <ellipse cx="73" cy="90" rx="48" ry="9" fill="#e3cbb5" />
        <path d="M33 51 Q34 88 57 91 Q73 97 91 89 Q109 80 110 51Z" fill="#f4dfc8" />
        <ellipse cx="71.5" cy="51" rx="38.5" ry="13" fill="#f9e8d5" />
        <ellipse cx="71.5" cy="52" rx="32" ry="9" fill="#78513a" />
        <path d="M47 51 Q65 43 90 50" fill="none" stroke="#bd9164" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
