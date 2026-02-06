"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import AddProductModel from "@/components/modals/AddProductModel";

export default function ProductModel() {
  const [open, setOpen] = useState(false);
  const [productModels, setProductModels] = useState([]);

  useEffect(() => {
    // Fetch products from the server
    const fetchProducts = async () => {
      await axios
        .get(`${process.env.NEXT_PUBLIC_API_URL}/product-models`)
        .then((res) => {
          setProductModels(res.data);
        })
        .catch((err) => {
          console.error("Error fetching product models:", err);
        });
    };

    fetchProducts();
  }, [open]);

  console.log(productModels);

  return (
    <div className="p-5">
      <div className="flex justify-between">
        <h1>Product Models</h1>

        <button onClick={() => setOpen(true)}>+ Add product model</button>
      </div>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Product Name</th>
            <th className="border border-gray-300 p-2">
              <button>Action</button>
            </th>
          </tr>
        </thead>
        <tbody>
          {productModels.map((productModel) => (
            <tr key={productModel._id}>
              <td className="border border-gray-300 p-2">
                {productModel.name}
              </td>
              <td className="border border-gray-300 p-2">
                {productModel.productId?.name}
              </td>
              <td className="border border-gray-300 p-2 flex gap-4">
                <button className="bg-blue-500 text-white px-2 py-1 rounded">
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => {
                    axios
                      .delete(
                        `${process.env.NEXT_PUBLIC_API_URL}/product-models/${productModel._id}`,
                      )
                      .then(() => {
                        setProductModels(
                          productModels.filter(
                            (pm) => pm._id !== productModel._id,
                          ),
                        );
                      })
                      .catch((err) => {
                        console.error("Error deleting product model:", err);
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

      {open && <AddProductModel onClose={() => setOpen(false)} />}
    </div>
  );
}
