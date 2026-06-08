import React from 'react';
import { MapPin, Phone, Calendar, Heart } from 'lucide-react';
import { FaInstagram, FaYoutube } from 'react-icons/fa';

export default function ContactsPage() {
  return (
    <div className="w-full max-w-4xl flex flex-col animate-fade-in px-4 py-8">
      <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-12 text-center md:text-left border-b border-gray-800 pb-6">
        Контакти
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
        {/* Ліва колонка */}
        <div className="flex flex-col gap-8">
          <div className="flex items-start gap-5 group">
            <div className="bg-gray-900 p-3 rounded-full group-hover:bg-white group-hover:text-black transition-colors">
              <MapPin className="w-6 h-6 shrink-0" />
            </div>
            <div className="pt-1">
              <h3 className="font-bold text-sm uppercase text-gray-500 mb-1 tracking-widest">Адреса</h3>
              <a href="https://maps.app.goo.gl/PXVkKVgf18jY8inR8" target="_blank" rel="noreferrer" className="text-xl md:text-2xl font-medium hover:text-gray-300 transition-colors">
                м. Одеса<br />ул. Канатна, 6
              </a>
            </div>
          </div>
          
          <div className="flex items-start gap-5 group">
            <div className="bg-gray-900 p-3 rounded-full group-hover:bg-white group-hover:text-black transition-colors">
              <Phone className="w-6 h-6 shrink-0" />
            </div>
            <div className="pt-1">
              <h3 className="font-bold text-sm uppercase text-gray-500 mb-1 tracking-widest">Телефон</h3>
              <a href="tel:+380661478027" className="text-xl md:text-2xl font-medium hover:text-gray-300 transition-colors">
                +380 66 147 80 27
              </a>
            </div>
          </div>

          <div className="flex items-start gap-5 group">
            <div className="bg-gray-900 p-3 rounded-full group-hover:bg-white group-hover:text-black transition-colors">
              <Calendar className="w-6 h-6 shrink-0" />
            </div>
            <div className="pt-1">
              <h3 className="font-bold text-sm uppercase text-gray-500 mb-1 tracking-widest">Графік роботи</h3>
              <a href="https://t.me/+voK9HTGqHdczNzhi" target="_blank" rel="noreferrer" className="text-lg font-medium text-blue-400 hover:text-blue-300 transition-colors">
                Дізнатись у Telegram
              </a>
            </div>
          </div>
        </div>

        {/* Права колонка */}
        <div className="flex flex-col gap-8 md:pl-10 md:border-l border-gray-800">
          <div className="flex items-start gap-5">
            <div className="pt-1 w-full">
              <h3 className="font-bold text-sm uppercase text-gray-500 mb-4 tracking-widest flex items-center gap-2">
                Соціальні мережи
              </h3>
              <a href="https://www.instagram.com/idemnabukvy" target="_blank" rel="noreferrer" className="text-xl font-medium hover:text-gray-400 transition-colors flex items-center gap-2 mb-3">
                <FaInstagram className="w-6 h-6" /> Instagram
              </a>
              <a href="https://youtube.com/@idemnabukvy" target="_blank" rel="noreferrer" className="text-xl font-medium hover:text-gray-400 transition-colors flex items-center gap-2">
                <FaYoutube className="w-6 h-6" /> YouTube канал
              </a>
            </div>
          </div>

          <div className="flex items-start gap-5 mt-4">
            <div className="pt-1 w-full">
              <h3 className="font-bold text-sm uppercase text-gray-500 mb-4 tracking-widest flex items-center gap-2">
                <Heart className="w-4 h-4" /> Підтримати проект
              </h3>
              <a href="https://buymeacoffee.com/idemnabukvy" target="_blank" rel="noreferrer" className="block text-lg font-medium hover:text-yellow-400 transition-colors mb-3">
                Buy Me a Coffee
              </a>
              <a href="https://send.monobank.ua/jar/5Vj3iCFRsy" target="_blank" rel="noreferrer" className="block text-lg font-medium hover:text-purple-400 transition-colors">
                Mono Банка
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
