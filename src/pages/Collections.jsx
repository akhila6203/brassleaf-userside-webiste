import { Link, useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { ChevronRight, Home } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useCategories } from "../hooks/useCategories";
import { usePaginatedProducts } from "../hooks/useProducts";

export default function Collections({ requireAuth }) {
  const [params] = useSearchParams();
  const categorySlug = params.get("category");

  const { categories } = useCategories({ limit: 100, sort: "name", dir: "asc" });

  const selectedCategory = useMemo(
    () => categories.find((item) => item.slug === categorySlug),
    [categories, categorySlug]
  );

  const { products, loading, error, hasMore, loadMore } = usePaginatedProducts(
    categorySlug
      ? { category: categorySlug, sort: "date", dir: "desc" }
      : { sort: "date", dir: "desc" },
    12
  );

  const pageTitle = selectedCategory?.name || "School Uniform Collections";

  const pageDescription = selectedCategory
    ? `Explore all ${selectedCategory.name.toLowerCase()} products designed for comfortable and smart schoolwear.`
    : "Explore our complete range of quality school uniform products designed for everyday school requirements.";

  return (
    <main className="bg-[#f7f8fa]">
      <section className="bg-[#243346] py-8 text-white sm:py-10 lg:py-12">
        <div className="container-site">
          <div className="mb-4 flex items-center justify-center gap-2 overflow-x-auto whitespace-nowrap text-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-300 transition hover:text-[#D9A537]"
            >
              <Home size={15} />
              Home
            </Link>
            <ChevronRight size={15} className="shrink-0 text-slate-500" />
            <Link
              to="/collections"
              className={`font-semibold transition ${
                categorySlug
                  ? "text-slate-300 hover:text-[#D9A537]"
                  : "text-[#D9A537]"
              }`}
            >
              Collections
            </Link>
            {selectedCategory && (
              <>
                <ChevronRight size={15} className="shrink-0 text-slate-500" />
                <span className="font-semibold text-[#D9A537]">
                  {selectedCategory.name}
                </span>
              </>
            )}
          </div>

          <div className="text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
              {categorySlug ? "Shop" : "Our Collections"}
            </p>
            <h1 className="mt-3 text-4xl font-black sm:text-5xl lg:text-6xl">
              {pageTitle}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              {pageDescription}
            </p>
          </div>
        </div>
      </section>

      <div className="container-site py-10 sm:py-14">
        {!categorySlug && (
          <div className="mb-8 text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
              Explore
            </p>
            <h2 className="mt-2 text-3xl font-black text-[#243346] sm:text-4xl">
              All School Uniform Products
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-500">
              Browse our complete product range from the Brass Leaf catalog.
            </p>
          </div>
        )}

        {categorySlug && (
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                Related Products
              </p>
              <h2 className="mt-1 text-2xl font-black text-[#243346] sm:text-3xl">
                All {pageTitle} Products
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Browse all products available in this category.
              </p>
            </div>
            {!loading && (
              <span className="text-sm font-semibold text-slate-500">
                {products.length} Products
              </span>
            )}
          </div>
        )}

        {loading && products.length === 0 ? (
          <div className="flex justify-center py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#D9A537] border-t-transparent" />
          </div>
        ) : error ? (
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="text-2xl font-black text-[#243346]">Unable to Load Products</h2>
            <p className="mt-3 leading-7 text-slate-500">{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto max-w-md">
              <h2 className="text-2xl font-black text-[#243346]">No Products Found</h2>
              <p className="mt-3 leading-7 text-slate-500">
                There are currently no products available in this category.
              </p>
              <Link to="/collections" className="btn-gold mt-6 inline-flex">
                View All Products
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  requireAuth={requireAuth}
                />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={loadMore}
                  disabled={loading}
                  className="btn-gold min-w-[190px] px-8 disabled:opacity-60"
                >
                  {loading ? "Loading..." : "Load More Products"}
                </button>
              </div>
            )}

            {categorySlug && (
              <div className="mt-14 text-center">
                <Link
                  to="/collections"
                  className="font-bold text-[#243346] transition hover:text-[#D9A537]"
                >
                  ← Back to All Products
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
