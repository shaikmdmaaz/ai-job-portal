import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-10 py-4 flex justify-between items-center">
      
      <h1 className="text-3xl font-bold text-blue-600">
        AI Job Portal
      </h1>

      <div className="flex gap-6 text-lg font-medium">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>

        <Link to="/jobs" className="hover:text-blue-600">
          Jobs
        </Link>

        <Link to="/login" className="hover:text-blue-600">
          Login
        </Link>

        <Link
          to="/register"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;