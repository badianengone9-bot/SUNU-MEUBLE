import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FurnitureSection } from './components/FurnitureSection';
import { WorkshopsSection } from './components/WorkshopsSection';
import { Footer } from './components/Footer';
import { FurnitureModal } from './components/FurnitureModal';

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [generalContactOpen, setGeneralContactOpen] = useState(false);

  const handleCloseModal = () => {
    setSelectedItem(null);
    setGeneralContactOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header onOpenContact={() => setGeneralContactOpen(true)} />
      <main className="flex-1">
        <Hero />
        <FurnitureSection onSelectItem={(item) => setSelectedItem(item)} />
        <WorkshopsSection onOpenContact={() => setGeneralContactOpen(true)} />
      </main>
      <Footer />

      <FurnitureModal
        item={selectedItem}
        isGeneralContact={generalContactOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
