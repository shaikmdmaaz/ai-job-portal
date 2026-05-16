import { useState } from "react";
import JobCard from "../components/JobCard";

function Jobs() {

  const jobsData = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore",
      salary: "12 LPA",
    },

    {
      id: 2,
      title: "Backend Developer",
      company: "Microsoft",
      location: "Hyderabad",
      salary: "15 LPA",
    },

    {
      id: 3,
      title: "Full Stack Developer",
      company: "Amazon",
      location: "Pune",
      salary: "18 LPA",
    },

    {
      id: 4,
      title: "React Developer",
      company: "Infosys",
      location: "Chennai",
      salary: "8 LPA",
    },
  ];

  const [search, setSearch] = useState("");

  const filteredJobs = jobsData.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-8 text-center text-blue-600">
        Available Jobs 🚀
      </h1>

      <div className="flex justify-center mb-10">

        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[400px] p-3 rounded-xl border border-gray-300 outline-none focus:border-blue-600"
        />

      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {filteredJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}

      </div>

    </div>
  );
}

export default Jobs;