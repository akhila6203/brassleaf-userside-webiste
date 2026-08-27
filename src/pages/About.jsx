import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export default function About() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-[#243346] py-8 text-white sm:py-10 lg:py-12">
        <div className="container-site">

          {/* Breadcrumb */}
          <div className="mb-4 flex items-center justify-center gap-2 overflow-x-auto whitespace-nowrap text-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-300 transition hover:text-[#D9A537]"
            >
              <Home size={15} />
              Home
            </Link>

            <ChevronRight
              size={15}
              className="shrink-0 text-slate-500"
            />

            <span className="font-semibold text-[#D9A537]">
              About
            </span>
          </div>

          {/* Hero Content */}
          <div className="text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
              Who We Are
            </p>

            <h1 className="mt-3 text-4xl font-black sm:text-5xl lg:text-6xl">
              About Brass Leaf Uniforms
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Premium uniform solutions built around quality, comfort and
              institutional identity.
            </p>
          </div>

        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-pad">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">

          {/* Image */}
          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
              alt="Uniform collection"
              className="h-[360px] w-full object-cover transition duration-500 hover:scale-105 sm:h-[420px] lg:h-[460px]"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
              Our Story
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#243346] sm:text-4xl">
              Uniforms That Represent Your Organization
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We help schools, colleges, companies, hospitals and hospitality
              teams build a consistent professional identity through
              thoughtfully designed uniforms.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our focus is simple: comfortable fabrics, dependable
              construction, clear sizing and reliable support for both
              individual and bulk requirements.
            </p>

            <Link
              to="/collections"
              className="btn-gold mt-7 inline-flex"
            >
              Explore Collections
            </Link>
          </div>

        </div>
      </section>

      {/* Mission / Vision / Promise */}
      <section className="bg-[#f7f8fa] py-16">
        <div className="container-site grid gap-6 md:grid-cols-3">

          {[
            [
              "Mission",
              "Make quality uniforms accessible to organizations of every size.",
            ],
            [
              "Vision",
              "Become a trusted uniform partner for institutions across India.",
            ],
            [
              "Promise",
              "Deliver thoughtful designs, reliable quality and responsive service.",
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-2xl bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-black text-[#243346]">
                {title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {text}
              </p>
            </div>
          ))}

        </div>
      </section>
    </main>
  );
}