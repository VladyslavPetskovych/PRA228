import { useId } from "react";

// Гранована бордова скляна прикраса-кристал на золотій нитці під іконкою бургер-меню.
// Батьківська кнопка має клас `group`: при наведенні прикраса розгойдується сильніше.
// Зовнішній шар — постійне легке похитування, внутрішній — додатковий замах при hover.
function Bauble({ hidden = false }) {
  const id = useId().replace(/:/g, "");
  const left = `${id}-l`;
  const right = `${id}-r`;

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute left-[70%] top-[27px] -translate-x-1/2 transition-opacity duration-200 ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      <span className="xmas-bauble-sway block">
        <span className="xmas-bauble-swing flex flex-col items-center">
          <span className="block h-[8px] w-px bg-[#D4AF37]" />
          <svg viewBox="0 0 14 22" className="block h-[22px] w-[14px]" focusable="false">
            <defs>
              <linearGradient id={left} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#B23A4C" />
                <stop offset="1" stopColor="#6E1B27" />
              </linearGradient>
              <linearGradient id={right} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7A1F2B" />
                <stop offset="1" stopColor="#3E0C15" />
              </linearGradient>
            </defs>
            {/* золоте кільце-кріплення */}
            <circle cx="7" cy="1.6" r="1.3" fill="none" stroke="#D4AF37" strokeWidth="0.8" />
            <path d="M5 3.4 H9 L8.4 5 H5.6 Z" fill="#D4AF37" />
            {/* грані кристала: світла ліва та темна права половини */}
            <path d="M7 5 L1 11.5 L7 21.5 Z" fill={`url(#${left})`} />
            <path d="M7 5 L13 11.5 L7 21.5 Z" fill={`url(#${right})`} />
            <g stroke="#E9C96B" strokeWidth="0.5" strokeLinejoin="round" fill="none" opacity="0.85">
              <path d="M7 5 L13 11.5 L7 21.5 L1 11.5 Z" />
              <path d="M1 11.5 H13 M7 5 L4.6 11.5 L7 21.5 L9.4 11.5 Z" />
            </g>
            {/* відблиск скла */}
            <path d="M3.4 10.4 L5.6 8 L5 10.4 Z" fill="#fff" opacity="0.55" />
          </svg>
        </span>
      </span>
    </span>
  );
}

export default Bauble;
