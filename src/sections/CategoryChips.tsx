import { Link } from 'react-router-dom';
import { CATEGORIES } from '@/data/categories';

export default function CategoryChips() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {CATEGORIES.map((c) => (
        <Link
          key={c.id}
          to={`/c/${c.slug}`}
          className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition"
        >
          {c.image && (
            <div className="h-24 w-full overflow-hidden">
              <img
                src={c.image}
                alt={c.name}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
                loading="lazy"
              />
            </div>
          )}
          <div className="p-3 text-white font-medium">{c.name}</div>
        </Link>
      ))}
    </div>
  );
}
