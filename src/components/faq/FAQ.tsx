import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Ist der Guide für Häkelanfänger geeignet?',
    answer: 'Ja! Der Guide wurde sowohl für Anfänger als auch für Erfahrene konzipiert. Jedes Rezept wird mit bebilderten Schritt-für-Schritt-Anleitungen und detaillierten Erklärungen geliefert, was das Lernen von den Grundlagen bis zu den komplexesten Modellen erleichtert.'
  },
  {
    question: 'Wie viele Modelle sind enthalten?',
    answer: 'Unser Guide konzentriert sich auf Amigurumis von Pflanzen- und Waldelementen mit über 100 exklusiven Modellen. Es gibt viele Optionen für verschiedene Kakteen, Sukkulenten, Blumen, Pilze und andere dekorative Elemente, die Sie erstellen können.'
  },
  {
    question: 'Gibt es Unterstützung bei Fragen?',
    answer: 'Ja! Sie haben Zugang zu speziellem Support, um Ihre Fragen zu Rezepten und Techniken zu stellen. Unser Team ist bereit, Ihnen in jeder Phase Ihres Lernprozesses zu helfen.'
  },
  {
    question: 'Ist der Einkauf auf dieser Website sicher?',
    answer: 'Absolut! Wir verwenden eine sichere und zertifizierte Zahlungsplattform mit Datenschutz und Verschlüsselung. Ausserdem bieten wir eine 7-Tage-Garantie, damit Sie es risikofrei ausprobieren können.'
  },
  {
    question: 'Ist der Zugriff lebenslang?',
    answer: 'Ja! Nach dem Kauf haben Sie lebenslangen Zugriff auf den Guide. Sie können ihn so oft wie Sie möchten herunterladen, speichern und darauf zugreifen; es gibt kein Ablaufdatum oder zusätzliche Gebühren.'
  },
  {
    question: 'Warum ist es so günstig? Ist das echt?',
    answer: 'Ja, es ist echt! Unser Ziel ist es, Wissen für so viele Menschen wie möglich zugänglich zu machen. Da es sich um ein digitales Produkt handelt, haben wir keine Druck- oder Versandkosten, was es uns ermöglicht, allen Kunsthandwerkern einen fairen und erschwinglichen Preis anzubieten.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Häufig gestellte Fragen
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200"
            >
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-green-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-4 text-gray-600 leading-relaxed">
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
