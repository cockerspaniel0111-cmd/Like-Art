
import React, { useState } from 'react';
import Header from './components/Header';
import Uploader from './components/Uploader';
import Comparison from './components/Comparison';
import { transformToLineArt } from './services/geminiService';
import { ImageState, AppStatus } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<ImageState>({
    original: null,
    result: null,
    isLoading: false,
    error: null,
  });

  const handleImageSelect = async (base64: string) => {
    setState({
      original: base64,
      result: null,
      isLoading: true,
      error: null,
    });

    try {
      const lineArt = await transformToLineArt(base64);
      setState(prev => ({
        ...prev,
        result: lineArt,
        isLoading: false,
      }));
    } catch (err: any) {
      console.error(err);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "An unexpected error occurred during processing.",
      }));
    }
  };

  const handleReset = () => {
    setState({
      original: null,
      result: null,
      isLoading: false,
      error: null,
    });
  };

  return (
    <div className="min-h-screen pb-20">
      <Header />

      <main className="max-w-6xl mx-auto px-4">
        {!state.original && !state.isLoading && (
          <div className="max-w-xl mx-auto mt-10">
            <Uploader onImageSelect={handleImageSelect} />
            
            <div className="mt-12 text-center">
              <h3 className="text-gray-400 font-medium uppercase tracking-widest text-xs mb-6">High Fidelity Examples</h3>
              <div className="flex justify-center gap-6 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                <img src="https://picsum.photos/id/237/100/100" className="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="Sample Dog" />
                <img src="https://picsum.photos/id/219/100/100" className="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="Sample Cat" />
                <img src="https://picsum.photos/id/433/100/100" className="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="Sample Landscape" />
              </div>
            </div>
          </div>
        )}

        {state.isLoading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-6">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800">Drawing Fine Details...</h2>
              <p className="text-gray-500 mt-2">Gemini is sketching your image with black ink on a white background.</p>
            </div>
          </div>
        )}

        {state.error && (
          <div className="max-w-md mx-auto mt-10 p-6 bg-red-50 rounded-3xl border border-red-100 text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-red-700 font-medium">{state.error}</p>
            <button 
              onClick={handleReset}
              className="mt-6 px-6 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-medium shadow-md shadow-red-200"
            >
              Try Again
            </button>
          </div>
        )}

        {state.original && state.result && !state.isLoading && (
          <div className="animate-in fade-in duration-700 slide-in-from-bottom-4">
            <Comparison original={state.original} result={state.result} />
            
            <div className="flex justify-center gap-4 mt-12">
              <button 
                onClick={handleReset}
                className="px-8 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Upload New
              </button>
              <a 
                href={state.result} 
                download="line-art-white-bg.png"
                className="px-8 py-3 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v1-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download PNG
              </a>
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 py-4 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 font-medium tracking-wide">
          <p>© 2024 LINEART PRO • SOLID WHITE BACKGROUND MODE • GEMINI 2.5 FLASH</p>
          <div className="flex gap-6 mt-2 sm:mt-0 uppercase">
            <a href="#" className="hover:text-indigo-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">API Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
