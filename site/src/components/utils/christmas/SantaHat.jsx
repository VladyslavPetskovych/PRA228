// Пласка геометрична шапка Санти (бордо + бежеве хутро в кольорах бренду),
// нахилена праворуч, з кінчиком, що звисає ліворуч. Сидить на першій літері
// логотипу; розміри й позиція — у відсотках від зображення, тож масштабується
// разом із ним. Літера «P» займає ~38–50% ширини логотипу.
function SantaHat() {
  return (
    <svg
      viewBox="0 0 40 32"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute"
      style={{
        left: "44%",
        bottom: "calc(100% - 3px)",
        width: "20%",
        transform: "translateX(-50%) rotate(10deg)",
        transformOrigin: "50% 90%",
      }}
    >
      {/* ковпак: дві площини, кінчик звисає ліворуч */}
      <path d="M7 23 L21 3.5 L33 23 Z" fill="#B23A4C" />
      <path d="M21 3.5 L33 23 L24 23 Z" fill="#8A2434" />
      {/* загнутий кінчик — окрема темніша площина */}
      <path d="M21 3.5 L9.6 10 L12.4 13.4 L19.2 8.6 Z" fill="#8A2434" strokeLinejoin="round" />
      {/* хутряна облямівка з «стібками» */}
      <rect x="3.5" y="20.5" width="33" height="8" rx="4" fill="#EADFC8" />
      <g fill="#C9B48A">
        <circle cx="10" cy="24.5" r="0.9" />
        <circle cx="15.5" cy="24.5" r="0.9" />
        <circle cx="21" cy="24.5" r="0.9" />
        <circle cx="26.5" cy="24.5" r="0.9" />
        <circle cx="32" cy="24.5" r="0.9" />
      </g>
      {/* помпон */}
      <circle cx="10.6" cy="13.4" r="4" fill="#EADFC8" stroke="#C9B48A" strokeWidth="0.8" />
    </svg>
  );
}

export default SantaHat;
