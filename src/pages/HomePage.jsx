import React, { useState } from 'react';
import LogoAnimation from '../components/ui/LogoAnimation';

export default function HomePage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full max-w-4xl flex flex-col items-center text-center animate-fade-in px-4 py-12">
      <h1 className="flex-column justify-center items-center text-5xl md:text-8xl font-thin tracking-wide uppercase mb-6 leading-none">
        Чоловіча <LogoAnimation /> Перукарня
      </h1>

      <p className="text-gray-400 max-w-md mx-auto mb-10 text-sm md:text-base uppercase tracking-widest">
        Місце, де створюють стиль та поважають традіції.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        {/* КНОПКА ОТКРЫТИЯ МОДАЛКИ */}
        <button
          onClick={() => setOpen(true)}
          className="w-full bg-white text-black py-4 px-6 font-bold uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors shadow-lg shadow-white/10 active:scale-95 text-center">
          Записатися на стрижку
        </button>

        <a
          href="https://youtube.com/@idemnabukvy"
          target="_blank"
          rel="noreferrer"
          className="w-full border border-gray-600 text-white py-4 px-6 font-bold uppercase tracking-widest text-sm hover:border-white hover:bg-white/5 transition-colors active:scale-95 text-center">
          Ідем на букви
        </a>
      </div>

      {/* MODAL */}
      {open && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setOpen(false)}>
          <div
            className="bg-black w-[95%] max-w-3xl h-[75vh] rounded-xl overflow-hidden relative border border-gray-800"
            onClick={(e) => e.stopPropagation()}>
            {/* close button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 bg-white text-black px-3 py-1 text-sm font-bold rounded">
              ✕
            </button>

            {/* iframe */}
            <iframe
              src="https://onenroll.com/ua/widget/D6jbnRIi"
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
              }}
              allow="payment; geolocation; clipboard-write"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </div>
  );
}
