import { ArrowRight, CheckCircle2, ShieldCheck, Truck, Ruler } from "lucide-react";
import { Link } from "react-router-dom";
import HeroSlider from "../components/HeroSlider";
import ProductCard from "../components/ProductCard";
import ShopByCategory from "../components/ShopByCategory";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import { useCategories } from "../hooks/useCategories";
import { useProducts } from "../hooks/useProducts";

export default function Home({ requireAuth }) {
  const { categories, loading: categoriesLoading } = useCategories({
    limit: 50,
    sort: "count",
    dir: "desc",
  });

  const { products, loading: productsLoading } = useProducts({
    page: 1,
    limit: 8,
    sort: "date",
    dir: "desc",
  });

  const collectionCategories = categories
    .filter((category) => category.productCount > 0)
    .slice(0, 4);

  return (
    <>
      <HeroSlider />
      {/* <ShopByCategory
        categories={categories}
        loading={categoriesLoading}
      />

      <section className="section-pad bg-[#f7f8fa]">
        <div className="container-site">
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
              Collections
            </p>
            <h2 className="mt-2 text-3xl font-black text-[#243346] sm:text-4xl">
              Explore Our Collections
            </h2>
          </div>

          {categoriesLoading ? (
            <div className="flex justify-center py-12">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#D9A537] border-t-transparent" />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {collectionCategories.map((category) => (
                <Link
                  key={category.id}
                  to={`/collections?category=${category.slug}`}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-40 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-48 lg:h-52"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-4 py-4 sm:px-5 sm:py-5">
                    <h3 className="text-sm font-black text-[#243346] sm:text-base lg:text-lg">
                      {category.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section> */}

      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-9">
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#D9A537] sm:text-sm">
              Featured
            </p>
            <h2 className="mt-2 text-2xl font-black text-[#243346] sm:text-3xl lg:text-4xl">
              School Uniform Products
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-6">
              Explore our popular school uniform products designed for comfort,
              quality and everyday school use.
            </p>
          </div>

          {productsLoading ? (
            <div className="flex justify-center py-12">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#D9A537] border-t-transparent" />
            </div>
          ) : products.length === 0 ? (
            <p className="text-center text-slate-500">No products available.</p>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  requireAuth={requireAuth}
                />
              ))}
            </div>
          )}

          <div className="mt-7 flex justify-center sm:mt-9">
            <Link
              to="/collections"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#243346] px-5 text-xs font-bold text-[#243346] transition duration-300 hover:border-[#D9A537] hover:bg-[#D9A537] hover:text-[#243346] sm:h-11 sm:px-7 sm:text-sm"
            >
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#243346] text-white">
        <div className="container-site">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
              Why Choose Us
            </p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Quality Schoolwear, Made Simple
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [ShieldCheck, "Quality Fabrics", "Comfortable materials for daily school use."],
              [Ruler, "Easy Sizing", "Select your exact size before adding to cart."],
              [Truck, "Reliable Delivery", "A simple shopping and order flow."],
              [CheckCircle2, "Easy Checkout", "Cart, checkout and success flow in one place."],
            ].map(([Icon, title, desc]) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <Icon className="text-[#D9A537]" size={30} />
                <h3 className="mt-5 font-bold">{title}</h3>
                <p className="mt-2 text-sm text-slate-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQ />
    </>
  );
}
