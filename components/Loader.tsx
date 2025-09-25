
import React, { useState, useEffect } from 'react';

const messages = [
  'جاري صنع العناق...',
  'الذكاء الاصطناعي يجمع قلوبكم...',
  'لحظات قليلة وتكتمل الصورة الدافئة...',
  'نضيف اللمسات الأخيرة على عناقكم...',
];

const Loader: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, 2500);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-80">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-rose-500"></div>
      <p className="mt-6 text-lg text-gray-300 animate-pulse">{messages[messageIndex]}</p>
    </div>
  );
};

export default Loader;
