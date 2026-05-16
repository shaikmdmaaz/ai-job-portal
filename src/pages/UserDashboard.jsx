function UserDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-blue-600 mb-8">
        User Dashboard 👨‍💻
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-2">
            Applied Jobs
          </h2>

          <p className="text-gray-600">
            Track all applied jobs here.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-2">
            Saved Jobs
          </h2>

          <p className="text-gray-600">
            View your saved opportunities.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-2">
            Profile
          </h2>

          <p className="text-gray-600">
            Manage your profile & resume.
          </p>
        </div>

      </div>

    </div>
  );
}

export default UserDashboard;