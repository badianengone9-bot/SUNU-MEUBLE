import React from 'react';
import { MapPin, Hammer } from 'lucide-react';
import { WORKSHOPS } from '../data/furniture';

export function WorkshopsSection({ onOpenContact }) {
  return (
    <section id="ateliers" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2] border-t border-[#EFEAE2]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#A86519]">
              ARTISANS DU SÉNÉGAL
            </p>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#331E10] mt-1.5">
              Des ateliers choisis pour leur exigence
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="self-start sm:self-auto inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white border border-[#E3DCD2] hover:border-[#A86519] text-sm font-semibold text-[#331E10] transition-colors"
          >
            Prendre contact
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {WORKSHOPS.map((workshop) => (
            <div
              key={workshop.name}
              className="bg-white border border-[#E5DFD6] rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#A86519]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{workshop.city}</span>
                </div>
                <h3 className="font-serif font-bold text-lg text-[#331E10] mt-2">
                  {workshop.name}
                </h3>
                <p className="text-sm text-[#6B5B4E] mt-1.5">{workshop.specialty}</p>
              </div>
              <div className="mt-4 pt-3.5 border-t border-[#F3EFE6] flex items-center gap-2 text-xs font-medium text-[#5A4738]">
                <Hammer className="w-3.5 h-3.5 text-[#A86519]" />
                <span>{workshop.experience}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
