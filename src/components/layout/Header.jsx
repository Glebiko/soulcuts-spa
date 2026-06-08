import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const isContacts = location.pathname === '/contacts';

  return (
    <header className="px-6 py-5 md:px-12 flex justify-between items-center border-b border-gray-900 sticky top-0 bg-black/80 backdrop-blur-md z-50">
      {/* Логотип */}
      <Link
        to="/"
        className="text-2xl md:text-3xl font-black uppercase hover:text-gray-300 transition-colors">
        <a
          href="https://youtube.com/@idemnabukvy"
          target="_blank"
          rel="noreferrer"
          className="w-16 h-16
            border border-white
            rounded-[16px]
           text-white
            text-[11px]
            text-center
            uppercase
            flex items-center justify-center
            leading-none
            p-[10px]">
          Ідем на букви
        </a>
      </Link>

      {/* Десктопне меню */}
      <nav className="hidden md:flex gap-10 text-sm font-bold uppercase tracking-widest">
        <Link
          to="/"
          className={`transition-colors ${!isContacts ? 'text-white border-b-2 border-white pb-1' : 'text-gray-500 hover:text-white pb-1'}`}>
          Головна
        </Link>
        <Link
          to="/contacts"
          className={`transition-colors ${isContacts ? 'text-white border-b-2 border-white pb-1' : 'text-gray-500 hover:text-white pb-1'}`}>
          Контакти
        </Link>
      </nav>

      {/* Адаптивна кнопка для мобільних */}
      <Link
        to={isContacts ? '/' : '/contacts'}
        className="md:hidden bg-white text-black px-5 py-2.5 rounded-sm font-bold uppercase text-[10px] tracking-widest shadow-sm active:scale-95 transition-transform">
        {isContacts ? 'На головну' : 'Контакти'}
      </Link>
    </header>
  );
}
