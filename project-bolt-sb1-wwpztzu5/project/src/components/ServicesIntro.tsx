import { ShoppingBag, Zap } from 'lucide-react';

export default function ServicesIntro() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-5xl mx-auto text-center">
        <div className="flex justify-center mb-8">
          <ShoppingBag className="w-16 h-16 text-purple-400" />
        </div>

        <h2 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-6">
          Achetez chez Digicraft
        </h2>

        <p className="text-2xl md:text-3xl text-purple-200 mb-8">
          Découvrez nos offres spéciales dès maintenant !
        </p>

        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-blue-400/30">
          <h3 className="text-3xl font-semibold text-blue-300 mb-4">
            Tout pour votre projet digital
          </h3>
        </div>

        <div className="flex items-center justify-center gap-3 text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
          <Zap className="w-8 h-8 text-blue-400" />
          <span className="font-semibold">Créez, personnalisez, impressionnez</span>
          <Zap className="w-8 h-8 text-purple-400" />
        </div>
      </div>
    </section>
  );
}
