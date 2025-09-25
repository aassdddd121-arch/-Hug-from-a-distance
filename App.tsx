
import React, { useState, useCallback } from 'react';
import { generateHugImage } from './services/geminiService';
import { ImageInfo } from './types';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import Loader from './components/Loader';
import ResultDisplay from './components/ResultDisplay';

const App: React.FC = () => {
  const [personOneImage, setPersonOneImage] = useState<ImageInfo | null>(null);
  const [personTwoImage, setPersonTwoImage] = useState<ImageInfo | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fileToBase64 = (file: File): Promise<{ data: string; mimeType: string }> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const mimeType = result.substring(5, result.indexOf(';'));
        const base64Data = result.split(',')[1];
        resolve({ data: base64Data, mimeType });
      };
      reader.onerror = (error) => reject(error);
    });
  };
  
  const handleImageUpload = async (file: File, setImageInfo: React.Dispatch<React.SetStateAction<ImageInfo | null>>) => {
      const previewUrl = URL.createObjectURL(file);
      setImageInfo({ file, previewUrl });
  };

  const handleGenerateClick = useCallback(async () => {
    if (!personOneImage?.file || !personTwoImage?.file) {
      setError('الرجاء رفع الصورتين للمتابعة.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const personOneData = await fileToBase64(personOneImage.file);
      const personTwoData = await fileToBase64(personTwoImage.file);
      
      const resultImage = await generateHugImage(personOneData, personTwoData);
      setGeneratedImage(`data:image/png;base64,${resultImage}`);
    } catch (err) {
      console.error(err);
      setError('حدث خطأ أثناء إنشاء الصورة. الرجاء المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  }, [personOneImage, personTwoImage]);
  
  const handleReset = () => {
    setPersonOneImage(null);
    setPersonTwoImage(null);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 selection:bg-rose-500 selection:text-white">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8 bg-gray-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-700">
          {isLoading ? (
            <Loader />
          ) : generatedImage ? (
            <ResultDisplay imageUrl={generatedImage} onReset={handleReset} />
          ) : (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ImageUploader 
                  id="person1" 
                  label="الصورة الأولى"
                  onImageUpload={(file) => handleImageUpload(file, setPersonOneImage)}
                  imagePreviewUrl={personOneImage?.previewUrl || null}
                />
                <ImageUploader 
                  id="person2" 
                  label="الصورة الثانية"
                  onImageUpload={(file) => handleImageUpload(file, setPersonTwoImage)}
                  imagePreviewUrl={personTwoImage?.previewUrl || null}
                />
              </div>
              
              {error && <p className="text-red-400 mt-6 text-center">{error}</p>}
              
              <div className="mt-8 text-center">
                <button
                  onClick={handleGenerateClick}
                  disabled={!personOneImage || !personTwoImage || isLoading}
                  className="px-8 py-4 bg-rose-600 text-white font-bold text-lg rounded-full hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-500/50 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
                >
                  {isLoading ? 'جاري الإنشاء...' : 'اصنع العناق'}
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
       <footer className="text-center mt-8 text-gray-500 text-sm">
        <p>صُنع بحب باستخدام Gemini AI</p>
      </footer>
    </div>
  );
};

export default App;
