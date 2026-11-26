
import AddToCart from "./AddToCart";

const products = [
  { id: 1, name: "iPhone", price: 900 },
  { id: 2, name: "Samsung", price: 700 },
  { id: 3, name: "Google Pixel", price: 600 },
];

export default function Home() {
  return (
    <main>
      <h1>DevStore</h1>
      <h2>Our Products</h2>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          
          <AddToCart/>
        </div>
      ))}

      <p>Rendered at: {new Date().toISOString()}</p>
    </main>
  );
}