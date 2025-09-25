
import React from 'react';

interface ResultDisplayProps {
  imageUrl: string;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageUrl, onReset }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'hug-from-a-distance.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-red-500">اكتمل العناق!</h2>
      <div className="relative group overflow-hidden rounded-lg shadow-lg aspect-square max-w-lg mx-auto border-2 border-rose-500/50">
        <img src={imageUrl} alt="Generated hug" className="w-full h-full object-contain" />
      </div>
      <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
        <button
          onClick={handleDownload}
          className="w-full sm:w-auto px-6 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500/50 transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          تحميل الصورة
        </button>
        <button
          onClick={onReset}
          className="w-full sm:w-auto px-6 py-3 bg-gray-600 text-white font-semibold rounded-full hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-500/50 transition-all duration-300 ease-in-out"
        >
          إنشاء عناق جديد
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;
