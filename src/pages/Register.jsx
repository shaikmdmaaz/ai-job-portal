import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-10 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">
          Create Account 🚀
        </h1>

        <form className="flex flex-col gap-5">

          <input
            type="text"
            placeholder="Enter Name"
            className="border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-600"
          />

          <input
            type="email"
            placeholder="Enter Email"
            className="border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-600"
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-600"
          />

          <button
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Register
          </button>

        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?

          <Link
            to="/login"
            className="text-blue-600 ml-2"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;