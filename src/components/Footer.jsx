import React from 'react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E3DCD2] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Logo />
        <p className="text-xs sm:text-sm text-[#6B5B4E]">
          © {new Date().getFullYear()} SUNU MEUBLE — Savoir-faire des menuisiers du Sénégal.
        </p>
      </div>
    </footer>
  );
}
