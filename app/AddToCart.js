"use client";

import { useState } from "react";

export default function AddToCart() {
  const [quantity, setQuantity] = useState(0);

  return (
    <div>
      <button onClick={() => setQuantity(quantity + 1)}>
        Add to Cart
      </button>

      <p>Cart quantity: {quantity}</p>
    </div>
  );
}