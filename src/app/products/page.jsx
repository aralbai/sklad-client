"use client";

import AddProductModal from "@/components/modals/AddProductName";
import Link from "next/link";
import React from "react";

export default function Products() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="p-5">
      <div className="flex justify-between">
        <h1>Products</h1>

        <button onClick={() => setOpen(true)}>+ Add product</button>
      </div>

      <ul>
        <li className="">
          <Link href="/products/product-name">Product Names </Link>
        </li>
        <li className="">
          <Link href="/products/product-type">Product Types</Link>
        </li>
        <li className="">
          <Link href="/products/product-model">Product Models</Link>
        </li>
        <li className="">
          <Link href="/products/product-brand">Product Brands</Link>
        </li>
      </ul>

      {open && <AddProductModal onClose={() => setOpen(false)} />}
    </div>
  );
}
