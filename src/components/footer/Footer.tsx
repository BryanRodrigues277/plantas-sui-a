import { Shield, Lock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-600 py-12 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Amigurumi Pflanzen & Wald Digitaler Guide
          </h3>

          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span>100% Sichere Zahlung</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-green-600" />
              <span>Ihre Daten sind geschützt</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>7 Tage Garantie</span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-500 mb-2">
              © 2025 Amigurumi Pflanzen & Wald Guide. Alle Rechte vorbehalten.
            </p>
            <p className="text-xs text-gray-400">
              Dieses Produkt wird über eine sichere Zahlungsplattform mit Garantie verkauft.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
