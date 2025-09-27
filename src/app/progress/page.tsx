"use client";
import { useState } from "react";

export default function ProgressPage() {
  const [progress, setProgress] = useState(40);

  return (
    <section className="max-w-xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-6">Your Progress</h2>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="mb-4 text-lg">Current Progress: {progress}%</p>
        <div className="w-full bg-gray-200 rounded-full h-6">
          <div
            className="bg-green-600 h-6 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <button
          onClick={() => setProgress(progress + 10 <= 100 ? progress + 10 : 100)}
          className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Progress
        </button>
      </div>
    </section>
  );
}
