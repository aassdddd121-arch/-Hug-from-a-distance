
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-red-500">
        عناق عن بعد
      </h1>
      <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
        ارفع صورتك وصورة من تحب، ودع الذكاء الاصطناعي يصنع لكم عناقًا دافئًا لا يحده مكان أو زمان.
      </p>
    </header>
  );
};

export default Header;
