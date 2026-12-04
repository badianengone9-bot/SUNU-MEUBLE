import React, { useState } from 'react';
import { FURNITURE_ITEMS } from '../data/furniture';

const FILTERS = ['Tous', 'Déjà fabriqué', 'Sur commande'];

export function FurnitureSection({ onSelectItem }) {
  const [activeFilter, setActiveFilter] = useState('Tous');

  const filteredItems =
    activeFilter === 'Tous'
      ? FURNITURE_ITEMS
      : FURNITURE_ITEMS.filter((item) => item.status === activeFilter);

  return (
    <section id="meubles" className="pt-2 sm:pt-6 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Barre de filtres discrète sur desktop, accessible après les cartes ou compacte */}
        <div className="hidden sm:flex items-center justify-between mb-6 pt-4 border-t border-[#EFEAE2]">
          <div>
            <h2 className="font-serif font-bold text-2xl text-[#331E10]">
              Pièces sélectionnées
            </h2>
            <p className="text-sm text-[#6B5B4E] mt-0.5">
              Cliquez sur un meuble pour consulter ses dimensions et contacter l’atelier.
            </p>
          </div>
          <div className="flex items-center gap-2" role="tablist" aria-label="Filtrer par disponibilité">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#331E10] text-white'
                      : 'bg-[#FAF7F2] text-[#6B5B4E] hover:bg-[#F3ECE1] hover:text-[#331E10]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grille 2 colonnes sur mobile (fidèle à la capture : Lit & Armoire côte à côte), 4 colonnes sur desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectItem(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectItem(item);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`${item.name} - ${item.status} - ${item.price}`}
              className="group cursor-pointer bg-white border border-[#E5DFD6] rounded-[18px] p-2.5 sm:p-3.5 flex flex-col transition-all duration-200 hover:border-[#A86519]/50 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A86519]"
            >
              <div className="aspect-[1/0.95] sm:aspect-square rounded-[12px] overflow-hidden bg-[#F5F1EB]">
                <img
                  src={item.image}
                  alt={item.subtitle}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>

              <div className="pt-3 pb-1 px-0.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans font-bold text-[15.5px] sm:text-[17px] text-[#331E10] leading-snug">
                    {item.name}
                  </h3>

                  <div className="mt-2">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[11.5px] sm:text-xs font-semibold ${
                        item.isReady
                          ? 'bg-[#F3EFE6] text-[#6D7A54]'
                          : 'bg-[#F9EDE0] text-[#B26B22]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>

                <p
                  className={`mt-3 font-sans font-bold text-[15.5px] sm:text-[16.5px] ${
                    item.isReady ? 'text-[#331E10]' : 'text-[#A86519]'
                  }`}
                >
                  {item.price}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Filtres mobiles placés proprement sous la grille pour préserver le haut de page identique à la maquette */}
        <div className="mt-6 flex sm:hidden items-center justify-center gap-2 flex-wrap">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                  active
                    ? 'bg-[#331E10] text-white border-[#331E10]'
                    : 'bg-white text-[#6B5B4E] border-[#E5DFD6] hover:border-[#A86519]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
