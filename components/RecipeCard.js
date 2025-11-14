import Link from "next/link";
import Image from "next/image";

export default function RecipeCard({ recipe }) {
  return (
    <Link href={`/recipes/${recipe.slug}`}>
      <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 overflow-hidden">
        <h3 className="mb-2 text-lg font-semibold text-center">
          {recipe.title}
        </h3>
        <div className="relative w-full aspect-[3/2] rounded-md overflow-hidden">
          {/* This way width and height will be 300 x 200 no matter the size of the picture.  If put width and height inside Image, container will adapt to image, and if image is bigger, container will be bigger also */}
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className=" object-cover"
          />
        </div>
      </div>
    </Link>
  );
}
