import ProductCard from "./ProductCard";

function RecentlyViewed() {
  const products =
    JSON.parse(
      localStorage.getItem(
        "recentlyViewed"
      )
    ) || [];

  if (
    products.length === 0
  )
    return null;

  return (
    <section className="max-w-6xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold mb-6">
        👀 Recently Viewed
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {products.map(
          (product) => (
            <ProductCard
              key={product._id}
              image={
                product.image
              }
              name={
                product.name
              }
              price={
                product.price
              }
              stock={
                product.stock
              }
            />
          )
        )}
      </div>
    </section>
  );
}

export default RecentlyViewed;