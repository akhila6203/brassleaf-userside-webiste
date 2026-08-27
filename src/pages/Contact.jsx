import {
  Mail,
  MapPin,
  Phone,
  Instagram,
  Youtube,
  Linkedin,
  Facebook,
  Home,
  ChevronRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    setSent(true);

    setTimeout(() => {
      form.submit();
    }, 300);
  };

  return (
    <main>
      {/* ================= HERO SECTION ================= */}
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
        Contact
      </span>
    </div>

    {/* Hero Content */}
    <div className="text-center">
      <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
        Get In Touch
      </p>

      <h1 className="mt-3 text-4xl font-black sm:text-6xl">
        Contact Us
      </h1>

      <p className="mx-auto mt-5 max-w-2xl text-slate-300">
        Ask about products, samples, custom designs or bulk uniform
        requirements.
      </p>
    </div>

  </div>
</section>

      {/* ================= CONTACT SECTION ================= */}
      <section className="section-pad">
        <div className="container-site grid gap-12 lg:grid-cols-2">

          {/* ================= LEFT SIDE ================= */}
          <div>
            <h2 className="text-3xl font-black text-[#243346]">
              Let’s Talk About Your Requirement
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Our team can help with uniform selection, sizing,
              customization, branding and bulk orders.
            </p>

            {/* Contact Details */}
            <div className="mt-9 space-y-6">

              {/* Phone */}
              <a
                href="tel:+919876543210"
                className="group flex gap-4"
              >
                <div className="rounded-xl bg-[#D9A537]/15 p-3 text-[#D9A537] transition group-hover:bg-[#D9A537] group-hover:text-white">
                  <Phone size={21} />
                </div>

                <div>
                  <p className="font-bold text-[#243346]">
                    Phone
                  </p>

                  <p className="mt-1 text-slate-500 group-hover:text-[#D9A537]">
                    +91 98765 43210
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:info@uniforms.com"
                className="group flex gap-4"
              >
                <div className="rounded-xl bg-[#D9A537]/15 p-3 text-[#D9A537] transition group-hover:bg-[#D9A537] group-hover:text-white">
                  <Mail size={21} />
                </div>

                <div>
                  <p className="font-bold text-[#243346]">
                    Email
                  </p>

                  <p className="mt-1 text-slate-500 group-hover:text-[#D9A537]">
                    info@uniforms.com
                  </p>
                </div>
              </a>

              {/* Address */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Hyderabad,Telangana,India"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-4"
              >
                <div className="rounded-xl bg-[#D9A537]/15 p-3 text-[#D9A537] transition group-hover:bg-[#D9A537] group-hover:text-white">
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="font-bold text-[#243346]">
                    Address
                  </p>

                  <p className="mt-1 text-slate-500 group-hover:text-[#D9A537]">
                    Hyderabad, Telangana, India
                  </p>
                </div>
              </a>

            </div>

            {/* ================= SOCIAL MEDIA ================= */}
            <div className="mt-10">
              <h3 className="text-xl font-black text-[#243346]">
                Contact With Us
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Follow us on our social media platforms.
              </p>

              {/* Social Icons - Side by Side */}
              <div className="mt-5 flex gap-3">

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-full border border-slate-200 p-3 text-[#243346] transition hover:border-[#D9A537] hover:text-[#D9A537]"
                >
                  <Instagram size={20} />
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@yourchannel"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="rounded-full border border-slate-200 p-3 text-[#243346] transition hover:border-[#D9A537] hover:text-[#D9A537]"
                >
                  <Youtube size={20} />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/yourcompany"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full border border-slate-200 p-3 text-[#243346] transition hover:border-[#D9A537] hover:text-[#D9A537]"
                >
                  <Linkedin size={20} />
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/yourpage"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="rounded-full border border-slate-200 p-3 text-[#243346] transition hover:border-[#D9A537] hover:text-[#D9A537]"
                >
                  <Facebook size={20} />
                </a>

              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE FORM ================= */}
          <form
            action="https://formsubmit.co/info@uniforms.com"
            method="POST"
            onSubmit={submit}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            {/* FormSubmit Settings */}
            <input
              type="hidden"
              name="_subject"
              value="New Website Contact Enquiry"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <input
              type="hidden"
              name="_captcha"
              value="true"
            />

            {/* Form Heading */}
            <div className="mb-7">
              <h3 className="text-2xl font-black text-[#243346]">
                Send Us a Message
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Fill in your details and our team will get back to you
                shortly.
              </p>
            </div>

            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-[#243346]"
              >
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                className="input-field w-full"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email + Phone */}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#243346]"
                >
                  Email Address <span className="text-red-500">*</span>
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="input-field w-full"
                  placeholder="Enter your email"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-[#243346]"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="input-field w-full"
                  placeholder="Enter phone number"
                />
              </div>

            </div>

            {/* Requirement */}
            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-semibold text-[#243346]"
              >
                Your Requirement{" "}
                <span className="text-red-500">*</span>
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows="6"
                className="input-field w-full resize-none"
                placeholder="Tell us about your requirement..."
              />
            </div>

            {/* Success Message */}
            {sent && (
              <p className="mt-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                Thank you. Your enquiry has been submitted successfully.
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-gold mt-6 w-full"
            >
              Send Message
            </button>
          </form>

        </div>
      </section>
    </main>
  );
}

