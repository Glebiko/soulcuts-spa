import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ContactsPage from './pages/ContactsPage';

export default function App() {
  return (
    <HashRouter>
      <div className="font-raleway min-h-screen bg-black text-white selection:bg-gray-800 selection:text-white flex flex-col">
        {/* Навігація сайту */}
        <Header />

        {/* Основний вміст екранів */}
        <main className="grow flex flex-col items-center justify-center py-10 relative overflow-hidden">
          {/* Декоративне розмиття на фоні */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-white/2 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 w-full flex justify-center">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/contacts" element={<ContactsPage />} />
              {/* Автоматичний редірект на головну, якщо ввели неправильний шлях */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
        </main>

        {/* Копірайт підвал */}
        <Footer />
      </div>
    </HashRouter>
  );
}