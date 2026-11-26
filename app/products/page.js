import Link from "next/link";



export const metadata = {
  title: "Products | DevStore",
  description: "Explore our collection of quality products.",
};

async function getProducts() {

  const response = await fetch(
    "https://dummyjson.com/products?limit=10", {
     next: {
      revalidate: 60,

     },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();
  return data.products;
}

export default async function Products() {
  const products = await getProducts();

  return (
    <main>
      <h1>Our Products</h1>

      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <p>${product.price}</p>

          <Link href={`/products/${product.id}`}>
            View Product
          </Link>
        </div>
      ))}
    </main>
  );
}