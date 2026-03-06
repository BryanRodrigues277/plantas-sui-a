import { memo } from 'react';

function BlackFridayBanner() {
    // Get current date in German format
    const getCurrentDate = () => {
        const today = new Date();
        const day = today.getDate();
        const month = today.toLocaleDateString('de-DE', { month: 'long' });
        return `${day}. ${month}`;
    };

    return (
        <div className="bg-black text-white py-3 px-4 text-center relative z-10">
            <p className="text-sm md:text-base leading-tight">
                Letzter Tag zum Sonderpreis. Nur{' '}
                <strong className="font-extrabold" style={{ color: '#FDD835' }}>HEUTE</strong>,{' '}
                <strong className="font-extrabold" style={{ color: '#FDD835' }}>{getCurrentDate()}</strong>
            </p>
        </div>
    );
}

export default memo(BlackFridayBanner);
