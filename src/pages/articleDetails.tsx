import { useParams, Link } from "react-router-dom";
import { Moon, Sun, ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { articles } from "../data/articles";
import { useDarkMode } from "../components/DarkModeContext";

const ArticleDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = articles.find((art) => art.id === Number(id));
  const { darkMode, toggleDarkMode } = useDarkMode();

  if (!article) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4 transition-colors duration-300"
        style={{
          backgroundColor: darkMode ? "#111827" : "#f9fafb",
          color: darkMode ? "#f3f4f6" : "#1f2937",
        }}
      >
        <button
          onClick={toggleDarkMode}
          className="fixed top-4 right-4 z-50 p-3 rounded-full shadow-lg transition-all duration-300"
          style={{
            backgroundColor: darkMode ? "#374151" : "#e5e7eb",
          }}
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-yellow-400" />
          ) : (
            <Moon className="w-5 h-5 text-gray-700" />
          )}
        </button>

        <div
          className="text-center p-12 rounded-3xl shadow-xl max-w-md transition-colors duration-300"
          style={{
            backgroundColor: darkMode ? "#1f2937" : "#ffffff",
          }}
        >
          <div className="text-6xl mb-6">📄</div>
          <h2 className="text-3xl font-bold mb-4">Artikel Tidak Ditemukan</h2>
          <p className="mb-6 opacity-80">
            Artikel yang Anda cari tidak ada atau telah dihapus.
          </p>
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200 shadow-lg hover:scale-105"
            style={{
              backgroundColor: "#2563eb",
              color: "#fff",
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Artikel
          </Link>
        </div>
      </div>
    );
  }

  // --- PROSES HAPUS COLOR INLINE DI KONTEN ---
  const cleanContent = article.content.replace(/color:\s*#[0-9a-fA-F]{6};?/g, "");

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: darkMode ? "#111827" : "#f9fafb",
        color: darkMode ? "#e5e7eb" : "#1f2937",
      }}
    >
      {/* Tombol dark mode */}
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 p-3 rounded-full shadow-lg transition-all duration-300"
        style={{
          backgroundColor: darkMode ? "#374151" : "#e5e7eb",
        }}
      >
        {darkMode ? (
          <Sun className="w-5 h-5 text-yellow-400" />
        ) : (
          <Moon className="w-5 h-5 text-gray-700" />
        )}
      </button>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full font-medium transition-all duration-200 hover:scale-105"
            style={{
              backgroundColor: darkMode ? "#1e3a8a" : "#e0f2fe",
              color: darkMode ? "#93c5fd" : "#1d4ed8",
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Link>

          <div
            className="rounded-3xl p-8 md:p-12 shadow-2xl transition-all duration-300"
            style={{
              background: darkMode
                ? "linear-gradient(to bottom right, #1f2937, #111827)"
                : "linear-gradient(to bottom right, #ffffff, #f9fafb)",
            }}
          >
            {/* Category - tetap ditampilkan terpisah, bukan dari content */}
            <div className="mb-6">
              <span
                className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold"
                style={{
                  backgroundColor: "#2563eb",
                  color: "#fff",
                }}
              >
                {article.category || "Teknologi"}
              </span>
            </div>

            {/* Title */}
            <h1
              className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
              style={{
                color: darkMode ? "#f3f4f6" : "#1f2937",
              }}
            >
              {article.title}
            </h1>

            {/* Meta info */}
            <div className="flex flex-wrap gap-6 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>5 min read</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8 px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <article
            className="rounded-3xl p-8 md:p-12 shadow-xl transition-colors duration-300"
            style={{
              backgroundColor: darkMode ? "#1f2937" : "#ffffff",
              color: darkMode ? "#e5e7eb" : "#1f2937",
            }}
          >
            <div
              style={{
                color: darkMode ? "#e5e7eb" : "#1f2937",
                lineHeight: "1.8",
              }}
              className="article-content"
              dangerouslySetInnerHTML={{ __html: cleanContent }}
            />

            <div
              className="mt-12 pt-8 border-t flex flex-wrap gap-4"
              style={{
                borderColor: darkMode ? "#374151" : "#e5e7eb",
              }}
            >
              <Link
                to="/articles"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200 shadow-lg hover:scale-105"
                style={{
                  backgroundColor: "#2563eb",
                  color: "#fff",
                }}
              >
                <ArrowLeft className="w-4 h-4" />
                Lihat Artikel Lainnya
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default ArticleDetails;