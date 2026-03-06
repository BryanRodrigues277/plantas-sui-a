import { useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Meryem Yılmaz',
    image: 'https://image2url.com/r2/default/images/1772814973557-bc50b359-7a97-4987-bb12-6f8aa5aaa2cf.png',
    text: 'Die Modelle sind zauberhaft und die Erklärungen sehr einfach zu befolgen. Ich habe bereits eine wunderschöne Aussicht auf meinem Balkon geschaffen!',
    rating: 5
  },
  {
    name: 'Jale Demir',
    image: 'https://image2url.com/r2/default/images/1772815006162-d42882df-1b1b-4774-9b93-48810e887806.png',
    text: 'Ich habe den Guide gekauft und am selben Tag angefangen, diese kleine Blume zu machen! In weniger als einer Woche habe ich bereits über 10 Teile über Instagram verkauft. Alle Materialien sind praktisch und der Support war grossartig.',
    rating: 5
  }
];

export default function Testimonials() {
  const [visibleCards, setVisibleCards] = useState<number>(0);
  const [timerStarted, setTimerStarted] = useState<boolean>(false);

  useEffect(() => {
    const handleTimerMounted = () => {
      setTimerStarted(true);
    };

    window.addEventListener('timerMounted', handleTimerMounted);

    return () => {
      window.removeEventListener('timerMounted', handleTimerMounted);
    };
  }, []);

  useEffect(() => {
    if (!timerStarted) return;

    const timers: NodeJS.Timeout[] = [];

    testimonials.forEach((_, index) => {
      const timer = setTimeout(() => {
        setVisibleCards(prev => prev + 1);
      }, index * 15000);
      timers.push(timer);
    });

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, [timerStarted]);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Was unsere Schüler sagen:
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12 items-center justify-items-center">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 ${
                index < visibleCards ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
              }`}
              style={{ display: index < visibleCards ? 'block' : 'none' }}
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                loading="lazy"
                width="790"
                height="1024"
                className="w-full h-auto object-contain"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <div className="inline-block bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg">
            Mehr als 3.500 Schüler erstellen bereits ihre Pflanzen
          </div>
        </div>
      </div>
    </section>
  );
}
