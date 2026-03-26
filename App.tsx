import React, { useState } from 'react';
import { ArrowRight, Loader2, Upload, Briefcase, Bot } from 'lucide-react';
import { SAMPLE_JD } from './constants';
import { analyzeResume } from './services/aiService';
import { CandidateAnalysis, AnalysisStatus } from './types';
import FileUpload from './components/FileUpload';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [jdText, setJdText] = useState(SAMPLE_JD);
  const [pdfBase64, setPdfBase64] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<CandidateAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (base64: string, name: string) => {
    setPdfBase64(base64);
    setFileName(name);
  };

  const handleClearFile = () => {
    setPdfBase64(null);
    setFileName(null);
  };

  const handleAnalyze = async () => {
    if (!jdText || !pdfBase64) return;

    setStatus(AnalysisStatus.ANALYZING);
    setError(null);

    try {
      const data = await analyzeResume(jdText, pdfBase64);
      setResult(data);
      setStatus(AnalysisStatus.COMPLETE);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during analysis. Please check your API key and try again.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleReset = () => {
    setResult(null);
    setStatus(AnalysisStatus.IDLE);
  };

  if (status === AnalysisStatus.COMPLETE && result) {
    return <Dashboard data={result} onBack={handleReset} />;
  }

  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col font-sans selection:bg-emerald-900 selection:text-emerald-100">
      
      {/* Header */}
      <header className="w-full px-8 py-8 flex items-center gap-4">
        <div className="bg-zinc-900 p-3 rounded-2xl border border-zinc-800 shadow-lg">
          <Bot className="w-8 h-8 text-emerald-400" />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-2xl font-bold text-white tracking-tight leading-none">
            SignalHire <span className="text-emerald-500">AI</span>
          </h1>
          <p className="text-[10px] font-bold text-zinc-600 tracking-[0.25em] uppercase mt-1.5">
            Recruiter Intelligence System
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center p-4 z-10 w-full max-w-6xl mx-auto">
        <div className="w-full space-y-12">
          
          {/* Hero Section */}
          <div className="text-center space-y-4 pt-4">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white">
              Identify Top Talent, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">
                Without the Noise.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light">
              Upload a resume and job description. Our AI thinks like a lead engineer to find true signal amidst the buzzwords.
            </p>
          </div>

          {/* Main Input Card */}
          <div className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-2xl shadow-zinc-950/50 relative overflow-hidden">
             
             {/* Grid Layout */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                
                {/* Left: Resume */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold tracking-widest uppercase">
                    <Upload className="w-4 h-4" /> RESUME (PDF)
                  </div>
                  <FileUpload 
                    onFileSelect={handleFileSelect}
                    selectedFileName={fileName}
                    onClear={handleClearFile}
                  />
                </div>

                {/* Right: JD */}
                <div className="space-y-4">
                   <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold tracking-widest uppercase">
                    <Briefcase className="w-4 h-4" /> JOB DESCRIPTION
                  </div>
                  <div className="h-64 rounded-xl border border-zinc-700 bg-zinc-900/30 p-1 focus-within:border-emerald-500/30 focus-within:ring-1 focus-within:ring-emerald-900/50 transition-all">
                    <textarea
                      value={jdText}
                      onChange={(e) => setJdText(e.target.value)}
                      className="w-full h-full bg-transparent p-4 text-zinc-300 placeholder-zinc-600 resize-none focus:outline-none text-sm leading-relaxed scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent font-mono"
                      placeholder="Paste the full job description here. The more detailed, the better the signal analysis..."
                    />
                  </div>
                </div>

             </div>

             {/* Footer / Actions */}
             <div className="flex flex-col md:flex-row justify-end items-center pt-6 border-t border-zinc-900/50">
               <div className="w-full md:w-auto">
                 <button
                    onClick={handleAnalyze}
                    disabled={!jdText || !pdfBase64 || status === AnalysisStatus.ANALYZING}
                    className={`w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-medium transition-all duration-200 border
                      ${(!jdText || !pdfBase64)
                        ? 'bg-zinc-900 text-zinc-600 border-zinc-800 cursor-not-allowed'
                        : 'bg-emerald-900/30 text-emerald-100 border-emerald-800 hover:bg-emerald-900/50 hover:text-white shadow-lg shadow-emerald-900/20'
                      }`}
                 >
                   {status === AnalysisStatus.ANALYZING ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Analyze Signals <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                 </button>
               </div>
             </div>

             {status === AnalysisStatus.ERROR && (
               <div className="mt-4 p-4 bg-red-950/20 border border-red-900/50 rounded-lg text-red-400 text-sm text-center">
                 {error}
               </div>
             )}

          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-8 py-6 flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm font-medium">
         <div className="mb-2 md:mb-0">© 2026 SignalHire AI.</div>
         <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-zinc-400 tracking-wide">Built by BALAJI</span>
         </div>
      </footer>

    </div>
  );
};

export default App;