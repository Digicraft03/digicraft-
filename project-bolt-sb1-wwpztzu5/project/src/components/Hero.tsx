import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-indigo-600/20 animate-pulse"></div>

      <div className="text-center z-10 max-w-4xl mx-auto">
        <div className="flex justify-center mb-8">
          <Sparkles className="w-20 h-20 text-blue-400 animate-bounce" />
        </div>

        <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 mb-6 animate-gradient">
          Bienvenue chez Digicraft
        </h1>

        <p className="text-2xl md:text-4xl text-blue-200 font-light tracking-wide">
          Vos idées deviennent des designs digitaux
        </p>

        <div className="mt-12 flex justify-center gap-4">
          <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"></div>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-blue-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
