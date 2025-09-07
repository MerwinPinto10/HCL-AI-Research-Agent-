import React from 'react';
import { Download, FileText, File } from 'lucide-react';
import { ResearchSummary, Source } from '../types/research';

interface ExportOptionsProps {
  query: string;
  summary: ResearchSummary;
  sources: Source[];
}

const ExportOptions: React.FC<ExportOptionsProps> = ({ query, summary, sources }) => {
  const generateMarkdown = () => {
    let markdown = `# Research Summary: ${query}\n\n`;
    markdown += `Generated on: ${new Date().toLocaleDateString()}\n\n`;
    
    markdown += `## Overview\n\n${summary.overview}\n\n`;
    
    markdown += `## Key Findings\n\n`;
    summary.keyFindings.forEach((finding, index) => {
      markdown += `${index + 1}. ${finding}\n`;
    });
    markdown += '\n';
    
    markdown += `## Current Trends\n\n`;
    summary.trends.forEach(trend => {
      markdown += `- ${trend}\n`;
    });
    markdown += '\n';
    
    markdown += `## Research Gaps & Limitations\n\n`;
    summary.gaps.forEach(gap => {
      markdown += `- ${gap}\n`;
    });
    markdown += '\n';
    
    markdown += `## Sources\n\n`;
    sources.forEach((source, index) => {
      markdown += `${index + 1}. ${source.authors.join(', ')} (${new Date(source.date).getFullYear()}). *${source.title}*. ${source.publication}. [Link](${source.url})\n\n`;
    });
    
    return markdown;
  };

  const generatePlainText = () => {
    let text = `RESEARCH SUMMARY: ${query.toUpperCase()}\n`;
    text += `Generated on: ${new Date().toLocaleDateString()}\n`;
    text += '='.repeat(60) + '\n\n';
    
    text += `OVERVIEW\n${'-'.repeat(20)}\n${summary.overview}\n\n`;
    
    text += `KEY FINDINGS\n${'-'.repeat(20)}\n`;
    summary.keyFindings.forEach((finding, index) => {
      text += `${index + 1}. ${finding}\n`;
    });
    text += '\n';
    
    text += `CURRENT TRENDS\n${'-'.repeat(20)}\n`;
    summary.trends.forEach(trend => {
      text += `• ${trend}\n`;
    });
    text += '\n';
    
    text += `RESEARCH GAPS & LIMITATIONS\n${'-'.repeat(30)}\n`;
    summary.gaps.forEach(gap => {
      text += `• ${gap}\n`;
    });
    text += '\n';
    
    text += `SOURCES\n${'-'.repeat(20)}\n`;
    sources.forEach((source, index) => {
      text += `${index + 1}. ${source.authors.join(', ')} (${new Date(source.date).getFullYear()})\n`;
      text += `   ${source.title}\n`;
      text += `   ${source.publication}\n`;
      text += `   ${source.url}\n\n`;
    });
    
    return text;
  };

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleMarkdownExport = () => {
    const markdown = generateMarkdown();
    const filename = `research-${query.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}.md`;
    downloadFile(markdown, filename, 'text/markdown');
  };

  const handleTextExport = () => {
    const text = generatePlainText();
    const filename = `research-${query.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}.txt`;
    downloadFile(text, filename, 'text/plain');
  };

  const handleCopyToClipboard = async () => {
    const markdown = generateMarkdown();
    try {
      await navigator.clipboard.writeText(markdown);
      // You could add a toast notification here
      alert('Research summary copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
      alert('Failed to copy to clipboard');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Download className="w-5 h-5 text-slate-600" />
        <h3 className="text-lg font-semibold text-slate-900">Export Research</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Markdown Export */}
        <button
          onClick={handleMarkdownExport}
          className="flex flex-col items-center p-4 border-2 border-slate-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all group"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-200 transition-colors">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="font-semibold text-slate-900 mb-1">Markdown</h4>
          <p className="text-sm text-slate-600 text-center">
            Download as .md file for documentation
          </p>
        </button>

        {/* Plain Text Export */}
        <button
          onClick={handleTextExport}
          className="flex flex-col items-center p-4 border-2 border-slate-200 rounded-lg hover:border-green-400 hover:bg-green-50 transition-all group"
        >
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-green-200 transition-colors">
            <File className="w-6 h-6 text-green-600" />
          </div>
          <h4 className="font-semibold text-slate-900 mb-1">Plain Text</h4>
          <p className="text-sm text-slate-600 text-center">
            Download as .txt file for simple viewing
          </p>
        </button>

        {/* Copy to Clipboard */}
        <button
          onClick={handleCopyToClipboard}
          className="flex flex-col items-center p-4 border-2 border-slate-200 rounded-lg hover:border-purple-400 hover:bg-purple-50 transition-all group"
        >
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-purple-200 transition-colors">
            <FileText className="w-6 h-6 text-purple-600" />
          </div>
          <h4 className="font-semibold text-slate-900 mb-1">Copy</h4>
          <p className="text-sm text-slate-600 text-center">
            Copy markdown to clipboard
          </p>
        </button>

        {/* PDF Export (Future Feature) */}
        <div className="flex flex-col items-center p-4 border-2 border-slate-200 rounded-lg opacity-50 cursor-not-allowed">
          <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-3">
            <File className="w-6 h-6 text-slate-400" />
          </div>
          <h4 className="font-semibold text-slate-900 mb-1">PDF</h4>
          <p className="text-sm text-slate-600 text-center">
            Coming soon
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-slate-50 rounded-lg">
        <p className="text-sm text-slate-600">
          <strong>Note:</strong> Exported files include all research findings, citations, and source links. 
          Perfect for academic papers, reports, or personal research collections.
        </p>
      </div>
    </div>
  );
};

export default ExportOptions;