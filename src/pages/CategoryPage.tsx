import { useParams } from 'react-router-dom';
import { CATEGORIES } from '@/data/categories';
import { useMemo } from 'react';
import ItemCard from '@/components/ItemCard';
import { itemsByCategory } from '@/mocks/seed';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = useMemo(() => CATEGORIES.find(c => c.slug === slug), [slug]);
  const items = useMemo(() => itemsByCategory(slug ?? ''), [slug]);

  return (
    <section className="container mx-auto px-6 py-8">
      <header className="mb-4">
        <h1 className="text-white text-2xl font-semibold">{category?.name ?? 'Categoría'}</h1>
        <p className="text-white/60 text-sm">Explora proveedores y arma tu cotización.</p>
      </header>

      {category?.image && (
        <div className="h-44 w-full overflow-hidden rounded-2xl mb-6 border border-white/10 bg-white/5">
          <img src={category.image} alt={category.name} className="h-full w-full object-cover" />
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it) => (
          <ItemCard key={it.id} item={it} />
        ))}
      </div>
    </section>
  );
}
