"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateJob() {
  const router = useRouter();

  const [taskName, setTaskName] = useState("");
  const [payload, setPayload] = useState("{}");
  const [priority, setPriority] = useState("Low");

  const submitJob = async () => {
    await fetch("http://localhost:5000/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        taskName,
        payload: JSON.parse(payload),
        priority,
      }),
    });

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow w-full max-w-md">

        <h1 className="text-2xl font-bold mb-4 text-center">
          Create New Job
        </h1>

        <input
          placeholder="Task Name"
          className="border w-full p-2 mb-3 rounded"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <textarea
          className="border w-full p-2 mb-3 rounded h-28"
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
        />

        <select
          className="border w-full p-2 mb-4 rounded"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button
          onClick={submitJob}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Create Job
        </button>

      </div>
    </div>
  );
}
