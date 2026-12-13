interface CategoryCardProps {
  title: string;
  slug?: () => void;
  imagem?: string;
  imageAlt?: string;
}

export function CategoryCard({
  title,
  slug,
  imagem,
  imageAlt,
}: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={slug}
      className="group flex h-50 w-50 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-stone-200/80 bg-stone-100 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <img
        alt={imageAlt}
        src={imagem}
        className="h-28 w-28 object-contain transition-transform duration-300 group-hover:scale-110"
      />

      <span className="flex w-50 flex-col items-center justify-center text-base font-semibold tracking-wide text-zinc-800 transition-colors group-hover:text-orange-500">
        {title}
      </span>
    </button>
  );
}
