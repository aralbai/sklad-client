"use client";

import axios from "axios";
import { useEffect, useState } from "react";

export default function AddProductModel({ onClose }) {
  const [productId, setProductId] = useState("");
  const [name, setName] = useState("");
  const [productNames, setProductNames] = useState([]);

  useEffect(() => {
    const fetchProductNames = async () => {
      await axios
        .get(`${process.env.NEXT_PUBLIC_API_URL}/product-names`)
        .then((res) => {
          setProductNames(res.data);
        })
        .catch((err) => {
          console.error("Error fetching product names:", err);
        });
    };

    fetchProductNames();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios
      .post(`${process.env.NEXT_PUBLIC_API_URL}/product-models`, {
        productId,
        name,
      })
      .then((res) => {
        console.log(res.data);
        setName("");
        setProductId("");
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
          <h2 className="text-lg font-semibold">Add product type</h2>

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
              <select
                name="productId"
                id="productId"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              >
                <option value="">Select product</option>
                {productNames.map((productName) => (
                  <option key={productName._id} value={productName._id}>
                    {productName.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Type name
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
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
