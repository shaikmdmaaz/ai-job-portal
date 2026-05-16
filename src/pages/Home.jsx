function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center text-center px-6">
      
      <h1 className="text-6xl font-bold text-gray-800 leading-tight">
        Find Your Dream Job <br />
        With AI 🚀
      </h1>

      <p className="text-xl text-gray-600 mt-6 max-w-2xl">
        AI Powered Job Portal for Students, Developers & Recruiters.
        Search jobs, apply instantly, and grow your career.
      </p>

      <div className="flex gap-4 mt-10">
        
        <button className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg hover:bg-blue-700">
          Explore Jobs
        </button>

        <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-xl text-lg hover:bg-blue-600 hover:text-white">
          Post a Job
        </button>

      </div>
    </div>
  );
}

export default Home;