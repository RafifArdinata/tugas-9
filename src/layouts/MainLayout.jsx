import { NavLink, Outlet } from "react-router-dom";

export default function MainLayout() {
  const active = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600"
      : "text-gray-600 hover:text-blue-500";

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">EduCourses Hub</h1>

          <div className="flex gap-6">
            <NavLink to="/" className={active}>Home</NavLink>
            <NavLink to="/courses" className={active}>Courses</NavLink>
            <NavLink to="/about" className={active}>About</NavLink>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-grow max-w-6xl mx-auto px-6 py-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-inner text-center py-4 text-gray-500">
        © {new Date().getFullYear()} EduCourse Hub
      </footer>
    </div>
  );
}