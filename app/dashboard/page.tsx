"use client";

import { saveProgress, getProgress } from "@/lib/indexedDB";
import { useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);

  const handleSave = async () => {
    await saveProgress("test-key", { score: 42 });
    alert("Saved locally!");
  };

  const handleLoad = async () => {
    const result = await getProgress("test-key");
    setData(result);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">IndexedDB Test</h1>
      <button
        onClick={handleSave}
        className="bg-blue-600 px-4 py-2 mr-4 rounded"
      >
        Save
      </button>
      <button
        onClick={handleLoad}
        className="bg-green-600 px-4 py-2 rounded"
      >
        Load
      </button>

      {data && (
        <pre className="mt-4 text-sm text-gray-300">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}
