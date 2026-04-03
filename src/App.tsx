/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Youtube, Send, Loader2, BookOpen, HelpCircle, FileText, Sparkles, AlertCircle, Languages, Cpu } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from './lib/utils';

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export default function App() {
  const [url, setUrl] = useState('');
  const [language, setLanguage] = useState('English');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [translating, setTranslating] = useState(false);

  const handleTranslate = async () => {
    if (!result || !ai) return;
    setError(null);
    setTranslating(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Translate the following educational content into ${language}. Keep the Markdown formatting exactly as it is. 
        
        Content:
        ${result}`,
        config: {
          systemInstruction: `You are a professional translator. Translate the provided text into ${language} while preserving all Markdown formatting and headers.`
        }
      });
      if (response.text) {
        setResult(response.text);
      }
    } catch (err) {
      console.error('Translation error:', err);
      setError('Failed to translate the existing result.');
    } finally {
      setTranslating(false);
    }
  };

  const handleSummarize = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!apiKey) {
      setError('API Key Missing: Please create a .env file in the root folder and add GEMINI_API_KEY=your_key_here. Then restart the server.');
      console.error('GEMINI_API_KEY is undefined. Check your .env file and vite.config.ts.');
      return;
    }

    if (!ai) {
      setError('AI Initialization Failed: The Gemini API client could not be initialized. Check your API key format.');
      return;
    }

    if (!url.trim()) {
      setError('Please enter a valid YouTube URL');
      return;
    }

    // Basic YouTube URL validation
    const ytRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
    if (!ytRegex.test(url)) {
      setError('Please enter a valid YouTube link');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `Analyze the actual content of this YouTube video: ${url}. 
        
        CRITICAL INSTRUCTIONS:
        1. Identify the primary language of the video (e.g., Hindi, Odia, English).
        2. Your entire response MUST be in the ${language} language.
        3. Base your response ONLY on the factual content of the video. If you cannot access the video content directly, use Google Search to find the transcript or a detailed summary of this specific video.
        4. If you still cannot find the content, inform the user clearly.
        
        Please provide:
        1. A comprehensive **Summary** (in ${language}) of the video's core message.
        2. A set of detailed **Study Notes** (in ${language}) capturing the key points, specific examples, and takeaways.
        3. Three thought-provoking **Questions** (in ${language}) that test deep understanding of the material.
        
        Format the output clearly using Markdown headers for each section.`,
        config: {
          tools: [{ urlContext: {} }, { googleSearch: {} }],
          systemInstruction: `You are a highly accurate educational assistant and expert translator. 
          Your primary task is to watch/analyze YouTube videos provided via URL and create high-quality study materials. 
          You have a deep understanding of multiple languages, including Hindi and Odia.
          
          MANDATORY RULES:
          - You MUST analyze the actual video content.
          - You MUST translate all your findings into ${language}.
          - If the video is in Hindi, you must accurately capture the nuances and translate them into ${language}.
          - Accuracy is your top priority. Never guess if the content is unavailable.`
        },
      });

      if (response.text) {
        setResult(response.text);
      } else {
        throw new Error('No content generated');
      }
    } catch (err) {
      console.error('Error summarizing video:', err);
      setError('Failed to analyze the video. Please make sure the video is public and has accessible content.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      {/* Developer Attribution */}
      <div className="mb-8 text-center">
        <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">
          DEVELOPED BY <span className="text-red-600 font-black">RITE</span> STUDENT
        </p>
      </div>

      {/* Header */}
      <div className="max-w-3xl w-full text-center mb-12">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-slate-900 p-3 rounded-2xl shadow-lg shadow-slate-200">
            <Cpu className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl mb-4 capitalize">
          Smart Note Maker
        </h1>
        <p className="text-lg text-slate-600 max-w-xl mx-auto">
          Transform any YouTube video into actionable knowledge. Get summaries, notes, and questions in seconds.
        </p>
      </div>

      {/* Input Section */}
      <div className="max-w-2xl w-full mb-12 space-y-4">
        {!apiKey && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 animate-in fade-in slide-in-from-top-2">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-amber-900 mb-1">Local Setup Required</h4>
                <p className="text-xs text-amber-700 leading-relaxed">
                  To use this app locally, you must create a <code className="bg-amber-100 px-1 rounded">.env</code> file in the root folder and add your Gemini API key:
                  <br />
                  <code className="block mt-2 bg-slate-900 text-slate-100 p-2 rounded text-[10px]">GEMINI_API_KEY=your_actual_key_here</code>
                </p>
                <a 
                  href="https://aistudio.google.com/app/apikey" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-xs font-bold text-amber-900 underline hover:text-amber-800"
                >
                  Get a free API key here &rarr;
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-center gap-2">
          {['English', 'Hindi', 'Odia'].map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-all border",
                language === lang 
                  ? "bg-red-600 text-white border-red-600 shadow-sm" 
                  : "bg-white text-slate-600 border-slate-200 hover:border-red-200"
              )}
            >
              {lang}
            </button>
          ))}
        </div>

        <form onSubmit={handleSummarize} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex flex-col sm:flex-row gap-3 bg-white p-2 rounded-2xl shadow-xl border border-slate-100">
            <input
              type="text"
              placeholder="Paste YouTube link here..."
              className="flex-1 px-4 py-3 text-slate-900 bg-transparent border-none focus:ring-0 text-lg placeholder:text-slate-400"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <button
              type="submit"
              disabled={loading}
              className={cn(
                "flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold text-white transition-all",
                loading 
                  ? "bg-slate-400 cursor-not-allowed" 
                  : "bg-red-600 hover:bg-red-700 active:scale-95 shadow-lg shadow-red-200"
              )}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Summarize in {language}
                </>
              )}
            </button>
          </div>
        </form>

        <p className="text-[10px] text-slate-400 text-center px-4">
          Note: Accuracy depends on video accessibility and availability of transcripts. Some videos may be restricted.
        </p>

        {error && (
          <div className="mt-4 flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}
      </div>

      {/* Results Section */}
      {result && (
        <div className="max-w-4xl w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Summary</p>
                <p className="text-sm text-slate-900 font-medium">Concise Overview</p>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="bg-green-50 p-2 rounded-lg text-green-600">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Notes</p>
                <p className="text-sm text-slate-900 font-medium">Key Takeaways</p>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="bg-purple-50 p-2 rounded-lg text-purple-600">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Questions</p>
                <p className="text-sm text-slate-900 font-medium">Test Knowledge</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
            <div className="p-8 sm:p-12">
              <div className="markdown-body">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            </div>
            <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 flex justify-between items-center">
              <div className="flex gap-4">
                <button 
                  onClick={handleTranslate}
                  disabled={translating}
                  className="text-xs font-semibold text-red-600 hover:text-red-700 transition-colors flex items-center gap-1"
                >
                  {translating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Languages className="w-3 h-3" />}
                  Translate to {language}
                </button>
                <button 
                  onClick={() => window.print()}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Export as PDF
                </button>
              </div>
              <p className="text-xs text-slate-400 italic">Generated by Smart Note Maker AI</p>
            </div>
          </div>
        </div>
      )}

      {/* Empty State / Features */}
      {!result && !loading && (
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 opacity-60">
          <div className="text-center">
            <div className="bg-white w-12 h-12 rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-6 h-6 text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">Smart Summaries</h3>
            <p className="text-sm text-slate-500">Get the gist of long videos in a fraction of the time.</p>
          </div>
          <div className="text-center">
            <div className="bg-white w-12 h-12 rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-6 h-6 text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">Structured Notes</h3>
            <p className="text-sm text-slate-500">Organized bullet points for better retention and review.</p>
          </div>
          <div className="text-center">
            <div className="bg-white w-12 h-12 rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-6 h-6 text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">Quiz Yourself</h3>
            <p className="text-sm text-slate-500">AI-generated questions to test your understanding.</p>
          </div>
        </div>
      )}

      <footer className="mt-auto pt-12 pb-6 text-slate-400 text-sm">
        &copy; {new Date().getFullYear()} Smart Note Maker. Built with Google AI.
      </footer>
    </div>
  );
}
