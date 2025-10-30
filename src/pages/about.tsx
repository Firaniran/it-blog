import React from "react";
import { useDarkMode } from "../components/DarkModeContext";

const About: React.FC = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <div 
      className="min-h-screen transition-colors duration-300"
      style={{ 
        backgroundColor: darkMode ? '#111827' : '#ffffff',
        color: darkMode ? '#f3f4f6' : '#1f2937'
      }}
    >
      {/* Dark Mode Toggle Button */}
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 p-3 rounded-full transition-all duration-300 shadow-lg"
        style={{ 
          backgroundColor: darkMode ? '#374151' : '#e5e7eb',
        }}
        aria-label="Toggle dark mode"
      >
        {darkMode ? (
          <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        ) : (
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        )}
      </button>

      {/* Hero Section */}
      <section 
        className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900 py-24 mt-20 transition-colors duration-300"
        style={{ 
          backgroundColor: darkMode ? '#1f2937' : '#f8fafc',
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <header className="text-center mb-8">
            <div 
              className="inline-block mb-4 px-4 py-2 rounded-full transition-colors duration-300"
              style={{ 
                backgroundColor: darkMode ? '#1e40af' : '#dbeafe',
              }}
            >
              <span 
                className="font-medium text-sm transition-colors duration-300"
                style={{ 
                  color: darkMode ? '#93c5fd' : '#1d4ed8',
                }}
              >
                Tentang Kami
              </span>
            </div>
            <h1 
              className="text-4xl md:text-6xl font-bold text-center mb-6 tracking-tight transition-colors duration-300"
              style={{ 
                color: darkMode ? '#f3f4f6' : '#f1f3f5ff',
              }}
            >
              Jelajahi{" "}
              <span 
                className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400"
              >
                Peluang Karier IT
              </span>
            </h1>
            <p 
              className="text-xl max-w-3xl mx-auto leading-relaxed transition-colors duration-300"
              style={{ 
                color: darkMode ? '#d1d5db' : '#fbfcfcff',
              }}
            >
              Sumber terpercaya untuk menemukan dan memahami berbagai peluang kerja 
              di bidang teknologi informasi yang terus berkembang.
            </p>
          </header>
        </div>
      </section>

      {/* Content Section */}
      <section 
        className="py-16 px-4 transition-colors duration-300"
        style={{ 
          backgroundColor: darkMode ? '#111827' : '#ffffff',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div 
            className="rounded-2xl shadow-lg p-8 md:p-12 border transition-colors duration-300"
            style={{ 
              backgroundColor: darkMode ? '#1f2937' : '#ffffff',
              borderColor: darkMode ? '#374151' : '#f3f4f6',
            }}
          >
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <h2 
                  className="text-2xl md:text-3xl font-bold mb-6 transition-colors duration-300"
                  style={{ 
                    color: darkMode ? '#f3f4f6' : '#1f2937',
                  }}
                >
                  Mengapa Dunia IT Menarik?
                </h2>
                <p 
                  className="leading-relaxed mb-6 transition-colors duration-300"
                  style={{ 
                    color: darkMode ? '#d1d5db' : '#4b5563',
                  }}
                >
                  Dunia teknologi terus berkembang pesat, dan bersama dengan itu,
                  muncul pula berbagai peluang karier baru untuk para lulusan IT. 
                  Blog ini hadir untuk membantu kamu memahami arah dunia kerja digital.
                </p>
                
                <div className="space-y-4">
                  {[
                    "Web Developer & Network Engineer",
                    "Data Analyst & Cybersecurity",
                    "AI Engineer & Cloud Specialist",
                    "Mobile Developer & DevOps"
                  ].map((role, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div 
                        className="w-2 h-2 rounded-full transition-colors duration-300"
                        style={{ 
                          backgroundColor: darkMode ? '#3b82f6' : '#1d4ed8',
                        }}
                      ></div>
                      <span 
                        className="font-medium transition-colors duration-300"
                        style={{ 
                          color: darkMode ? '#e5e7eb' : '#374151',
                        }}
                      >
                        {role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div 
                className="rounded-xl p-6 border transition-colors duration-300"
                style={{ 
                  backgroundColor: darkMode ? '#1e40af20' : '#eff6ff',
                  borderColor: darkMode ? '#1e40af' : '#dbeafe',
                }}
              >
                <h3 
                  className="text-xl font-bold mb-4 transition-colors duration-300"
                  style={{ 
                    color: darkMode ? '#f3f4f6' : '#1f2937',
                  }}
                >
                  Tren Terkini
                </h3>
                <p 
                  className="mb-4 transition-colors duration-300"
                  style={{ 
                    color: darkMode ? '#d1d5db' : '#4b5563',
                  }}
                >
                  Dari peran tradisional hingga bidang yang sedang naik daun, 
                  kami membahas semua yang perlu kamu ketahui.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Cloud Computing", "AI/ML", "Cybersecurity", "Data Science", "IoT"].map((tech, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 text-sm rounded-full font-medium transition-colors duration-300"
                      style={{ 
                        backgroundColor: darkMode ? '#3b82f6' : '#1d4ed8',
                        color: '#ffffff',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Grid */}
      <section 
        className="py-16 px-4 transition-colors duration-300"
        style={{ 
          backgroundColor: darkMode ? '#1f2937' : '#f9fafb',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Tujuan Blog */}
            <div 
              className="group rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border"
              style={{ 
                backgroundColor: darkMode ? '#111827' : '#ffffff',
                borderColor: darkMode ? '#374151' : '#f3f4f6',
              }}
            >
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                style={{ 
                  backgroundColor: darkMode ? '#3b82f6' : '#1d4ed8',
                }}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 
                className="text-2xl md:text-3xl font-bold mb-4 transition-colors duration-300"
                style={{ 
                  color: darkMode ? '#f3f4f6' : '#1f2937',
                }}
              >
                Tujuan Blog Ini
              </h2>
              <div className="space-y-4">
                {[
                  "Membantu lulusan IT memahami berbagai jalur karier yang tersedia",
                  "Menyajikan artikel informatif tentang tren industri dan skill yang dibutuhkan",
                  "Memberikan inspirasi untuk terus belajar dan mengasah kemampuan digital",
                  "Menjadi referensi bagi mahasiswa dan profesional muda"
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div 
                      className="w-2 h-2 rounded-full mt-2 flex-shrink-0 transition-colors duration-300"
                      style={{ 
                        backgroundColor: darkMode ? '#10b981' : '#059669',
                      }}
                    ></div>
                    <p 
                      className="leading-relaxed transition-colors duration-300"
                      style={{ 
                        color: darkMode ? '#d1d5db' : '#4b5563',
                      }}
                    >
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Kenapa Dibuat */}
            <div 
              className="group rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-white"
              style={{ 
                background: darkMode 
                  ? 'linear-gradient(135deg, #1e40af 0%, #3730a3 100%)' 
                  : 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
              }}
            >
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Kenapa Blog Ini Dibuat?
              </h2>
              <p 
                className="leading-relaxed mb-6 transition-colors duration-300"
                style={{ 
                  color: '#bfdbfe',
                }}
              >
                Banyak lulusan IT yang memiliki kemampuan teknis, tapi belum tahu 
                harus mulai dari mana dalam meniti karier. Melalui blog ini, kami 
                ingin memberikan arah dan motivasi.
              </p>
              <div 
                className="rounded-lg p-4 transition-colors duration-300"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                }}
              >
                <p 
                  className="italic transition-colors duration-300"
                  style={{ 
                    color: '#bfdbfe',
                  }}
                >
                  "Karier di IT bukan hanya tentang kode — tapi tentang bagaimana 
                  kamu bisa menciptakan solusi yang bermanfaat bagi banyak orang."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section 
        className="py-16 px-4 transition-colors duration-300"
        style={{ 
          backgroundColor: darkMode ? '#111827' : '#ffffff',
        }}
      >
      </section>
    </div>
  );
};

export default About;