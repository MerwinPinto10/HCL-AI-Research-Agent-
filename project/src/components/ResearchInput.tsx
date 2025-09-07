import React, { useState } from 'react';
import { Search, Lightbulb, TrendingUp, BookOpen, Brain } from 'lucide-react';

interface ResearchInputProps {
  onResearchStart: (query: string) => void;
}

const ResearchInput: React.FC<ResearchInputProps> = ({ onResearchStart }) => {
  const [query, setQuery] = useState('');
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null);

  const suggestions = [
    'Recent advancements in quantum computing',
    'Benefits and risks of intermittent fasting',
    'How transformer models work in AI',
    'Climate change adaptation strategies',
    'Latest breakthroughs in cancer research',
    'Impact of social media on mental health'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onResearchStart(query.trim());
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setSelectedSuggestion(suggestion);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Brain className="w-4 h-4" />
          AI-Powered Research Assistant
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Research Any Topic in Minutes
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Enter your research question and let our AI agent search, analyze, and synthesize 
          information from multiple credible sources with proper citations.
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-2">
          <div className="flex items-center gap-4 p-4">
            <Search className="w-6 h-6 text-slate-400 flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedSuggestion(null);
              }}
              placeholder="Enter your research topic or question..."
              className="flex-1 text-lg placeholder-slate-400 border-none outline-none bg-transparent"
              required
            />
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              Research
            </button>
          </div>
        </div>
      </form>

      {/* Research Suggestions */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-semibold text-slate-900">Popular Research Topics</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`text-left p-4 rounded-lg border transition-all hover:border-blue-300 hover:bg-blue-50 ${
                selectedSuggestion === suggestion
                  ? 'border-blue-400 bg-blue-50'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="p-1 bg-slate-100 rounded">
                  {index < 2 && <TrendingUp className="w-4 h-4 text-slate-600" />}
                  {index >= 2 && index < 4 && <BookOpen className="w-4 h-4 text-slate-600" />}
                  {index >= 4 && <Brain className="w-4 h-4 text-slate-600" />}
                </div>
                <span className="text-slate-700 font-medium">{suggestion}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="text-center p-6">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Search className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Smart Web Search</h3>
          <p className="text-slate-600">
            Automatically searches multiple credible sources and extracts relevant information
          </p>
        </div>
        <div className="text-center p-6">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Brain className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">AI Synthesis</h3>
          <p className="text-slate-600">
            Uses advanced AI to summarize findings, identify trends, and highlight key insights
          </p>
        </div>
        <div className="text-center p-6">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Proper Citations</h3>
          <p className="text-slate-600">
            Includes proper citations and source links for academic and professional use
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResearchInput;