"use client";

import { useEffect, useState } from "react";
import axios from "axios";

const API = "https://college-backend-do5d.onrender.com";

export default function Home() {
  const [colleges, setColleges] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [compareData, setCompareData] = useState<any[]>([]);

  const fetchColleges = async () => {
    try {
      const res = await axios.get(`${API}/colleges?search=${search}`);
      setColleges(res.data);
    } catch (err) {
      console.error("Error fetching colleges", err);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  const toggleSelect = (id: number) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((i) => i !== id));
    } else {
      if (selected.length >= 3) {
        alert("Max 3 colleges allowed");
        return;
      }
      setSelected([...selected, id]);
    }
  };

  const handleCompare = async () => {
    try {
      if (selected.length < 2) {
        alert("Select at least 2 colleges");
        return;
      }

      const res = await axios.post(`${API}/compare`, {
        ids: selected,
      });

      setCompareData(res.data);
    } catch (err) {
      console.error("Compare error", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER CARD */}
      <div className="bg-white p-5 rounded-xl shadow mb-6">
        <h1 className="text-3xl font-bold mb-4">College Finder</h1>

        <div className="flex gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search colleges..."
            className="border px-3 py-2 rounded w-full"
          />

          <button
            onClick={fetchColleges}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Search
          </button>

          <button
            onClick={handleCompare}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Compare
          </button>
        </div>

        {/* SELECTED UI (IMPROVED) */}
        <div className="mt-4">
          <p className="font-semibold mb-2">Selected Colleges</p>

          <div className="flex flex-wrap gap-2">
            {selected.length === 0 ? (
              <span className="text-gray-500 text-sm">
                No colleges selected
              </span>
            ) : (
              selected.map((id) => (
                <span
                  key={id}
                  className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                >
                  College ID: {id}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* COLLEGE GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

        {colleges.map((c) => (
          <div
            key={c.id}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
          >

            <div className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={selected.includes(c.id)}
                onChange={() => toggleSelect(c.id)}
                className="w-4 h-4"
              />
              <h2 className="text-xl font-bold">{c.name}</h2>
            </div>

            <p className="text-gray-600">{c.location}</p>

            <div className="mt-2 text-sm flex justify-between">
              <span>💰 ₹{c.fees}</span>
              <span>⭐ {c.rating}</span>
            </div>

          </div>
        ))}
      </div>

      {/* COMPARE SECTION */}
      {compareData.length > 0 && (
        <div className="mt-8 bg-white p-4 rounded-xl shadow">

          <h2 className="text-xl font-bold mb-3">
            College Comparison
          </h2>

          <table className="w-full border text-sm">

            <thead className="bg-gray-100">
              <tr>
                <th className="p-2">Field</th>
                {compareData.map((c) => (
                  <th key={c.id} className="p-2">
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>

              <tr>
                <td className="p-2 font-semibold">Location</td>
                {compareData.map((c) => (
                  <td key={c.id} className="p-2">
                    {c.location}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-2 font-semibold">Fees</td>
                {compareData.map((c) => (
                  <td key={c.id} className="p-2">
                    ₹{c.fees}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-2 font-semibold">Rating</td>
                {compareData.map((c) => (
                  <td key={c.id} className="p-2">
                    {c.rating}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-2 font-semibold">Placement</td>
                {compareData.map((c) => (
                  <td key={c.id} className="p-2">
                    {c.placement_rate}%
                  </td>
                ))}
              </tr>

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}