"use client";

import React, { useEffect, useState } from "react";

interface Article {
  category: string;
  title: string;
  image: string;
  author: string;
  date: string;
  excerpt: string;
}

interface NewsApiArticle {
  title: string;
  description: string;
  urlToImage: string | null;
  author: string | null;
  publishedAt: string;
}

interface NewsApiResponse {
  articles: NewsApiArticle[];
}

const fallbackImage = "/placeholder.svg";

const NewsSection: React.FC = () => {
  const [news, setNews] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const apiKey = process.env.NEXT_PUBLIC_NEWSAPI_KEY;
        const allArticles: Article[] = [];

        for (let page = 1; page <= 5; page++) {
          const res = await fetch(
            `https://newsapi.org/v2/everything?q=(BSE OR NSE)&language=en&sortBy=publishedAt&pageSize=20&page=${page}&apiKey=${apiKey}`
          );
          const data: NewsApiResponse = await res.json();

          if (data.articles) {
            const formatted: Article[] = data.articles
              .filter((a) => a.title && (a.urlToImage || fallbackImage))
              .map((article) => ({
                category: "News",
                title: article.title,
                image: article.urlToImage || fallbackImage,
                author: article.author || "Unknown",
                date: new Date(article.publishedAt).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                }),
                excerpt: article.description || "No description available.",
              }));

            allArticles.push(...formatted);
          }

          if (allArticles.length >= 50) break;
        }

        setNews(allArticles.slice(0, 50));
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const openModal = (article: Article) => {
    setSelectedArticle(article);
  };

  const closeModal = () => {
    setSelectedArticle(null);
  };

  return (
    <div className="pt-20 ">
      <div className=" #00552C w-full ">
        <h2 className="text-4xl md:text-5xl font-medium text-center bg-gradient-to-r from-[#FFE6A4] to-[#AD8211] bg-clip-text text-transparent mb-8">
          Unlisted Shares In News
        </h2>

        {loading ? (
          <p className="text-center text-lg text-gray-500 dark:text-gray-300">Loading news...</p>
        ) : news.length === 0 ? (
          <p className="text-center text-lg text-red-500">No news available.</p>
        ) : (
          <div className="relative overflow-hidden">
            <div className="flex gap-4 animate-scroll whitespace-nowrap">
              {[...news, ...news].map((item, index) => (
                <div
                  key={index}
                  onClick={() => openModal(item)}
                  className="cursor-pointer min-w-[350px] w-[300px] feature-card group bg-white dark:bg-gradient-to-r from-neutral-800 to-neutral-900 p-4 rounded-xl "
                >
                  <div className="relative h-48 mb-6 overflow-hidden rounded-lg">
                    <img
                      src={item.image || fallbackImage}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => (e.currentTarget.src = fallbackImage)}
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-gradient-to-r from-[#FFE6A4] to-[#AD8211] px-4 py-1 rounded-full text-sm font-medium text-black">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                    <span>{item.author}</span>
                    <span>•</span>
                    <span>{item.date}</span>
                  </div>
                  <p className="text-gray-500 dark:text-gray-300 line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center"
          onClick={closeModal}
        >
          <div
            className="bg-white dark:bg-zinc-900 p-6 rounded-xl max-w-xl w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-400 hover:text-red-500 text-xl"
            >
              ×
            </button>
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="w-full h-56 object-cover rounded-lg mb-4"
            />
            <h3 className="text-2xl font-bold mb-2">{selectedArticle.title}</h3>
            <div className="text-sm text-gray-500 mb-2">
              {selectedArticle.author} • {selectedArticle.date}
            </div>
            <p className="text-gray-700 dark:text-gray-300">{selectedArticle.excerpt}</p>
          </div>
        </div>
      )}

    </div>
  );
};

export default NewsSection;
