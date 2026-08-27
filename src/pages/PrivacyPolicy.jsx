import { Link } from "react-router-dom";
import { ChevronRight, Home, ShieldCheck } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <main className="bg-[#f7f8fa]">

      {/* =====================================================
          HERO SECTION
          Same style as About / Contact pages
          ===================================================== */}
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
              Privacy Policy
            </span>
          </div>

          {/* Hero Content */}
          <div className="text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
              Information
            </p>

            <h1 className="mt-3 text-4xl font-black sm:text-5xl lg:text-6xl">
              Privacy Policy
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Learn how we collect, use and protect the information you share
              with us.
            </p>
          </div>

        </div>
      </section>

      {/* =====================================================
          PRIVACY POLICY CONTENT
          ===================================================== */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="container-site">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white p-5 shadow-sm sm:p-8 lg:p-10">

            {/* Top Icon */}
            <div className="mb-8 flex items-start gap-4 rounded-2xl bg-[#f7f8fa] p-4 sm:p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D9A537]/15">
                <ShieldCheck
                  size={22}
                  className="text-[#D9A537]"
                />
              </div>

              <div>
                <h2 className="text-lg font-black text-[#243346] sm:text-xl">
                  Your Privacy Matters
                </h2>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Please read the information below to understand our privacy
                  practices.
                </p>
              </div>
            </div>

            {/* =================================================
                PROTECTION STRATEGY
                ================================================= */}
            <div>
              <h2 className="text-2xl font-black text-[#243346] sm:text-3xl">
                Protection Strategy
              </h2>

              <div className="mt-3 h-1 w-16 rounded-full bg-[#D9A537]" />

              <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                We protect your privacy: Our protection strategy is basic and
                straightforward: any data you share with us, stays with us. We
                don’t lease, sell, loan, or in any case convey your own data to
                anybody under any circumstance. This incorporates your contact
                data, as well as unambiguous request data. We limit information
                admittance to the individuals who truly need to be aware.
                Inside our association, your own information is open to just a
                predetermined number of representatives with exceptional
                access honors. Despite the fact that we may, now and again,
                incorporate general segment data in light of your request,
                this data is shared inside our association just and has no
                recognizable individual information related with it.
              </p>
            </div>

            {/* Divider */}
            <div className="my-9 border-t border-slate-200" />

            {/* =================================================
                INFORMATION COLLECTED
                ================================================= */}
            <div>
              <h2 className="text-2xl font-black text-[#243346] sm:text-3xl">
                Information Collected
              </h2>

              <div className="mt-3 h-1 w-16 rounded-full bg-[#D9A537]" />

              <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                We require the following fundamental information about you in
                order for you to be able to place an order on our website:
                Your Most memorable Name, Your Last Name, and Your Location,
                City, Postal division, State, Nation, Telephone Number and
                Contact Email address. Aside from this, our frameworks
                assemble specific insights concerning your PC’s web
                association like your IP address when you visit our website.
                Your IP address doesn’t recognize you actually. We utilize this
                data to convey our pages to you upon demand, to modify our site
                according to your advantage, to ascertain the quantity of
                guests on our site and to know the geographic areas from where
                our guests come. We permit no unapproved individual or
                association be it different individuals, guests, and anybody
                not in that frame of mind to utilize any data gathered from
                you....
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}