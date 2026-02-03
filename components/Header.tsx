
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          <span className="gradient-text">LineArt</span> Pro 
          <span className="text-xs align-middle bg-black text-white py-1 px-3 rounded-full font-bold ml-2 uppercase tracking-tighter">Bold Ink Style</span>
        </h1>
        <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          আপনার ছবিকে রূপান্তর করুন গাঢ় এবং মোটা <strong>কালো আউটলাইন ড্রয়িংয়ে</strong>।
        </p>
      </div>
    </header>
  );
};

export default Header;
