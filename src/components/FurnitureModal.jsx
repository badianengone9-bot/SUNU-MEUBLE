import React, { useState, useEffect } from 'react';
import { X, MapPin, Phone, CheckCircle2, Ruler, Trees, Clock } from 'lucide-react';

export function FurnitureModal({ item, isGeneralContact, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setMessage(
      item
        ? `Bonjour, je suis intéressé(e) par « ${item.name} » (${item.subtitle}).`
        : 'Bonjour, je souhaite obtenir un devis pour un meuble sur mesure.'
    );
  }, [item, isGeneralContact]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item && !isGeneralContact) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#331E10]/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl bg-white rounded-t-3xl sm:rounded-2xl border border-[#E3DCD2] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={item ? item.name : 'Contacter un atelier'}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EFEAE2]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#A86519]">
              {item ? item.workshop : 'SUNU MEUBLE · Sénégal'}
            </p>
            <h3 className="font-serif font-bold text-xl text-[#331E10]">
              {item ? item.subtitle : 'Contacter un atelier'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#3B2313] hover:bg-[#FAF7F2] transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {item && (
            <>
              <div className="flex flex-col sm:flex-row gap-4">
                <img
                  src={item.image}
                  alt={item.subtitle}
                  className="w-full sm:w-40 h-44 sm:h-40 rounded-xl object-cover bg-[#F5F1EB] shrink-0"
                />
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          item.isReady
                            ? 'bg-[#F3EFE6] text-[#6D7A54]'
                            : 'bg-[#F9EDE0] text-[#B26B22]'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span
                        className={`font-bold text-base ${
                          item.isReady ? 'text-[#331E10]' : 'text-[#A86519]'
                        }`}
                      >
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-[#6B5B4E] mt-2.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#FAF7F2] rounded-xl p-3.5 text-xs text-[#5A4738]">
                <div className="flex items-center gap-2">
                  <Trees className="w-4 h-4 text-[#A86519] shrink-0" />
                  <span>{item.wood}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-[#A86519] shrink-0" />
                  <span>{item.dimensions}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#A86519] shrink-0" />
                  <span>{item.city}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#A86519] shrink-0" />
                  <span>{item.leadTime}</span>
                </div>
              </div>
            </>
          )}

          {submitted ? (
            <div className="rounded-2xl bg-[#F3EFE6] p-5 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-[#6D7A54] mx-auto" />
              <h4 className="font-serif font-bold text-lg text-[#331E10]">
                Demande envoyée avec succès
              </h4>
              <p className="text-sm text-[#5A4738]">
                Merci {name}. {item ? item.workshop : 'L’atelier sélectionné'} vous recontactera très rapidement au {phone}.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#A86519] text-white text-sm font-semibold hover:bg-[#8F5412] transition-colors"
              >
                Fermer
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#331E10]">
                Contacter {item ? item.workshop : 'un menuisier partenaire'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre prénom et nom"
                  className="w-full rounded-xl border border-[#E3DCD2] px-3.5 py-2.5 text-sm text-[#331E10] placeholder:text-[#9A8A7D] focus:outline-none focus:border-[#A86519]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Téléphone (ex: 77 000 00 00)"
                  className="w-full rounded-xl border border-[#E3DCD2] px-3.5 py-2.5 text-sm text-[#331E10] placeholder:text-[#9A8A7D] focus:outline-none focus:border-[#A86519]"
                />
              </div>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-[#E3DCD2] px-3.5 py-2.5 text-sm text-[#331E10] placeholder:text-[#9A8A7D] focus:outline-none focus:border-[#A86519]"
              />
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  className="flex-1 bg-[#A86519] hover:bg-[#8F5412] text-white font-semibold text-sm py-3 px-5 rounded-xl transition-colors"
                >
                  Envoyer ma demande
                </button>
                {item && (
                  <a
                    href={`tel:${item.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 border border-[#E3DCD2] hover:border-[#A86519] text-[#331E10] font-semibold text-sm py-3 px-4 rounded-xl transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#A86519]" />
                    <span>{item.phone}</span>
                  </a>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
