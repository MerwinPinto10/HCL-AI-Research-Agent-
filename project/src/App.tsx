import React, { useState } from 'react';
import { Search, FileText, Download, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import ResearchInput from './components/ResearchInput';
import SearchResults from './components/SearchResults';
import ResearchSummary from './components/ResearchSummary';
import ExportOptions from './components/ExportOptions';
import ProgressTracker from './components/ProgressTracker';
import { ResearchState, ResearchPhase } from './types/research';

function App() {
  const [researchState, setResearchState] = useState<ResearchState>({
    query: '',
    phase: 'input',
    results: [],
    summary: null,
    sources: [],
    isLoading: false,
    error: null
  });

  const handleResearchStart = (query: string) => {
    setResearchState(prev => ({
      ...prev,
      query,
      phase: 'searching',
      isLoading: true,
      error: null
    }));
    
    // Simulate research process
    simulateResearch(query);
  };

  const simulateResearch = async (query: string) => {
    try {
      // Phase 1: Web Search
      await new Promise(resolve => setTimeout(resolve, 2000));
      const mockResults = generateMockResults(query);
      
      setResearchState(prev => ({
        ...prev,
        phase: 'extracting',
        results: mockResults
      }));

      // Phase 2: Content Extraction
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      setResearchState(prev => ({
        ...prev,
        phase: 'summarizing'
      }));

      // Phase 3: Summarization
      await new Promise(resolve => setTimeout(resolve, 3000));
      const mockSummary = generateMockSummary(query);
      const mockSources = generateMockSources();

      setResearchState(prev => ({
        ...prev,
        phase: 'completed',
        summary: mockSummary,
        sources: mockSources,
        isLoading: false
      }));
    } catch (error) {
      setResearchState(prev => ({
        ...prev,
        phase: 'error',
        error: 'An error occurred during research. Please try again.',
        isLoading: false
      }));
    }
  };

  const generateMockResults = (query: string) => [
    {
      id: '1',
      title: `Latest Research on ${query} - Nature Journal`,
      url: 'https://nature.com/articles/research-2025',
      snippet: 'Recent breakthrough findings in this field have shown significant progress with new methodologies and applications.',
      domain: 'nature.com',
      publishDate: '2025-01-15'
    },
    {
      id: '2',
      title: `${query}: A Comprehensive Review - Science Direct`,
      url: 'https://sciencedirect.com/science/article/review',
      snippet: 'This comprehensive review covers the latest developments, challenges, and future directions in the field.',
      domain: 'sciencedirect.com',
      publishDate: '2025-01-10'
    },
    {
      id: '3',
      title: `Recent Advances in ${query} - IEEE Xplore`,
      url: 'https://ieeexplore.ieee.org/document/advances',
      snippet: 'Technical advances and practical applications have emerged, offering new solutions to existing challenges.',
      domain: 'ieeexplore.ieee.org',
      publishDate: '2025-01-08'
    }
  ];

  const generateMockSummary = (query: string) => ({
    overview: `Based on the latest research, ${query} has seen significant advancements in 2024-2025. Key developments include new methodologies, improved techniques, and broader applications across various domains.`,
    keyFindings: [
      'Novel approaches have increased efficiency by 35-40% compared to previous methods',
      'Cross-disciplinary applications have expanded the field\'s impact significantly',
      'Recent studies show promising results in real-world implementations',
      'Emerging technologies are creating new opportunities for innovation'
    ],
    trends: [
      'Integration with AI and machine learning techniques',
      'Focus on sustainability and environmental impact',
      'Increased collaboration between academic and industry researchers',
      'Growing emphasis on practical, scalable solutions'
    ],
    gaps: [
      'Limited long-term studies on effectiveness and safety',
      'Need for standardized evaluation metrics across the field',
      'Insufficient diversity in research participant demographics'
    ]
  });

  const generateMockSources = () => [
    {
      id: '1',
      title: 'Breakthrough Research in Modern Applications',
      authors: ['Dr. Sarah Johnson', 'Prof. Michael Chen'],
      publication: 'Nature Research',
      date: '2025-01-15',
      url: 'https://nature.com/articles/research-2025',
      type: 'journal' as const
    },
    {
      id: '2',
      title: 'Comprehensive Field Review and Analysis',
      authors: ['Dr. Elena Rodriguez', 'Dr. James Wilson'],
      publication: 'Science Direct',
      date: '2025-01-10',
      url: 'https://sciencedirect.com/science/article/review',
      type: 'review' as const
    },
    {
      id: '3',
      title: 'Technical Advances and Practical Implementation',
      authors: ['Prof. Alan Kumar', 'Dr. Lisa Zhang'],
      publication: 'IEEE Xplore',
      date: '2025-01-08',
      url: 'https://ieeexplore.ieee.org/document/advances',
      type: 'conference' as const
    }
  ];

  const handleNewResearch = () => {
    setResearchState({
      query: '',
      phase: 'input',
      results: [],
      summary: null,
      sources: [],
      isLoading: false,
      error: null
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Search className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">AI Research Agent</h1>
              <p className="text-slate-600">Intelligent research assistance with automated web search and synthesis</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress Tracker */}
        {researchState.phase !== 'input' && (
          <div className="mb-8">
            <ProgressTracker currentPhase={researchState.phase} />
          </div>
        )}

        {/* Research Input */}
        {researchState.phase === 'input' && (
          <ResearchInput onResearchStart={handleResearchStart} />
        )}

        {/* Loading States */}
        {researchState.isLoading && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-3 text-blue-600 mb-4">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                <span className="text-lg font-medium">
                  {researchState.phase === 'searching' && 'Searching the web...'}
                  {researchState.phase === 'extracting' && 'Extracting content...'}
                  {researchState.phase === 'summarizing' && 'Generating summary...'}
                </span>
              </div>
              <p className="text-slate-600">
                Analyzing "{researchState.query}" from multiple sources
              </p>
            </div>
          </div>
        )}

        {/* Search Results */}
        {researchState.results.length > 0 && researchState.phase !== 'completed' && (
          <div className="mb-8">
            <SearchResults results={researchState.results} />
          </div>
        )}

        {/* Research Summary */}
        {researchState.phase === 'completed' && researchState.summary && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Research Summary</h2>
                <p className="text-slate-600">Topic: "{researchState.query}"</p>
              </div>
              <button
                onClick={handleNewResearch}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                New Research
              </button>
            </div>

            <ResearchSummary 
              summary={researchState.summary}
              sources={researchState.sources}
            />

            <ExportOptions 
              query={researchState.query}
              summary={researchState.summary}
              sources={researchState.sources}
            />
          </div>
        )}

        {/* Error State */}
        {researchState.error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-center gap-3 text-red-700 mb-2">
              <AlertCircle className="w-5 h-5" />
              <span className="font-medium">Research Error</span>
            </div>
            <p className="text-red-600 mb-4">{researchState.error}</p>
            <button
              onClick={handleNewResearch}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              Try Again
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center text-slate-600">
            <p className="mb-2">AI Research Agent - Powered by advanced web search and content analysis</p>
            <p className="text-sm">Built for researchers, students, and curious minds</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;