import React, { useState } from 'react';
import { getInvestmentAnalysis } from '../services/geminiService';
import Card from './shared/Card';
import Button from './shared/Button';

// Simple Markdown to HTML renderer
const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  const htmlContent = content
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
    .replace(/\n/g, '<br />'); // Newlines

  return <div className="prose max-w-none text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: htmlContent }} />;
};


const ResearchTool: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async () => {
    if (!topic.trim()) {
      setError('Please enter a company name or stock ticker.');
      return;
    }
    try {
      setLoading(true);
      setError(null);
      setAnalysis('');
      const result = await getInvestmentAnalysis(topic);
      setAnalysis(result);
    } catch (err) {
      setError("An unexpected error occurred while fetching the analysis.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-dark-text mb-2">AI-Powered Investment Research</h1>
      <p className="text-gray-600 mb-6">Enter a company name or stock ticker (e.g., 'Apple' or 'AAPL') to get an in-depth analysis from Gemini.</p>
      
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Tesla"
            className="flex-grow w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent transition"
            disabled={loading}
          />
          <Button onClick={handleAnalysis} disabled={loading} className="w-full sm:w-auto">
            {loading ? 'Analyzing...' : 'Analyze'}
          </Button>
        </div>
        {error && <p className="text-primary-red mt-2">{error}</p>}
      </Card>
      
      {(loading || analysis) && (
        <Card className="mt-6">
          {loading && (
            <div className="space-y-4 animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-8 bg-gray-200 rounded w-1/4 mt-6"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            </div>
          )}
          {analysis && (
            <div>
                <h2 className="text-2xl font-bold text-secondary-blue mb-4">Analysis for {topic}</h2>
                <MarkdownRenderer content={analysis} />
            </div>
          )}
        </Card>
      )}
    </div>
  );
};

export default ResearchTool;
