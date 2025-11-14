// app/recipes/[slug]/page.jsx
import { recipes } from "@/data/recipes";

export async function generateStaticParams() {
  return recipes.map((recipe) => ({
    slug: recipe.slug,
  }));
}

export default async function RecipePage({ params }) {
  const loadParams = await params; //
  const recipe = recipes.find((r) => r.slug === loadParams.slug);

  if (!recipe) {
    return <p className="text-center mt-10">Recipe not found.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{recipe.title}</h1>

      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-64 object-cover rounded-2xl mb-6"
      />

      <div className="flex justify-between text-gray-600 dark:text-gray-400 text-sm mb-6">
        <p>🕒 Prep: {recipe.prepTime || "N/A"}</p>
        <p>🔥 Cook: {recipe.cookTime || "N/A"}</p>
        <p>🍽 Servings: {recipe.servings || "N/A"}</p>
      </div>

      <h2 className="text-2xl font-semibold mb-2">Ingredients</h2>
      <ul className="list-disc ml-6 mb-6 space-y-1">
        {recipe.ingredients?.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <h2 className="text-2xl font-semibold mb-2">Instructions</h2>
      <ol className="list-decimal ml-6 space-y-2">
        {recipe.instructions?.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>

      {recipe.nutrition && (
        <>
          <h2 className="text-2xl font-semibold mt-6 mb-2">Nutrition Info</h2>
          <ul className="ml-6 space-y-1">
            <li>Calories: {recipe.nutrition.calories}</li>
            <li>Protein: {recipe.nutrition.protein}</li>
            <li>Carbs: {recipe.nutrition.carbs}</li>
            <li>Fat: {recipe.nutrition.fat}</li>
          </ul>
        </>
      )}

      <div className="mt-8">
        <a
          href="/"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          ← Back to all recipes
        </a>
      </div>
    </div>
  );
}
