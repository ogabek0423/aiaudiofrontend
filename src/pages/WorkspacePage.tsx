import React, { useState } from 'react';
import { useAudioProcessing } from '../hooks/useAudioProcessing';
import { validateAudio } from '../utils/audioValidation';
import ResultSection from '../components/workspace/ResultSection';
import { Upload, AlertCircle, Loader2, Sparkles, Volume2, MicOff } from 'lucide-react';

const WorkspacePage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [selectedMode, setSelectedMode] = useState(1);
  const { processAudio, loading, result, error: apiError } = useAudioProcessing();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validation = await validateAudio(selectedFile);
      if (!validation.isValid) {
        setValidationError(validation.error || "Faylda xatolik bor");
        setFile(null);
      } else {
        setValidationError(null);
        setFile(selectedFile);
      }
    }
  };

  const handleStartProcessing = () => {
    if (file) {
      processAudio(file, selectedMode);
    }
  };

  const modes = [
    { id: 1, name: "Noise Reduction", icon: <Volume2 />, desc: "Fon shovqinini o'chirish" },
    { id: 2, name: "Voice Extraction", icon: <MicOff />, desc: "Faqat nutqni qoldirish" },
    { id: 3, name: "Hybrid Mode", icon: <Sparkles />, desc: "Tozalash + Sukunatni qisqartirish" }
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-[#0f172a]">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">AI Audio Laboratoriyasi</h1>
          <p className="text-slate-400">Audio faylni yuklang va AI sehridan bahramand bo'ling</p>
        </header>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-6 md:p-10 shadow-2xl">
          {/* Yuklash hududi */}
          {!result && (
            <div className="space-y-8">
              <label className={`
                flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-2xl cursor-pointer transition-all
                ${file ? 'border-emerald-500 bg-emerald-500/5' : 'border-slate-600 hover:border-purple-500 bg-slate-900/50'}
              `}>
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className={`w-12 h-12 mb-4 ${file ? 'text-emerald-500' : 'text-slate-400'}`} />
                  <p className="mb-2 text-sm text-white">
                    {file ? <span className="font-semibold text-emerald-400">{file.name}</span> : "Faylni tanlang yoki shu yerga tashlang"}
                  </p>
                  <p className="text-xs text-slate-500">MP3, WAV, FLAC (Max 50MB / 20min)</p>
                </div>
                <input type="file" className="hidden" onChange={handleFileChange} accept=".mp3,.wav,.flac,.m4a" />
              </label>

              {/* Xatolik xabari */}
              {(validationError || apiError) && (
                <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400">
                  <AlertCircle size={20} />
                  <p className="text-sm">{validationError || apiError}</p>
                </div>
              )}

              {/* Rejimlar */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {modes.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMode(m.id)}
                    className={`flex flex-col items-start p-4 rounded-2xl border transition-all text-left ${
                      selectedMode === m.id 
                      ? 'border-purple-500 bg-purple-500/10 shadow-[0_0_15px_rgba(147,51,234,0.2)]' 
                      : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className={`p-2 rounded-lg mb-3 ${selectedMode === m.id ? 'bg-purple-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                      {m.icon}
                    </div>
                    <span className="font-bold text-white text-sm">{m.name}</span>
                    <span className="text-xs text-slate-500 mt-1">{m.desc}</span>
                  </button>
                ))}
              </div>

              {/* Ishlov berish tugmasi */}
              <button
                disabled={!file || loading}
                onClick={handleStartProcessing}
                className="w-full py-4 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    AI ishlamoqda...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    Audio tozalashni boshlash
                  </>
                )}
              </button>
            </div>
          )}

          {/* Natija qismi */}
          {result && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Natija tayyor!</h3>
                <button
                  onClick={() => window.location.reload()}
                  className="text-sm text-purple-400 hover:underline"
                >
                  Yangi fayl yuklash
                </button>
              </div>
              <ResultSection result={result} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkspacePage;