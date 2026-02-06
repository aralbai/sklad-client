"use client";

import { useEffect, useState } from "react";
import AddProductName from "@/components/modals/AddProductName";
import axios from "axios";

export default function ProductName() {
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch products from the server
    const fetchProducts = async () => {
      await axios
        .get(`${process.env.NEXT_PUBLIC_API_URL}/product-names`)
        .then((res) => {
          setProducts(res.data);
        })
        .catch((err) => {
          console.error("Error fetching products:", err);
        });
    };

    fetchProducts();
  }, [open]);

  return (
    <div className="p-5">
      <div className="flex justify-between">
        <h1>Products</h1>

        <button onClick={() => setOpen(true)}>+ Add product</button>
      </div>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Unit</th>
            <th className="border border-gray-300 p-2">
              <button>Action</button>
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td className="border border-gray-300 p-2">{product.name}</td>
              <td className="border border-gray-300 p-2">{product.unit}</td>
              <td className="border border-gray-300 p-2 flex gap-4">
                <button className="bg-blue-500 text-white px-2 py-1 rounded">
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => {
                    axios
                      .delete(
                        `${process.env.NEXT_PUBLIC_API_URL}/products/${product._id}`,
                      )
                      .then(() => {
                        setProducts(
                          products.filter((p) => p._id !== product._id),
                        );
                      })
                      .catch((err) => {
                        console.error("Error deleting product:", err);
                      });
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {open && <AddProductName onClose={() => setOpen(false)} />}
    </div>
  );
}
