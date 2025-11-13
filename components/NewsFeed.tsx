import React, { useState, useEffect } from 'react';
import { getMarketNewsSummary } from '../services/geminiService';
import { type NewsArticle } from '../types';
import Card from './shared/Card';
import { NewsIcon } from './icons/Icons';

const NewsFeed: React.FC = () => {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);
        const articles = await getMarketNewsSummary();
        if(articles.length === 0){
             setError("Could not fetch news. The API might be busy. Please try again later.");
        } else {
            setNews(articles);
        }
      } catch (err) {
        setError("An unexpected error occurred. Please check the console for details.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchNews();
  }, []);

  const renderSkeleton = () => (
    <Card className="animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      <div className="h-4 bg-gray-200 rounded w-1/4 mt-4"></div>
    </Card>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-dark-text mb-6">Latest Market News</h1>
      {loading && (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, index) => renderSkeleton())}
        </div>
      )}
      {error && (
        <Card>
          <p className="text-center text-primary-red">{error}</p>
        </Card>
      )}
      {!loading && !error && (
        <div className="space-y-4">
          {news.map((article, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
              <h2 className="text-xl font-bold text-secondary-blue mb-2">{article.title}</h2>
              <p className="text-gray-600 mb-3">{article.summary}</p>
              <p className="text-sm font-medium text-accent-orange flex items-center">
                <NewsIcon className="h-4 w-4 mr-2" />
                Source: {article.source}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsFeed;
