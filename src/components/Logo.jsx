import React from 'react';

export function Logo({ className = '' }) {
  return (
    <a
      href="#accueil"
      className={`inline-flex items-center gap-2.5 group focus:outline-none ${className}`}
      aria-label="SUNU MEUBLE - Accueil"
    >
      {/* Emblème géométrique circulaire SUNU MEUBLE */}
      <svg
        viewBox="0 0 48 48"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="sunu-logo-clip">
            <circle cx="24" cy="24" r="20" />
          </clipPath>
        </defs>
        <g clipPath="url(#sunu-logo-clip)">
          {/* Forme ocre (haut-gauche) */}
          <path
            d="M4 4H26V14.5H17.5C15.8 14.5 14.5 15.8 14.5 17.5V28L4 36.5V4Z"
            fill="#B36D1D"
          />
          <path
            d="M4 25.5H17.5V31.5L10.5 37.5H4V25.5Z"
            fill="#B36D1D"
          />
          {/* Forme espresso (bas-droite + pont central en S) */}
          <path
            d="M28.5 4H44V44H22V33.5H30.5C32.2 33.5 33.5 32.2 33.5 30.5V20L44 11.5V4H28.5Z"
            fill="#4A2E1B"
          />
          <path
            d="M28.5 4H34V16.5L26.5 22.5H17.5V16.5H28.5V4Z"
            fill="#4A2E1B"
          />
          <path
            d="M17.5 16.5H30.5V24.5H22.5V31.5H17.5V16.5Z"
            fill="#4A2E1B"
          />
          {/* Lignes blanches épurées créant le S */}
          <path
            d="M26 4V14.5H17.5C15.8 14.5 14.5 15.8 14.5 17.5V28L4 36.5"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44 11.5L33.5 20V30.5C33.5 32.2 32.2 33.5 30.5 33.5H22V44"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-serif font-extrabold text-[18px] sm:text-[19px] tracking-[0.04em] text-[#3B2313]">
          SUNU
        </span>
        <span className="font-sans font-semibold text-[10.5px] sm:text-[11px] tracking-[0.16em] text-[#A86519] mt-0.5">
          MEUBLE
        </span>
      </div>
    </a>
  );
}
