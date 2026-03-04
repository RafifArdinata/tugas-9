import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-6">
      <div className="bg-white/70 backdrop-blur-lg shadow-2xl rounded-3xl p-12 max-w-2xl text-center border border-blue-100">

        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 leading-tight">
          Selamat Datang di{" "}
          <span className="text-blue-600">EduCourse Hub</span> ✨
        </h1>

        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Platform pembelajaran online untuk mengembangkan skill teknologi dan
          pengembangan web secara terstruktur, modern, dan profesional.
        </p>

        <Link
          to="/courses"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition duration-300 hover:scale-105"
        >
          Lihat Courses 🚀
        </Link>

      </div>
    </section>
  );
}