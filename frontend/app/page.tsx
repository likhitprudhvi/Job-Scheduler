"use client";

import { useEffect, useState } from "react";

type Job = {
  id: number;
  taskName: string;
  priority: string;
  status: string;
};

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);

  const loadJobs = async () => {
    const res = await fetch("http://localhost:5000/jobs");
    const data = await res.json();
    setJobs(data);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const runJob = async (id: number) => {
    setLoading(true);
    await fetch(`http://localhost:5000/jobs/run-job/${id}`, {
      method: "POST"
    });
    setTimeout(() => {
      loadJobs();
      setLoading(false);
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Job Scheduler Dashboard
      </h1>

      <div className="max-w-4xl mx-auto bg-white shadow rounded p-6">
        <a
  href="/create-job"
  className="inline-block mb-4 mr-3 bg-blue-600 text-white px-4 py-2 rounded"
>
  Create Job
</a>

        <button
          onClick={loadJobs}
          className="mb-4 bg-green-500 text-white px-4 py-2 rounded"
        >
          Refresh Jobs
        </button>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">ID</th>
              <th>Task</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="text-center border-t">
                <td className="p-2">{job.id}</td>
                <td>{job.taskName}</td>
                <td>{job.priority}</td>
                <td>
  <select
    value={job.status}
    onChange={async (e) => {
      await fetch(`http://localhost:5000/jobs/${job.id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: e.target.value }),
      });

      loadJobs();
    }}
    className="border rounded px-2 py-1"
  >
    <option value="pending">Pending</option>
    <option value="running">Running</option>
    <option value="completed">Completed</option>
  </select>
</td>

                <td>
                  <button
                    onClick={() => runJob(job.id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Run
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {loading && (
          <p className="text-center mt-4 text-blue-500">
            Job is running...
          </p>
        )}
      </div>
    </div>
  );
}
