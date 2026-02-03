
import React from 'react';

interface ComparisonProps {
  original: string;
  result: string;
}

const Comparison: React.FC<ComparisonProps> = ({ original, result }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
      <div className="flex flex-col">
        <span className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">Original Photo</span>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 overflow-hidden h-[400px] flex items-center justify-center">
          <img src={original} alt="Original" className="max-w-full max-h-full object-contain rounded-xl" />
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-semibold text-indigo-500 mb-2 uppercase tracking-wider">Line Art (White Background)</span>
        <div className="bg-white p-4 rounded-3xl shadow-lg border border-gray-100 overflow-hidden h-[400px] flex items-center justify-center relative group">
          <img src={result} alt="Line Art Result" className="max-w-full max-h-full object-contain rounded-xl" />
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <a 
              href={result} 
              download="line-art-white-bg.png" 
              className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 shadow-md transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v1-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comparison;
