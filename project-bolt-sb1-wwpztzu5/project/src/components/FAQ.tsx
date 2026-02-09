import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Combien de temps prend la livraison ?',
      answer: 'La livraison dépend du service choisi. En général, ça prend 24h à 5 jours.',
    },
    {
      question: 'Quels format de fichiers recevrai-je ?',
      answer: 'Les fichiers sont livrés en PNG / JPG / PDF / MP4 selon le service.',
    },
    {
      question: 'Puis-je demander des modifications ?',
      answer: 'Oui, vous pouvez demander des modifications jusqu\'à ce que vous soyez satisfait(e).',
    },
    {
      question: 'Comment puis-je payer ?',
      answer: 'Paiement via Baridimob ou CCP selon votre préférence.',
    },
    {
      question: 'Est-ce que vous proposez des modèles prêts à utiliser ?',
      answer: 'Oui, nous mettons à votre disposition des modèles prêts à l\'emploi, entièrement modifiables pour que vous puissiez simplement ajouter vos informations.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <HelpCircle className="w-16 h-16 text-purple-400" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-4">
            FAQ - Questions fréquentes
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-lg rounded-2xl border border-blue-400/30 overflow-hidden transition-all duration-300 hover:border-purple-400/50"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left transition-all duration-300 hover:bg-blue-500/10"
              >
                <span className="text-lg md:text-xl font-semibold text-blue-200 pr-4">
                  {faq.question}
                </span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-purple-400" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-blue-400" />
                  )}
                </div>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? 'max-h-96 opacity-100'
                    : 'max-h-0 opacity-0'
                } overflow-hidden`}
              >
                <div className="px-6 pb-5 text-purple-200 text-base md:text-lg">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
