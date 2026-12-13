// Ялинка в стилі лінійної графіки логотипу: ярусний контур бежевою лінією,
// помаранчеві гірлянди-діагоналі, мерехтливі вогники та золота зірка-іскра.
const LIGHTS = [
  { x: 14.6, y: 20, c: "#F2C94C" },
  { x: 21.4, y: 18.1, c: "#FFF4D6" },
  { x: 11.5, y: 29.6, c: "#C04456" },
  { x: 18, y: 27.6, c: "#F2C94C" },
  { x: 24.5, y: 25.7, c: "#FFF4D6" },
  { x: 14, y: 33.2, c: "#F2C94C" },
  { x: 22, y: 33.2, c: "#C04456" },
];

function ChristmasTree({ className = "" }) {
  return (
    <svg
      viewBox="0 0 36 44"
      className={`xmas-tree h-10 w-auto shrink-0 overflow-visible ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* стовбур */}
      <path d="M18 36 V41" stroke="#B86F21" strokeWidth="2.2" strokeLinecap="round" />

      {/* ярусний силует */}
      <path
        d="M18 9 L25.5 17.5 L22.2 17.5 L29.5 26.5 L25.8 26.5 L33 36 L3 36 L10.2 26.5 L6.5 26.5 L13.8 17.5 L10.5 17.5 Z"
        fill="rgba(184,111,33,0.14)"
        stroke="#D7C7A5"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* гірлянди */}
      <g stroke="#B86F21" strokeWidth="1.1" strokeLinecap="round" fill="none">
        <path d="M12.5 20.6 L23.6 17.4" />
        <path d="M9.4 30.2 L26.6 25.2" />
        <path d="M9 33.2 L27 33.2" strokeDasharray="0.1 3" strokeWidth="1.4" />
      </g>

      {/* вогники */}
      {LIGHTS.map((l, i) => (
        <circle
          key={i}
          className="xmas-light"
          cx={l.x}
          cy={l.y}
          r="1.25"
          fill={l.c}
          style={{ animationDelay: `${(i * 0.43) % 1.8}s` }}
        />
      ))}

      {/* зірка-іскра */}
      <path
        className="xmas-star"
        d="M18 0 Q18.9 3.1 22.2 4.2 Q18.9 5.3 18 8.4 Q17.1 5.3 13.8 4.2 Q17.1 3.1 18 0 Z"
        fill="#F2C94C"
      />
    </svg>
  );
}

export default ChristmasTree;
