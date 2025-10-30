import React from "react";
import HeroSection from "../components/heroSection";
import ArticleCard from "../components/articlesCard";
import { articles } from "../data/articles";
import { Moon, Sun } from "lucide-react";
import { useDarkMode } from "../components/DarkModeContext";

const Home: React.FC = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <div 
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: darkMode ? '#111827' : '#ffffff' }}
    >
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 p-3 rounded-full transition-all duration-300 shadow-lg"
        style={{ 
          backgroundColor: darkMode ? '#374151' : '#e5e7eb',
        }}
        aria-label="Toggle dark mode"
      >
        {darkMode ? (
          <Sun className="w-5 h-5 text-yellow-400" />
        ) : (
          <Moon className="w-5 h-5 text-gray-700" />
        )}
      </button>

      <HeroSection />
      <section 
        className="py-16 px-4 transition-colors duration-300"
        style={{ 
          backgroundColor: darkMode ? '#111827' : '#ffffff',
          boxShadow: darkMode 
            ? '0 -2px 8px rgba(17,24,39,0.5)' 
            : '0 -2px 8px rgba(243,244,246,1)'
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 
            className="text-4xl font-bold mb-8 text-center transition-colors duration-300"
            style={{ color: darkMode ? '#f3f4f6' : '#1f2937' }}
          >
            Artikel Terbaru
          </h1>
          <div className="grid md:grid-cols-2 gap-8">
            {articles.slice(0, 4).map((article) => (
              <ArticleCard 
                key={article.id} 
                article={article} 
                darkMode={darkMode}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;