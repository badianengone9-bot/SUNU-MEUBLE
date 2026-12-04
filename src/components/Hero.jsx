import React from 'react';

export function Hero() {
  return (
    <section id="accueil" className="pt-5 sm:pt-8 lg:pt-12 pb-4 sm:pb-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
        {/* Colonne Texte */}
        <div className="lg:col-span-6">
          <p className="font-sans text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#A86519]">
            LE SAVOIR-FAIRE D&apos;ICI
          </p>

          <h1 className="font-serif font-bold text-[2.15rem] sm:text-[2.75rem] lg:text-[3.35rem] leading-[1.12] text-[#331E10] mt-2.5 sm:mt-3.5">
            Des meubles qui ont une histoire.
          </h1>

          <p className="font-sans text-[15px] sm:text-[17px] leading-[1.55] text-[#6B5B4E] mt-3.5 sm:mt-4 max-w-xl">
            Explorez les réalisations de plusieurs menuisiers du Sénégal et contactez l’atelier de votre choix.
          </p>

          {/* Image Hero visible entre le texte et le bouton sur Mobile/Tablette (fidèle à la maquette) */}
          <div className="mt-5 sm:mt-6 lg:hidden">
            <div className="rounded-[20px] overflow-hidden bg-[#F5F1EB] shadow-sm">
              <img
                src="/images/hero-salon.jpg"
                alt="Salon artisanal sénégalais en bois massif avec paniers tressés muraux"
                className="w-full h-[235px] sm:h-[320px] object-cover object-center"
              />
            </div>
          </div>

          <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <a
              href="#meubles"
              className="w-full sm:w-auto lg:min-w-[260px] inline-flex items-center justify-center bg-[#A86519] hover:bg-[#8F5412] active:scale-[0.99] text-white font-semibold text-[15.5px] sm:text-base py-4 px-8 rounded-xl transition-all shadow-sm"
            >
              Découvrir les meubles
            </a>

            <a
              href="#ateliers"
              className="hidden sm:inline-flex items-center justify-center px-6 py-4 rounded-xl border border-[#E3DCD2] text-[#331E10] hover:border-[#A86519] hover:text-[#A86519] font-semibold text-[15px] transition-colors"
            >
              Voir les ateliers
            </a>
          </div>
        </div>

        {/* Colonne Image Hero sur Desktop */}
        <div className="hidden lg:block lg:col-span-6">
          <div className="rounded-[24px] overflow-hidden bg-[#F5F1EB] shadow-md border border-[#E5DFD6]/60">
            <img
              src="/images/hero-salon.jpg"
              alt="Salon artisanal sénégalais en bois massif avec paniers tressés muraux"
              className="w-full h-[430px] object-cover object-center hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
