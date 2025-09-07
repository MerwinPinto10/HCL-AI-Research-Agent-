import React from 'react';
import { FileText, TrendingUp, AlertCircle, CheckCircle, ExternalLink, Calendar, User } from 'lucide-react';
import { ResearchSummary as ResearchSummaryType, Source } from '../types/research';

interface ResearchSummaryProps {
  summary: ResearchSummaryType;
  sources: Source[];
}

const ResearchSummary: React.FC<ResearchSummaryProps> = ({ summary, sources }) => {
  const getSourceIcon = (type: Source['type']) => {
    switch (type) {
      case 'journal': return '📄';
      case 'review': return '📋';
      case 'conference': return '🎯';
      case 'news': return '📰';
      case 'blog': return '✍️';
      default: return '📄';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="space-y-8">
      {/* Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900">Research Overview</h3>
        </div>
        <p className="text-slate-700 leading-relaxed text-lg">
          {summary.overview}
        </p>
      </div>

      {/* Key Findings */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <h3 className="text-lg font-semibold text-slate-900">Key Findings</h3>
        </div>
        <div className="space-y-3">
          {summary.keyFindings.map((finding, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-medium text-green-700">
                {index + 1}
              </div>
              <p className="text-slate-700 font-medium">{finding}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Trends */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900">Current Trends</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {summary.trends.map((trend, index) => (
            <div key={index} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-slate-700 font-medium">{trend}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Research Gaps */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-5 h-5 text-amber-600" />
          <h3 className="text-lg font-semibold text-slate-900">Research Gaps & Limitations</h3>
        </div>
        <div className="space-y-3">
          {summary.gaps.map((gap, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-slate-700">{gap}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sources & Citations */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <FileText className="w-5 h-5 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-900">Sources & Citations</h3>
          <span className="text-sm text-slate-500">({sources.length} sources)</span>
        </div>
        
        <div className="space-y-4">
          {sources.map((source, index) => (
            <div key={source.id} className="border border-slate-200 rounded-lg p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{getSourceIcon(source.type)}</span>
                    <h4 className="font-semibold text-slate-900">{source.title}</h4>
                  </div>
                  
                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{source.authors.join(', ')}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(source.date)}</span>
                      </div>
                    </div>
                    <p className="font-medium text-slate-700">{source.publication}</p>
                  </div>
                </div>
                
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                  title="Open source"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
              
              {/* APA Citation */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-xs text-slate-500 mb-1">APA Citation:</p>
                <p className="text-sm text-slate-700 font-mono">
                  {source.authors[0].split(' ')[1]}, {source.authors[0].split(' ')[0].charAt(0)}. 
                  {source.authors.length > 1 && `, ${source.authors[1].split(' ')[1]}, ${source.authors[1].split(' ')[0].charAt(0)}.`}
                  {' '}({new Date(source.date).getFullYear()}). <em>{source.title}</em>. <em>{source.publication}</em>. {source.url}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResearchSummary;