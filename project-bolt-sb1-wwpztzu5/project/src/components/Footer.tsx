import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-8">
          <Sparkles className="w-16 h-16 text-purple-400 animate-pulse" />
        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-8">
          Commandez nos services facilement en un seul clic
        </h2>

        <p className="text-xl md:text-2xl text-blue-200 mb-12">
          Nous sommes là pour vous accompagner à chaque étape
        </p>

        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-lg rounded-3xl p-8 border border-blue-400/30 mb-12">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex gap-4">
              <div className="h-1 w-16 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
              <div className="h-1 w-16 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"></div>
              <div className="h-1 w-16 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-400/30 pt-8">
          <p className="text-blue-300 text-lg">
            © 2026 Digicraft Studio – Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}
