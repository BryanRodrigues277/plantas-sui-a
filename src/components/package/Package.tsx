import { Check } from 'lucide-react';

export default function Package() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Was ist im Paket enthalten?
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <img
                src="https://image2url.com/r2/default/images/1772815742463-ed20f1e7-caab-41e1-a441-34b12a391975.png"
                alt="Paketinhalt"
                loading="lazy"
                width="736"
                height="1024"
                className="w-full max-w-lg rounded-xl shadow-2xl"
              />
            </div>

            <div>
              <ul className="space-y-8">
                <li className="flex items-start gap-4 bg-gradient-to-r from-green-50 to-transparent p-4 rounded-lg">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-800 text-lg font-medium">Über 100 exklusive illustrierte Anleitungen</span>
                </li>
                <li className="flex items-start gap-4 bg-gradient-to-r from-green-50 to-transparent p-4 rounded-lg">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-800 text-lg font-medium">Vollständige Materialliste</span>
                </li>
                <li className="flex items-start gap-4 bg-gradient-to-r from-green-50 to-transparent p-4 rounded-lg">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-800 text-lg font-medium">Lebenslanger Zugriff auf den Inhalt</span>
                </li>
                <li className="flex items-start gap-4 bg-gradient-to-r from-green-50 to-transparent p-4 rounded-lg">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-800 text-lg font-medium">Schritt-für-Schritt-Anleitung mit Fotos</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
