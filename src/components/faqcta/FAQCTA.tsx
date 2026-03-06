const CHECKOUT_URL = 'https://pay.hotmart.com/O104784135P?checkoutMode=10';

export default function FAQCTA() {
  return (
    <section className="py-16 bg-gradient-to-br from-green-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 leading-tight">
            Sichern Sie sich jetzt Ihren Guide mit über 100 Anleitungen für nur 9,90 €!
          </h2>

          <a
            href={CHECKOUT_URL}
            className="checkout bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-full text-xl font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-2"
          >
            <span className="text-2xl">✅</span>
            ICH WILL ES JETZT SICHERN!
          </a>

          <p className="text-sm text-gray-500 mt-6">
            🔒 100% sichere Zahlung • Sofortiger Zugriff • 7-Tage-Garantie
          </p>
        </div>
      </div>
    </section>
  );
}
