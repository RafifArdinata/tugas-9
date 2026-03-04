import { Link } from "react-router-dom";
import courses from "../data/courses"; // sesuaikan path lo

export default function Courses() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-center mb-10">
        Daftar Kursus
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {courses.map((course) => (
          <Link
            key={course.id}
            to={`/courses/${course.id}`}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2"
          >
            <h3 className="text-xl font-semibold mb-2 text-blue-600">
              {course.title}
            </h3>

            <p className="text-gray-600 text-sm mb-4">
              {course.description}
            </p>

            {/* Preview materi */}
            <ul className="text-sm text-gray-500 space-y-1">
              {course.materi.slice(0, 3).map((item, index) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>

            <div className="mt-4 text-sm text-blue-500 font-medium">
              Lihat Detail →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}