import React, { useState } from 'react';

export default function DiseaseLab() {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const analyzeImage = () => {
    setAnalyzing(true);
    // Mock AI Analysis Delay
    setTimeout(() => {
      setAnalyzing(false);
      setResult({
        disease: "Early Blight (Potatoes)",
        confidence: "94.2%",
        remedy: "Fungicide (Copper-based) ka upyog karein. Prabhavit patton ko turant hatayein.",
        prevention: "Fasal badal-badal kar lagayein (Crop Rotation) aur mitti mein nami maintain rakhein."
      });
    }, 3000);
  };

  return (
    <section id="ai-lab" className="max-w-4xl mx-auto p-8 bg-white dark:bg-gray-800 shadow-2xl rounded-[2.5rem] mt-10 mb-20 border border-green-50 dark:border-gray-700">
      <h2 className="text-3xl font-black text-green-800 dark:text-green-400 mb-8 text-center uppercase tracking-tight">AI Crop Diagnostic Center</h2>
      
      <div className="grid md:grid-cols-2 gap-10">
        {/* Upload & Scan Section */}
        <div className="relative border-4 border-dashed border-green-100 dark:border-gray-700 p-6 rounded-3xl bg-gray-50 dark:bg-gray-900/50 flex flex-col items-center justify-center overflow-hidden">
          {image ? (
            <div className="relative">
              <img src={image} alt="Crop" className="max-h-72 rounded-2xl shadow-lg" />
              {/* Scanning Animation Line */}
              {analyzing && (
                <div className="absolute top-0 left-0 w-full h-1 bg-green-500 shadow-[0_0_15px_rgba(34,197,94,1)] animate-scan"></div>
              )}
            </div>
          ) : (
            <div className="text-center py-10">
              <div className="text-7xl mb-4 opacity-50">📸</div>
              <p className="text-gray-500 font-medium">Upload Crop Photo for Analysis</p>
            </div>
          )}
          <input type="file" onChange={handleUpload} className="mt-6 text-sm file:mr-4 file:py-2 file:px-6 file:rounded-full file:border-0 file:bg-green-600 file:text-white file:font-bold hover:file:bg-green-700 cursor-pointer" />
        </div>

        {/* Results & Action Section */}
        <div className="flex flex-col justify-center">
          {!result ? (
            <button 
              onClick={analyzeImage}
              disabled={!image || analyzing}
              className={`w-full py-5 rounded-2xl font-black text-lg transition-all shadow-xl ${analyzing ? 'bg-gray-400 cursor-wait' : 'bg-green-600 hover:bg-green-700 text-white hover:-translate-y-1 active:scale-95'}`}
            >
              {analyzing ? "🧠 AI IS THINKING..." : "START DIAGNOSIS"}
            </button>
          ) : (
            <div className="animate-in slide-in-from-right duration-500">
              <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-2xl border-l-8 border-red-500 mb-4">
                <h3 className="text-xs font-bold text-red-500 uppercase tracking-widest mb-1">Detection Result</h3>
                <p className="text-2xl font-black text-gray-800 dark:text-white">{result.disease}</p>
                <p className="text-sm font-bold text-green-600 mt-1">Confidence: {result.confidence}</p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl">
                  <p className="text-sm font-bold text-green-800 dark:text-green-400 uppercase">Immediate Action:</p>
                  <p className="text-gray-700 dark:text-gray-300 italic">{result.remedy}</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
                  <p className="text-sm font-bold text-blue-800 dark:text-blue-400 uppercase">Prevention Tip:</p>
                  <p className="text-gray-700 dark:text-gray-300">{result.prevention}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}