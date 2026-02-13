import React, { useEffect, useState } from "react";

export default function DataFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      })
      .then((json) => {
        setData(json.slice(0, 5)); // just show first 5 items
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Fetched Data</h1>
      <ul className="space-y-4">
        {data.map((item) => (
          <li key={item.id} className="p-4 border rounded-2xl shadow bg-white">
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="text-gray-600">{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
