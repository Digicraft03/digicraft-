import { MousePointer2 } from 'lucide-react';
import { Service, Pack } from '../types';

interface ServiceSectionProps {
  id: string;
  title: string;
  description: string;
  packs: Pack[];
  onOrderClick: (service: Service) => void;
}

export default function ServiceSection({
  id,
  title,
  description,
  packs,
  onOrderClick,
}: ServiceSectionProps) {
  const handleClick = () => {
    onOrderClick({ id, title, description, packs });
  };

  return (
    <section id={id} className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-4">
            {title}
          </h2>
          <p className="text-xl text-blue-200">{description}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packs.map((pack, index) => (
            <div
              key={index}
              onClick={handleClick}
              className="group cursor-pointer bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-lg rounded-2xl p-8 border border-blue-400/30 hover:border-purple-400/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
            >
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MousePointer2 className="w-10 h-10 text-white" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-blue-300 mb-3 text-center">
                {pack.name}
              </h3>

              <p className="text-purple-200 mb-4 text-center">
                {pack.description}
              </p>

              <div className="text-center">
                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  {pack.price}
                </span>
              </div>

              <div className="mt-6 text-center">
                <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 group-hover:scale-110">
                  Commander
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
