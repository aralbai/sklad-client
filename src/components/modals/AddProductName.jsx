"use client";

import axios from "axios";
import { useState } from "react";

export default function AddProductName({ onClose }) {
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios
      .post(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
        name,
        unit,
      })
      .then((res) => {
        console.log(res.data);
        setName("");
        setUnit("");
      })
      .catch((err) => {
        console.error(err);
      });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* modal */}
      <div className="relative w-[20%] h-screen bg-white overflow-y-auto">
        <div className="p-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Add product name</h2>

          {/* form shu yerda */}
          <button onClick={onClose} className="text-sm">
            Close
          </button>
        </div>

        <div>
          <form className="p-4" onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Product Name
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2"
                placeholder="Enter product name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Unit</label>
              <select
                name="unit"
                id="unit"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                <option value="">Select unit</option>
                <option value="sht">sht</option>
                <option value="metr">metr</option>
                <option value="kg">kg</option>
              </select>
            </div>

            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Save
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
