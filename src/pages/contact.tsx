import React from "react";
import { Link } from "react-router-dom";
import Image from "../components/image";
import { Mail, MapPin, Moon, Send, Sun } from "lucide-react";
import { useDarkMode } from "../components/DarkModeContext";

const Contact: React.FC = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: darkMode ? "#111827" : "#f9fafb",
      }}
    >
      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 p-3 rounded-full transition-all duration-300 shadow-lg hover:scale-110"
        style={{
          backgroundColor: darkMode ? "#374151" : "#e5e7eb",
        }}
        aria-label="Toggle dark mode"
      >
        {darkMode ? (
          <Sun className="w-5 h-5 text-yellow-400" />
        ) : (
          <Moon className="w-5 h-5 text-gray-700" />
        )}
      </button>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 transition-colors duration-300"
            style={{
              backgroundColor: darkMode ? "#1e3a8a" : "#dbeafe",
              color: darkMode ? "#93c5fd" : "#1d4ed8",
            }}
          >
            📬 Hubungi Kami
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold mb-6 transition-colors duration-300"
            style={{
              color: darkMode ? "#f3f4f6" : "#1f2937",
            }}
          >
            Mari{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              Terhubung
            </span>
          </h1>
          <p
            className="text-xl max-w-2xl mx-auto leading-relaxed transition-colors duration-300"
            style={{
              color: darkMode ? "#d1d5db" : "#4b5563",
            }}
          >
            Kami senang menerima pertanyaan, masukan, atau kerja sama terkait
            pengembangan karier di dunia IT.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {/* Address Card */}
            <div
              className="rounded-2xl p-6 shadow-lg border transition-all duration-300 hover:shadow-xl"
              style={{
                backgroundColor: darkMode ? "#1f2937" : "#ffffff",
                borderColor: darkMode ? "#374151" : "#e5e7eb",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                  style={{
                    backgroundColor: darkMode ? "#3b82f6" : "#2563eb",
                  }}
                >
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2
                    className="text-xl font-bold mb-2 transition-colors duration-300"
                    style={{
                      color: darkMode ? "#f3f4f6" : "#1f2937",
                    }}
                  >
                    Alamat Kami
                  </h2>
                  <p
                    className="leading-relaxed transition-colors duration-300"
                    style={{
                      color: darkMode ? "#d1d5db" : "#4b5563",
                    }}
                  >
                    Jl. Raya Barat Dukuhwaru, Jatibarang-Slawi Km. 7, Kab.
                    Tegal, Jawa Tengah 52451
                  </p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div
              className="rounded-2xl p-6 shadow-lg border transition-all duration-300 hover:shadow-xl"
              style={{
                backgroundColor: darkMode ? "#1f2937" : "#ffffff",
                borderColor: darkMode ? "#374151" : "#e5e7eb",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                  style={{
                    backgroundColor: darkMode ? "#3b82f6" : "#2563eb",
                  }}
                >
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2
                    className="text-xl font-bold mb-2 transition-colors duration-300"
                    style={{
                      color: darkMode ? "#f3f4f6" : "#1f2937",
                    }}
                  >
                    Email
                  </h2>
                  <Link
                    to="mailto:info@pbjt.ac.id"
                    className="text-blue-600 hover:text-blue-700 transition-colors font-medium"
                  >
                    info@pbjt.ac.id
                  </Link>
                </div>
              </div>
            </div>

            {/* Social Media Card */}
            <div
              className="rounded-2xl p-6 shadow-lg border transition-all duration-300 hover:shadow-xl"
              style={{
                backgroundColor: darkMode ? "#1f2937" : "#ffffff",
                borderColor: darkMode ? "#374151" : "#e5e7eb",
              }}
            >
              <h2
                className="text-xl font-bold mb-4 transition-colors duration-300"
                style={{
                  color: darkMode ? "#f3f4f6" : "#1f2937",
                }}
              >
                Media Sosial
              </h2>

              {/* Icons */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors flex items-center justify-center cursor-pointer">
                  <Image
                    name="linkedin"
                    className="w-5 h-5 brightness-0 invert"
                  />
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-colors flex items-center justify-center cursor-pointer">
                  <Image
                    name="instagram"
                    className="w-5 h-5 brightness-0 invert"
                  />
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-600 transition-colors flex items-center justify-center cursor-pointer">
                  <Image
                    name="facebook"
                    className="w-5 h-5 brightness-0 invert"
                  />
                </div>
              </div>

              <div
                className="rounded-lg p-4 transition-colors duration-300"
                style={{
                  backgroundColor: darkMode ? "#1e3a8a20" : "#eff6ff",
                  borderLeft: `3px solid ${darkMode ? "#3b82f6" : "#2563eb"}`,
                }}
              >
                <ul className="space-y-3">
                  <li>
                    <Link
                      to="https://www.linkedin.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-600 transition-colors flex items-center gap-2"
                      style={{
                        color: darkMode ? "#d1d5db" : "#374151",
                      }}
                    >
                      <Send className="w-4 h-4" />
                      LinkedIn – Politeknik Baja Tegal
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="https://www.instagram.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-600 transition-colors flex items-center gap-2"
                      style={{
                        color: darkMode ? "#d1d5db" : "#374151",
                      }}
                    >
                      <Send className="w-4 h-4" />
                      Instagram – @poltekbajategal
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="https://facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-600 transition-colors flex items-center gap-2"
                      style={{
                        color: darkMode ? "#d1d5db" : "#374151",
                      }}
                    >
                      <Send className="w-4 h-4" />
                      Facebook – Politeknik Baja Tegal
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Partner & Akreditasi */}
            <div
              className="rounded-2xl p-6 shadow-lg border transition-all duration-300 hover:shadow-xl"
              style={{
                backgroundColor: darkMode ? "#1f2937" : "#ffffff",
                borderColor: darkMode ? "#374151" : "#e5e7eb",
              }}
            >
              <h3
                className="text-xl font-bold mb-6 text-center transition-colors duration-300"
                style={{
                  color: darkMode ? "#f3f4f6" : "#1f2937",
                }}
              >
                Partner & Akreditasi
              </h3>

              <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-10 place-items-center pb-10">
                <Image
                  name="pbjt"
                  className="h-8 sm:h-10 max-w-[60px] max-h-[50px] object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
                <Image
                  name="kampus-vokasi"
                  className="h-8 sm:h-10 max-w-[600px] max-h-[50px] object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
                <Image
                  name="banpt"
                  className="h-8 sm:h-10 max-w-[60px] max-h-[50px] object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
                <Image
                  name="informatika"
                  className="h-8 sm:h-10 max-w-[60px] max-h-[50px] object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            </div>
          </div>

          {/* Illustration */}
          <div className="flex justify-center items-start">
            <div
              className="rounded-3xl p-8 shadow-2xl border transition-all duration-300"
              style={{
                backgroundColor: darkMode ? "#1f2937" : "#ffffff",
                borderColor: darkMode ? "#374151" : "#e5e7eb",
              }}
            >
              <Image
                name="/contact"
                alt="Contact illustration"
                className="w-full max-w-md mx-auto"
              />
              <div className="mt-6 text-center">
                <p
                  className="text-sm transition-colors duration-300"
                  style={{
                    color: darkMode ? "#9ca3af" : "#6b7280",
                  }}
                >
                  Terima kasih telah mengunjungi{" "}
                  <span
                    className="font-semibold transition-colors duration-300"
                    style={{
                      color: darkMode ? "#f3f4f6" : "#1f2937",
                    }}
                  >
                    Karier IT
                  </span>
                  . Mari bersama membangun masa depan digital yang lebih baik!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-3xl font-bold mb-8 text-center transition-colors duration-300"
            style={{
              color: darkMode ? "#f3f4f6" : "#1f2937",
            }}
          >
            Lokasi Kami
          </h2>
          <div
            className="rounded-3xl overflow-hidden shadow-2xl border transition-colors duration-300"
            style={{
              borderColor: darkMode ? "#374151" : "#e5e7eb",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.3384921906913!2d109.09088537588181!3d-6.96933459303129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6fbea052a6d491%3A0x52531df16443a7f!2sPOLITEKNIK%20BAJA%20TEGAL!5e0!3m2!1sid!2sid!4v1761622045260!5m2!1sid!2sid"
              className="w-full h-[450px]"
              loading="lazy"
              title="Lokasi Politeknik Baja Tegal"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-16 px-4 transition-colors duration-300"
        style={{
          backgroundColor: darkMode ? "#1f2937" : "#ffffff",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="rounded-3xl p-12 shadow-2xl transition-all duration-300"
            style={{
              background: darkMode
                ? "linear-gradient(135deg, #1e40af 0%, #3730a3 100%)"
                : "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
            }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Siap Memulai Perjalanan?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Jelajahi peluang karier IT dan bergabunglah dengan komunitas kami
            </p>
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
              style={{
                color: darkMode ? "#1e40af" : "#2563eb",
              }}
            >
              Lihat Artikel
              <Send className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;