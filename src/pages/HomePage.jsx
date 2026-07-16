import React, { useState } from 'react';
import LogoAnimation from '../components/ui/LogoAnimation';

export default function HomePage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center w-full max-w-4xl px-4 py-12 text-center animate-fade-in">
      <h1 className="items-center justify-center mb-6 text-5xl font-thin leading-none tracking-wide uppercase flex-column md:text-8xl">
        Чоловіча <LogoAnimation /> Перукарня
      </h1>

      <p className="max-w-md mx-auto mb-10 text-sm tracking-widest text-gray-400 uppercase md:text-base">
        Місце, де створюють стиль та поважають традіції.
      </p>

      <div className="flex flex-col w-full max-w-md gap-4 sm:flex-row">
        {/* КНОПКА ОТКРЫТИЯ МОДАЛКИ */}
        <button
          onClick={() => setOpen(true)}
          className="flex items-center justify-center w-full px-6 py-4 text-sm font-bold tracking-widest text-center text-black uppercase transition-colors bg-white cursor-pointer hover:bg-transparent hover:text-white">
          Записатися на стрижку
        </button>

        <a
          href="https://youtube.com/@idemnabukvy"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center w-full px-6 py-4 text-sm font-bold tracking-widest text-center text-white uppercase transition-colors border border-gray-600 hover:border-white hover:bg-white/5 active:scale-95">
          Ідем на букви
        </a>
      </div>

      {/* MODAL */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setOpen(false)}>
          <div
            className="bg-black w-[95%] max-w-3xl h-[75vh] rounded-xl overflow-hidden relative border border-gray-800"
            onClick={(e) => e.stopPropagation()}>
            {/* close button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute px-3 py-1 text-sm font-bold text-black bg-white rounded top-3 right-3">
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
