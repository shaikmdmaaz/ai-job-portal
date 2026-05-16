function RecruiterDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-blue-600 mb-8">
        Recruiter Dashboard 🏢
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-2">
            Total Jobs
          </h2>

          <p className="text-gray-600">
            Manage all posted jobs.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-2">
            Applicants
          </h2>

          <p className="text-gray-600">
            View job applicants here.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-2">
            Post Job
          </h2>

          <p className="text-gray-600">
            Create new job openings.
          </p>
        </div>

      </div>

    </div>
  );
}

export default RecruiterDashboard;