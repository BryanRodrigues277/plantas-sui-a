import { Monitor, Lock, Mail } from 'lucide-react';

export default function Security() {
  return (
    <section className="py-12 bg-green-600">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="flex justify-center mb-4">
                <Monitor className="w-16 h-16 text-pink-500" />
              </div>
              <p className="text-gray-800 text-lg leading-relaxed">
                Die Zahlungsplattform ist{' '}
                <strong className="text-gray-900">zertifiziert und genehmigt.</strong>
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="flex justify-center mb-4">
                <Lock className="w-16 h-16 text-pink-500" />
              </div>
              <p className="text-gray-800 text-lg leading-relaxed">
                Ihre Finanzdaten{' '}
                <strong className="text-gray-900">bleiben vollständig vertraulich und geschützt.</strong>
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="flex justify-center mb-4">
                <Mail className="w-16 h-16 text-pink-500" />
              </div>
              <p className="text-gray-800 text-lg leading-relaxed">
                Ihre Zugangsdaten <strong className="text-gray-900">werden per E-Mail und WhatsApp zugestellt.</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
