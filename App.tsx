
import React, { useState, useEffect } from 'react';
import { Sparkles, Printer, FileText, Layout, Palette, AlertCircle, Wand2, PenLine, Eye, Type, AlertTriangle, FileInput, Pencil, Moon, Sun, Target, CheckCircle2, TrendingUp, XCircle } from 'lucide-react';
import { parseResumeText, optimizeResume, generateCoverLetter, calculateATSScore } from './services/geminiService';
import { INITIAL_RESUME_DATA, ResumeData, CoverLetterData, ThemeType, AccentColor, FontFamily, ATSAnalysis } from './types';
import { ResumePreview } from './components/ResumeTemplates';
import { CoverLetterPreview } from './components/CoverLetterTemplates';
import { ResumeForm } from './components/ResumeForm';
import { AdUnit } from './components/AdUnit';

export const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  
  // Initialize from localStorage if available, else default
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('resumeData');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Failed to parse saved resume data", e);
        }
      }
    }
    return INITIAL_RESUME_DATA;
  });

  const [coverLetterData, setCoverLetterData] = useState<CoverLetterData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTheme, setActiveTheme] = useState<ThemeType>('modern');
  const [activeAccent, setActiveAccent] = useState<AccentColor>('blue');
  const [activeFont, setActiveFont] = useState<FontFamily>('inter');
  const [error, setError] = useState<string | null>(null);
  
  // Determine if we have analyzed content based on whether the name differs from default
  const [hasAnalyzed, setHasAnalyzed] = useState(() => {
     if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('resumeData');
        return !!saved;
     }
     return false;
  });

  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');
  const [editMode, setEditMode] = useState<'raw' | 'form' | 'optimize'>(hasAnalyzed ? 'form' : 'raw');
  const [previewMode, setPreviewMode] = useState<'resume' | 'cover-letter'>('resume');
  const [jobDescription, setJobDescription] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isGeneratingCoverLetter, setIsGeneratingCoverLetter] = useState(false);
  
  const [atsAnalysis, setAtsAnalysis] = useState<ATSAnalysis | null>(null);
  const [isCalculatingATS, setIsCalculatingATS] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  // Persist Resume Data to Local Storage
  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
  }, [resumeData]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleAnalyze = async () => {
    if (!inputText.trim()) {
      setError("Please paste your resume text first.");
      return;
    }
    
    setIsAnalyzing(true);
    setError(null);
    setResumeData(prev => ({ ...prev, warnings: [] })); // Clear previous warnings
    
    try {
      const parsedData = await parseResumeText(inputText);
      
      // Preserve the profile image if one was already set
      if (resumeData.profileImage) {
        parsedData.profileImage = resumeData.profileImage;
      }

      setResumeData(parsedData);
      setHasAnalyzed(true);
      setEditMode('form');
      setMobileTab('preview');
      setPreviewMode('resume');
    } catch (err: any) {
      setError(err.message || "Failed to analyze resume. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleOptimize = async () => {
    if (!jobDescription.trim()) {
      setError("Please paste a job description.");
      return;
    }
    
    setIsOptimizing(true);
    setError(null);

    try {
      const optimizedFields = await optimizeResume(resumeData, jobDescription);
      setResumeData(prev => ({
        ...prev,
        summary: optimizedFields.summary || prev.summary,
        skills: optimizedFields.skills || prev.skills
      }));
      setEditMode('form');
      setPreviewMode('resume');
    } catch (err: any) {
      setError(err.message || "Optimization failed.");
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleCalculateATS = async () => {
    if (!jobDescription.trim()) {
      setError("Please paste a job description.");
      return;
    }

    setIsCalculatingATS(true);
    setError(null);

    try {
      const analysis = await calculateATSScore(resumeData, jobDescription);
      setAtsAnalysis(analysis);
    } catch (err: any) {
      setError(err.message || "ATS Calculation failed.");
    } finally {
      setIsCalculatingATS(false);
    }
  };

  const handleGenerateCoverLetter = async () => {
    if (!jobDescription.trim()) {
      setError("Please paste a job description.");
      return;
    }

    setIsGeneratingCoverLetter(true);
    setError(null);

    try {
      const coverLetter = await generateCoverLetter(resumeData, jobDescription);
      setCoverLetterData(coverLetter);
      setPreviewMode('cover-letter');
      setMobileTab('preview');
    } catch (err: any) {
      setError(err.message || "Failed to generate cover letter.");
    } finally {
      setIsGeneratingCoverLetter(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const loadExample = () => {
    setInputText(`John Doe\nSoftware Engineer\nSan Francisco, CA\njohn.doe@example.com\n(555) 123-4567\n\nSummary\nExperienced software engineer with a passion for building scalable web applications.\n\nExperience\nSenior Frontend Engineer at TechCorp (2020 - Present)\n- Led migration to micro-frontends.\n- Mentored juniors.\n\nEducation\nB.S. CS, University of Tech (2018)\n\nSkills\nReact, TypeScript, Node.js\n\nLanguages\nEnglish (Native)\nSpanish (Intermediate)`);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-stone-50 dark:bg-slate-900 app-container transition-colors duration-200">
      {/* Navigation */}
      <nav className="bg-[#fafaf9] dark:bg-slate-800 border-b border-stone-200 dark:border-slate-700 px-4 py-3 flex items-center justify-between shrink-0 z-20 no-print transition-colors duration-200">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <h1 className="font-bold text-xl tracking-tight text-slate-900 dark:text-white hidden sm:block">Resumify AI</h1>
          <h1 className="font-bold text-xl tracking-tight text-slate-900 dark:text-white sm:hidden">Resumify</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-slate-500 dark:text-slate-400 hover:bg-stone-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button
            onClick={handlePrint}
            disabled={!hasAnalyzed}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              hasAnalyzed
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-sm'
                : 'bg-stone-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'
            }`}
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Save as PDF</span>
            <span className="sm:hidden">Save</span>
          </button>
        </div>
      </nav>

      {/* Mobile Tab Bar */}
      <div className="sm:hidden bg-[#fafaf9] dark:bg-slate-800 border-b border-stone-200 dark:border-slate-700 flex text-sm font-medium no-print transition-colors duration-200">
        <button
          onClick={() => setMobileTab('editor')}
          className={`flex-1 py-3 flex items-center justify-center gap-2 border-b-2 transition-colors ${
            mobileTab === 'editor' ? 'border-blue-600 text-blue-600 dark:text-blue-400' : 'border-transparent text-slate-500 dark:text-slate-400'
          }`}
        >
          <PenLine className="w-4 h-4" /> Editor
        </button>
        <button
          onClick={() => setMobileTab('preview')}
          className={`flex-1 py-3 flex items-center justify-center gap-2 border-b-2 transition-colors ${
            mobileTab === 'preview' ? 'border-blue-600 text-blue-600 dark:text-blue-400' : 'border-transparent text-slate-500 dark:text-slate-400'
          }`}
        >
          <Eye className="w-4 h-4" /> Preview
        </button>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col sm:flex-row main-content-wrapper relative min-h-0">
        {/* Editor Side */}
        <div className={`w-full sm:w-[400px] lg:w-[480px] bg-[#fafaf9] dark:bg-slate-800 border-r border-stone-200 dark:border-slate-700 flex-col shrink-0 sm:flex ${
          mobileTab === 'editor' ? 'flex absolute inset-0 sm:static z-10' : 'hidden'
        } no-print overflow-y-auto transition-colors duration-200`}>
          
          <div className="p-6 space-y-6 flex-1">
            <div className="flex items-center justify-between mb-4">
               <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                 <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                 Editor
               </h2>
               
               <div className="flex bg-stone-200 dark:bg-slate-700 p-1 rounded-lg">
                  <button 
                    onClick={() => setEditMode('raw')}
                    title="Raw Text"
                    className={`p-1.5 rounded-md transition-all ${editMode === 'raw' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                  >
                    <FileInput className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setEditMode('form')}
                    title="Edit Details"
                    disabled={!hasAnalyzed}
                    className={`p-1.5 rounded-md transition-all ${editMode === 'form' ? 'bg-white dark:bg-slate-600 text-blue-700 dark:text-blue-300 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'} ${!hasAnalyzed ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setEditMode('optimize')}
                    title="Target Job"
                    disabled={!hasAnalyzed}
                    className={`p-1.5 rounded-md transition-all ${editMode === 'optimize' ? 'bg-white dark:bg-slate-600 text-emerald-600 dark:text-emerald-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'} ${!hasAnalyzed ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <Target className="w-4 h-4" />
                  </button>
               </div>
            </div>

            {/* Input Mode Switcher */}
            {editMode === 'raw' && (
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                  Paste your existing resume text or LinkedIn summary below.
                </p>
                
                <div className="relative">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Paste your resume text here..."
                    className="w-full h-64 p-4 rounded-xl border border-stone-200 dark:border-slate-600 bg-stone-100 dark:bg-slate-900 text-sm dark:text-slate-100 leading-relaxed focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none font-mono placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none"
                    spellCheck={false}
                  />
                  {!inputText && (
                    <button 
                      onClick={loadExample}
                      className="absolute top-4 right-4 text-xs bg-stone-100 dark:bg-slate-700 border border-stone-200 dark:border-slate-600 px-2 py-1 rounded hover:bg-stone-200 dark:hover:bg-slate-600 text-slate-500 dark:text-slate-300"
                    >
                      Load Example
                    </button>
                  )}
                </div>

                <div className="mt-4">
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing || !inputText.trim()}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-stone-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all shadow-sm hover:shadow flex items-center justify-center gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-5 h-5" />
                        {hasAnalyzed ? 'Re-Analyze Text' : 'Generate Resume'}
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {editMode === 'form' && (
              <ResumeForm data={resumeData} onChange={setResumeData} />
            )}

            {editMode === 'optimize' && (
               <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                 <div className="p-4 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800 rounded-xl">
                    <h3 className="font-bold text-emerald-800 dark:text-emerald-400 mb-2 flex items-center gap-2">
                       <Target className="w-4 h-4" /> AI Assistant
                    </h3>
                    <p className="text-xs text-emerald-700 dark:text-emerald-500 leading-relaxed">
                       Paste a job description below to analyze ATS compatibility, tailor your resume, or generate a cover letter.
                    </p>
                 </div>
                 
                 <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">Target Job Description</label>
                    <textarea 
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      placeholder="Paste the job posting here..."
                      className="w-full h-48 p-3 text-sm border border-stone-200 dark:border-slate-600 rounded-lg bg-stone-100 dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                 </div>

                 {atsAnalysis && (
                   <div className="bg-white dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-xl p-5 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-blue-600" />
                          ATS Score
                        </h4>
                        <div className={`text-2xl font-bold ${atsAnalysis.score >= 80 ? 'text-green-600' : atsAnalysis.score >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                          {atsAnalysis.score}%
                        </div>
                      </div>
                      
                      {/* Score Bar */}
                      <div className="w-full h-2.5 bg-stone-100 dark:bg-slate-700 rounded-full overflow-hidden mb-6">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${atsAnalysis.score >= 80 ? 'bg-green-500' : atsAnalysis.score >= 50 ? 'bg-amber-500' : 'bg-red-500'}`} 
                          style={{ width: `${atsAnalysis.score}%` }}
                        />
                      </div>

                      <div className="space-y-4">
                        {atsAnalysis.missingKeywords.length > 0 && (
                          <div>
                            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">Missing Keywords</p>
                            <div className="flex flex-wrap gap-2">
                              {atsAnalysis.missingKeywords.map((kw, i) => (
                                <span key={i} className="px-2 py-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs rounded-md border border-red-100 dark:border-red-800 flex items-center gap-1">
                                  <XCircle className="w-3 h-3" /> {kw}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        <div>
                           <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">Suggestions</p>
                           <ul className="space-y-2">
                             {atsAnalysis.suggestions.map((sug, i) => (
                               <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2">
                                 <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                 {sug}
                               </li>
                             ))}
                           </ul>
                        </div>
                      </div>
                   </div>
                 )}

                 <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={handleCalculateATS}
                      disabled={isCalculatingATS || !jobDescription.trim()}
                      className="col-span-2 py-3 px-2 bg-blue-600 hover:bg-blue-700 disabled:bg-stone-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 text-sm"
                    >
                      {isCalculatingATS ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <TrendingUp className="w-4 h-4" />
                      )}
                      Calculate Match Score
                    </button>

                   <button
                      onClick={handleOptimize}
                      disabled={isOptimizing || isGeneratingCoverLetter || !jobDescription.trim()}
                      className="py-3 px-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 text-sm"
                    >
                      {isOptimizing ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Sparkles className="w-4 h-4" />
                      )}
                      Auto-Optimize
                    </button>

                    <button
                      onClick={handleGenerateCoverLetter}
                      disabled={isOptimizing || isGeneratingCoverLetter || !jobDescription.trim()}
                      className="py-3 px-2 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 disabled:bg-stone-300 dark:disabled:bg-slate-800 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 text-sm"
                    >
                      {isGeneratingCoverLetter ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <PenLine className="w-4 h-4" />
                      )}
                      Cover Letter
                    </button>
                 </div>
               </div>
            )}

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-lg flex items-start gap-2">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            {hasAnalyzed && resumeData.warnings && resumeData.warnings.length > 0 && editMode === 'raw' && (
               <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 rounded-xl space-y-2">
                  <h3 className="text-sm font-bold text-amber-800 dark:text-amber-400 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    AI Suggestions
                  </h3>
                  <ul className="text-xs text-amber-700 dark:text-amber-300 space-y-1 list-disc list-inside">
                    {resumeData.warnings.map((warning, i) => (
                      <li key={i}>{warning}</li>
                    ))}
                  </ul>
               </div>
            )}

            {hasAnalyzed && (
              <div className="pt-6 border-t border-stone-200 dark:border-slate-700 space-y-6">
                 <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 block flex items-center gap-2">
                    <Layout className="w-4 h-4" /> Template
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'modern', name: 'Modern' }, 
                      { id: 'minimal', name: 'Minimal' },
                      { id: 'classic', name: 'Classic' },
                      { id: 'sidebar', name: 'Sidebar' },
                      { id: 'executive', name: 'Executive' },
                      { id: 'creative', name: 'Creative' },
                      { id: 'tech', name: 'Tech' },
                      { id: 'swiss', name: 'Swiss' }
                    ].map(t => (
                      <button
                        key={t.id}
                        onClick={() => setActiveTheme(t.id as ThemeType)}
                        className={`px-3 py-2 text-sm rounded-lg border text-left transition-all ${
                          activeTheme === t.id
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 ring-1 ring-blue-600'
                            : 'border-stone-200 dark:border-slate-600 hover:border-stone-300 dark:hover:border-slate-500 text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-700'
                        }`}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 block flex items-center gap-2">
                    <Type className="w-4 h-4" /> Typography
                  </label>
                  <select 
                    value={activeFont}
                    onChange={(e) => setActiveFont(e.target.value as FontFamily)}
                    className="w-full p-2 text-sm border border-stone-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="inter">Inter (Clean Sans)</option>
                    <option value="roboto">Roboto (Geometric)</option>
                    <option value="opensans">Open Sans (Friendly)</option>
                    <option value="merriweather">Merriweather (Classic Serif)</option>
                    <option value="lora">Lora (Modern Serif)</option>
                    <option value="playfair">Playfair Display (Elegant)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 block flex items-center gap-2">
                    <Palette className="w-4 h-4" /> Accent Color
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'blue', color: 'bg-blue-600' },
                      { id: 'emerald', color: 'bg-emerald-600' },
                      { id: 'rose', color: 'bg-rose-600' },
                      { id: 'indigo', color: 'bg-indigo-600' },
                      { id: 'slate', color: 'bg-slate-800' },
                    ].map(c => (
                      <button
                        key={c.id}
                        onClick={() => setActiveAccent(c.id as AccentColor)}
                        className={`w-8 h-8 rounded-full ${c.color} transition-transform hover:scale-110 flex items-center justify-center ${
                          activeAccent === c.id ? 'ring-2 ring-offset-2 ring-stone-300 dark:ring-slate-600 scale-110' : ''
                        }`}
                        aria-label={`Select ${c.id} color`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Ad Unit in Sidebar (Editor) */}
          <div className="px-6 pb-6 pt-2">
            <AdUnit 
              slotId="1234567890" // REPLACE THIS
              className="min-h-[100px] w-full bg-stone-100 dark:bg-slate-700 rounded-lg flex items-center justify-center text-xs text-slate-400"
            />
          </div>
        </div>

        {/* Preview Side */}
        <div className={`flex-1 bg-[#e7e5e4] dark:bg-slate-950 overflow-y-auto resume-scroll-wrapper relative transition-colors duration-200 ${
            mobileTab === 'preview' ? 'block' : 'hidden sm:block'
          }`}>
          
          {hasAnalyzed && coverLetterData && (
             <div className="sticky top-4 z-10 flex justify-center no-print px-4 mb-4 sm:mb-0">
               <div className="bg-white dark:bg-slate-800 p-1 rounded-lg shadow-sm border border-stone-200 dark:border-slate-700 flex gap-1">
                 <button 
                   onClick={() => setPreviewMode('resume')}
                   className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${previewMode === 'resume' ? 'bg-stone-100 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                 >
                   Resume
                 </button>
                 <button 
                   onClick={() => setPreviewMode('cover-letter')}
                   className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${previewMode === 'cover-letter' ? 'bg-stone-100 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                 >
                   Cover Letter
                 </button>
               </div>
             </div>
          )}

          <div className="min-h-full p-4 md:p-8 print:p-0 flex justify-center">
            <div 
              id="resume-preview" 
              className="w-full md:w-[210mm] bg-white shadow-2xl print:shadow-none transition-all duration-300 ease-in-out min-h-[297mm] print:min-h-0 print:w-full print:absolute print:top-0 print:left-0"
            >
              {hasAnalyzed ? (
                previewMode === 'resume' ? (
                  <ResumePreview 
                    data={resumeData} 
                    theme={activeTheme} 
                    accent={activeAccent}
                    font={activeFont} 
                  />
                ) : (
                  coverLetterData && (
                    <CoverLetterPreview
                      data={resumeData}
                      coverLetter={coverLetterData}
                      theme={activeTheme}
                      accent={activeAccent}
                      font={activeFont}
                    />
                  )
                )
              ) : (
                <div className="h-[297mm] flex flex-col items-center justify-center text-slate-400 p-8 border-2 border-dashed border-stone-300 dark:border-slate-700 rounded-xl m-8">
                  <div className="w-16 h-16 bg-stone-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                    <FileText className="w-8 h-8 text-stone-300 dark:text-slate-600" />
                  </div>
                  <p className="text-lg font-medium mb-1 dark:text-slate-400">Your Preview</p>
                  <p className="text-sm dark:text-slate-500">Content will appear here after analysis</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#fafaf9] dark:bg-slate-800 border-t border-stone-200 dark:border-slate-700 py-3 text-center shrink-0 z-20 no-print transition-colors duration-200">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
          <div className="flex items-center gap-2">
            <span>Resumify AI</span>
            <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
            <span>Professional Resume Builder</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
