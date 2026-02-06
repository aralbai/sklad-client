"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import AddProductType from "@/components/modals/AddProductType";

export default function ProductType() {
  const [open, setOpen] = useState(false);
  const [productTypes, setProductTypes] = useState([]);

  useEffect(() => {
    // Fetch products from the server
    const fetchProducts = async () => {
      await axios
        .get(`${process.env.NEXT_PUBLIC_API_URL}/product-types`)
        .then((res) => {
          setProductTypes(res.data);
        })
        .catch((err) => {
          console.error("Error fetching product types:", err);
        });
    };

    fetchProducts();
  }, [open]);

  console.log(productTypes);

  return (
    <div className="p-5">
      <div className="flex justify-between">
        <h1>Product Types</h1>

        <button onClick={() => setOpen(true)}>+ Add product type</button>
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
          {productTypes.map((productType) => (
            <tr key={productType._id}>
              <td className="border border-gray-300 p-2">{productType.name}</td>
              <td className="border border-gray-300 p-2">
                {productType.productId?.name}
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
                        `${process.env.NEXT_PUBLIC_API_URL}/product-types/${productType._id}`,
                      )
                      .then(() => {
                        setProductTypes(
                          productTypes.filter(
                            (pt) => pt._id !== productType._id,
                          ),
                        );
                      })
                      .catch((err) => {
                        console.error("Error deleting product type:", err);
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

      {open && <AddProductType onClose={() => setOpen(false)} />}
    </div>
  );
}
