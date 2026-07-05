function CategoryCard({ icon, title }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg">
      <div className="text-5xl">{icon}</div>

      <h3 className="mt-4 text-xl font-semibold">
        {title}
      </h3>
    </div>
  );
}

export default CategoryCard;