import { X } from 'lucide-react';
import { useState } from 'react';
import { Service, OrderFormData } from '../types';

interface OrderModalProps {
  service: Service;
  onClose: () => void;
}

export default function OrderModal({ service, onClose }: OrderModalProps) {
  const [formData, setFormData] = useState<OrderFormData>({
    nom: '',
    telephone: '',
    email: '',
    marque: '',
    slogan: '',
    description: '',
    styleModerne: false,
    styleMinimaliste: false,
    styleLuxe: false,
    styleFeminin: false,
    styleClassique: false,
    styleAutre: '',
    couleursPreferees: '',
    couleursEviter: '',
    formatPNG: false,
    formatJPG: false,
    formatPDF: false,
    formatMP4: false,
    formatCanva: false,
    formatAutre: '',
    remarques: '',
    confirmation: false,
    selectedPack: service.packs[0]?.name || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.confirmation) {
      alert('Veuillez confirmer que les informations sont correctes');
      return;
    }
    alert('Commande envoyée avec succès ! Nous vous contacterons bientôt.');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-3xl max-w-3xl w-full my-8 border border-blue-400/30">
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 rounded-t-3xl flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">{service.title}</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          <div className="bg-blue-500/10 border border-blue-400/30 rounded-xl p-4">
            <p className="text-blue-200 text-sm">
              Remplissez ce formulaire pour commander ce service. Nous vous contacterons rapidement pour confirmation.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-purple-300">Sélectionnez votre pack</h3>
            <div className="grid gap-3">
              {service.packs.map((pack, index) => (
                <label
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    formData.selectedPack === pack.name
                      ? 'border-purple-400 bg-purple-500/20'
                      : 'border-blue-400/30 bg-blue-500/10 hover:bg-blue-500/20'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-blue-200">{pack.name}</div>
                    <div className="text-sm text-purple-200">{pack.description}</div>
                  </div>
                  <div className="text-xl font-bold text-purple-300">{pack.price}</div>
                  <input
                    type="radio"
                    name="selectedPack"
                    value={pack.name}
                    checked={formData.selectedPack === pack.name}
                    onChange={(e) => setFormData({ ...formData, selectedPack: e.target.value })}
                    className="ml-4"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-purple-300">Informations du client</h3>
            <input
              type="text"
              placeholder="Nom et prénom"
              required
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              className="w-full px-4 py-3 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
            />
            <input
              type="tel"
              placeholder="Numéro de téléphone"
              required
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
              className="w-full px-4 py-3 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
            />
            <input
              type="email"
              placeholder="Adresse e-mail"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-purple-300">Détails de votre projet</h3>
            <input
              type="text"
              placeholder="Nom de la marque / entreprise"
              value={formData.marque}
              onChange={(e) => setFormData({ ...formData, marque: e.target.value })}
              className="w-full px-4 py-3 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
            />
            <input
              type="text"
              placeholder="Slogan (si vous en avez un)"
              value={formData.slogan}
              onChange={(e) => setFormData({ ...formData, slogan: e.target.value })}
              className="w-full px-4 py-3 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
            />
            <textarea
              placeholder="Décrivez votre projet en quelques mots"
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-purple-300">Style & couleurs</h3>
            <div className="space-y-2">
              <p className="text-blue-200 text-sm">Style souhaité :</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'styleModerne', label: 'Moderne' },
                  { key: 'styleMinimaliste', label: 'Minimaliste' },
                  { key: 'styleLuxe', label: 'Luxe' },
                  { key: 'styleFeminin', label: 'Féminin' },
                  { key: 'styleClassique', label: 'Classique' },
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-center space-x-2 text-blue-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData[key as keyof OrderFormData] as boolean}
                      onChange={(e) => setFormData({ ...formData, [key]: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
              <input
                type="text"
                placeholder="Autre style"
                value={formData.styleAutre}
                onChange={(e) => setFormData({ ...formData, styleAutre: e.target.value })}
                className="w-full px-4 py-2 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
              />
            </div>
            <input
              type="text"
              placeholder="Couleurs préférées"
              value={formData.couleursPreferees}
              onChange={(e) => setFormData({ ...formData, couleursPreferees: e.target.value })}
              className="w-full px-4 py-3 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
            />
            <input
              type="text"
              placeholder="Couleurs à éviter"
              value={formData.couleursEviter}
              onChange={(e) => setFormData({ ...formData, couleursEviter: e.target.value })}
              className="w-full px-4 py-3 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-purple-300">Format de livraison</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { key: 'formatPNG', label: 'PNG' },
                { key: 'formatJPG', label: 'JPG' },
                { key: 'formatPDF', label: 'PDF' },
                { key: 'formatMP4', label: 'MP4 (vidéo)' },
                { key: 'formatCanva', label: 'Fichier modifiable Canva' },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center space-x-2 text-blue-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData[key as keyof OrderFormData] as boolean}
                    onChange={(e) => setFormData({ ...formData, [key]: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
            <input
              type="text"
              placeholder="Autre format"
              value={formData.formatAutre}
              onChange={(e) => setFormData({ ...formData, formatAutre: e.target.value })}
              className="w-full px-4 py-2 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-purple-300">Remarques / Informations supplémentaires</h3>
            <textarea
              placeholder="Vos remarques..."
              rows={4}
              value={formData.remarques}
              onChange={(e) => setFormData({ ...formData, remarques: e.target.value })}
              className="w-full px-4 py-3 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-purple-300">Confirmation</h3>
            <label className="flex items-start space-x-3 text-blue-200 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={formData.confirmation}
                onChange={(e) => setFormData({ ...formData, confirmation: e.target.checked })}
                className="w-5 h-5 mt-1"
              />
              <span>Je confirme que les informations fournies sont correctes et complètes</span>
            </label>
          </div>

          <div className="bg-purple-500/10 border border-purple-400/30 rounded-xl p-4">
            <p className="text-purple-200 text-sm text-center mb-2">
              Cliquez sur "Envoyer" pour valider votre commande.
            </p>
            <p className="text-purple-200 text-xs text-center">
              Nous vous répondrons dans les plus brefs délais.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover:scale-105"
          >
            Envoyer la commande
          </button>
        </form>
      </div>
    </div>
  );
}
