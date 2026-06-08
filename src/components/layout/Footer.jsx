import React from 'react';

export default function Footer() {
  return (
    <footer className="p-6 text-center text-[10px] md:text-xs text-gray-700 uppercase tracking-widest border-t border-gray-900 mt-auto">
      &copy; {new Date().getFullYear()} SoulCuts Barbershop. ОДЕСА.
    </footer>
  );
}