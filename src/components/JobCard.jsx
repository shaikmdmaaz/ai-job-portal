function JobCard({ job }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

      <h2 className="text-2xl font-bold mb-3">
        {job.title}
      </h2>

      <p className="text-gray-700 mb-2">
        Company: {job.company}
      </p>

      <p className="text-gray-700 mb-2">
        Location: {job.location}
      </p>

      <p className="text-gray-700 mb-5">
        Salary: {job.salary}
      </p>

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
        Apply Now
      </button>

    </div>
  );
}

export default JobCard;