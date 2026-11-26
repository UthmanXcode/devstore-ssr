export default async function ProductDetails({ params }) {
  const { id } = await params;

  const response = await fetch(
    `https://dummyjson.com/products/${id}`
  );

  if (!response.ok) {
    return <h1>Product not found!</h1>;
  }

  const product = await response.json();

  return (
    <main>
      <h1>{product.title}</h1>

      <img
        src={product.thumbnail}
        alt={product.title}
        width="200"
      />

      <p>{product.description}</p>

      <h2>${product.price}</h2>
    </main>
  );
}

export async function generateMetadata({ params }) {
  const { id } = await params;

  const response = await fetch(
    `https://dummyjson.com/products/${id}`
  );

  if (!response.ok) {
    return {
      title: "Product Not Found | DevStore",
    };
  }

  const product = await response.json();

  return {
    title: `${product.title} | DevStore`,
    description: product.description,
  };
}