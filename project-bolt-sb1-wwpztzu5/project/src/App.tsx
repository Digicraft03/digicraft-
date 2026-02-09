import { useState } from 'react';
import Hero from './components/Hero';
import ServicesIntro from './components/ServicesIntro';
import ServiceSection from './components/ServiceSection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';
import { Service } from './types';

function App() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleServiceClick = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-950">
      <Hero />
      <ServicesIntro />

      <ServiceSection
        id="templates-story"
        title="Templates Story"
        description="Créez des stories captivantes pour vos réseaux sociaux"
        packs={[
          { name: 'Pack Solo', description: '1 story', price: '500 DA' },
          { name: 'Pack Pro', description: '10 stories', price: '3500 DA' }
        ]}
        onOrderClick={handleServiceClick}
      />

      <ServiceSection
        id="menus"
        title="Menus Personnalisés"
        description="Des menus élégants pour votre restaurant ou café"
        packs={[
          { name: 'Menu Statique', description: 'Design classique', price: '600 DA' },
          { name: 'Menu Animé', description: 'Design interactif', price: '1000 DA' }
        ]}
        onOrderClick={handleServiceClick}
      />

      <ServiceSection
        id="invitations"
        title="Invitations"
        description="Invitations uniques pour vos événements spéciaux"
        packs={[
          { name: 'Invitation Statique', description: 'Design élégant', price: '300 DA' },
          { name: 'Invitation Animée', description: 'Design dynamique', price: '600 DA' }
        ]}
        onOrderClick={handleServiceClick}
      />

      <ServiceSection
        id="sites-web"
        title="Sites Web"
        description="Sites web professionnels pour votre présence en ligne"
        packs={[
          { name: 'Site Vitrine', description: 'Présentation professionnelle', price: '8000 DA' },
          { name: 'Site E-commerce', description: 'Boutique en ligne complète', price: '15000 DA' },
          { name: 'Landing Page', description: 'Page de conversion', price: '5000 DA' },
          { name: 'Portfolio', description: 'Showcase créatif', price: '7000 DA' }
        ]}
        onOrderClick={handleServiceClick}
      />

      <ServiceSection
        id="powerpoint"
        title="Templates PowerPoint"
        description="Présentations professionnelles et impactantes"
        packs={[
          { name: 'Template PowerPoint', description: 'Design personnalisé', price: '2500 DA' }
        ]}
        onOrderClick={handleServiceClick}
      />

      <ServiceSection
        id="word"
        title="Templates Word"
        description="Documents Word élégants et professionnels"
        packs={[
          { name: 'Template Word', description: 'Design personnalisé', price: '1500 DA' }
        ]}
        onOrderClick={handleServiceClick}
      />

      <ServiceSection
        id="memoires"
        title="Mémoires Académiques"
        description="Mise en page professionnelle de vos travaux académiques"
        packs={[
          { name: 'Mémoire en LaTeX', description: 'Format académique professionnel', price: '5000 DA' }
        ]}
        onOrderClick={handleServiceClick}
      />

      <ServiceSection
        id="videos"
        title="Montages Vidéos"
        description="Montages vidéo créatifs et professionnels"
        packs={[
          { name: 'Montage Vidéo', description: 'Édition professionnelle', price: '2000 DA' }
        ]}
        onOrderClick={handleServiceClick}
      />

      <ServiceSection
        id="flyer"
        title="Flyer"
        description="Flyers attrayants pour votre communication"
        packs={[
          { name: 'Flyer (A6/A5)', description: 'Design impactant', price: '2000 DA' }
        ]}
        onOrderClick={handleServiceClick}
      />

      <ServiceSection
        id="affiche"
        title="Affiche"
        description="Affiches grand format pour vos campagnes"
        packs={[
          { name: 'Affiche (A3/A2)', description: 'Design professionnel', price: '3000 DA' }
        ]}
        onOrderClick={handleServiceClick}
      />

      <FAQ />
      <Footer />

      {isModalOpen && selectedService && (
        <OrderModal
          service={selectedService}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
