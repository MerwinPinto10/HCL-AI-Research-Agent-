import React from 'react';
import { ExternalLink, Clock, Globe } from 'lucide-react';
import { SearchResult } from '../types/research';

interface SearchResultsProps {
  results: SearchResult[];
}

const SearchResults: React.FC<SearchResultsProps> = ({ results }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Globe className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-slate-900">Search Results</h3>
        <span className="text-sm text-slate-500">({results.length} sources found)</span>
      </div>

      <div className="space-y-4">
        {results.map((result) => (
          <div 
            key={result.id} 
            className="border border-slate-200 rounded-lg p-5 hover:border-blue-300 hover:bg-blue-50/30 transition-all"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2">
                  {result.title}
                </h4>
                <p className="text-slate-600 mb-3 line-clamp-2">
                  {result.snippet}
                </p>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1">
                    <Globe className="w-4 h-4" />
                    <span>{result.domain}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{formatDate(result.publishDate)}</span>
                  </div>
                </div>
              </div>
              
              <a
                href={result.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                title="Open source"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-slate-50 rounded-lg">
        <p className="text-sm text-slate-600 text-center">
          Content is being extracted and analyzed from these sources...
        </p>
      </div>
    </div>
  );
};

export default SearchResults;