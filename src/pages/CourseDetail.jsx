import { useParams } from "react-router-dom";
import courses from "../data/courses";

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return <h2 className="text-center text-red-500">Course tidak ditemukan</h2>;
  }

  return (
    <div className="flex justify-center items-center min-h-[70vh] px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-xl w-full">
        
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {course.title}
        </h2>

        <p className="text-gray-600 mb-6">
          {course.description}
        </p>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-blue-600">
            Materi yang Dipelajari:
          </h3>

          <ul className="space-y-2">
            {course.materi.map((item, index) => (
              <li
                key={index}
                className="bg-gray-100 px-4 py-2 rounded-lg hover:bg-blue-100 transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}