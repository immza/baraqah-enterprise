import { useParams, Link } from 'react-router-dom'
import categories from '../data/products'
import ProductCard from '../components/ProductCard'
import StarDivider from '../components/StarDivider'

export default function Products() {
  const { categorySlug } = useParams()
  const activeCategory = categories.find((c) => c.slug === categorySlug) || null
  const visibleCategories = activeCategory ? [activeCategory] : categories

  return (
    <div className="container-page py-16">
      <div className="text-center mb-10">
        <span className="text-eyebrow">Our Catalog</span>
        <h1 className="font-display text-3xl sm:text-4xl text-bone-100 mt-3">
          {activeCategory ? activeCategory.name : 'All Products'}
        </h1>
        {activeCategory && (
          <p className="text-bone-500 max-w-xl mx-auto mt-3 text-sm leading-relaxed">{activeCategory.blurb}</p>
        )}
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-14">
        <Link
          to="/products"
          className={`text-xs tracking-[0.1em] uppercase px-4 py-2 rounded-full border transition-colors ${
            !activeCategory
              ? 'bg-gold-500 text-ink-950 border-gold-500'
              : 'border-gold-900/50 text-bone-300 hover:border-gold-500/50'
          }`}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            to={`/products/${c.slug}`}
            className={`text-xs tracking-[0.1em] uppercase px-4 py-2 rounded-full border transition-colors ${
              activeCategory?.slug === c.slug
                ? 'bg-gold-500 text-ink-950 border-gold-500'
                : 'border-gold-900/50 text-bone-300 hover:border-gold-500/50'
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {/* Product grid(s) */}
      <div className="space-y-20">
        {visibleCategories.map((category) => (
          <div key={category.slug}>
            {!activeCategory && (
              <div className="flex items-center gap-4 mb-8">
                <h2 className="font-display text-xl text-bone-100 whitespace-nowrap">{category.name}</h2>
                <span className="h-px flex-1 bg-gold-900/40" />
              </div>
            )}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.products.map((product) => (
                <ProductCard key={product.id} product={product} categoryName={category.name} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <StarDivider />
      </div>
    </div>
  )
}
