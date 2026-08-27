import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Collections", to: "/collections" },
  { label: "Contact", to: "/contact" },
];

export default function Header({ onSearch, onLoginRequired }) {
  const { cartCount } = useCart();

  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `text-lg font-semibold transition ${
      isActive
        ? "text-[#D9A537]"
        : "text-[#243346] hover:text-[#D9A537]"
    }`;

  return (
    <>
      {/* =====================================================
          HEADER
          STICKY + FIXED AT TOP
          ===================================================== */}
      <header
        className="
          fixed
          left-0
          top-0
          z-[100]
          w-full
          border-b
          border-slate-100
          bg-white
        "
      >
        {/* =====================================================
            HEADER BAR
            ===================================================== */}
        <div
          className="
            flex
            h-[78px]
            w-full
            items-center
            justify-between
            bg-white
            px-4
            sm:px-6
            lg:px-12
          "
        >

          {/* =================================================
              LOGO
              ================================================= */}
          <div className="shrink-0">
            <Link to="/" className="block">
              <img
                src="/logo1.jpg"
                alt="School Uniforms"
                className="h-14 w-auto"
              />
            </Link>
          </div>

          {/* =================================================
              DESKTOP NAVIGATION
              ================================================= */}
          <nav
            className="
              hidden
              flex-1
              items-center
              justify-center
              gap-6
              lg:flex
              xl:gap-7
            "
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={navClass}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* =================================================
              RIGHT SIDE
              ================================================= */}
          <div
            className="
              ml-auto
              flex
              shrink-0
              items-center
              gap-1
              sm:gap-2
            "
          >

            {/* =============================================
                SEARCH
                Mobile + Tablet + Desktop
                ============================================= */}
            <button
              type="button"
              onClick={onSearch}
              aria-label="Search"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                text-[#243346]
                transition
                hover:bg-slate-100
                hover:text-[#D9A537]
              "
            >
              <Search size={21} />
            </button>

            {/* =============================================
                PROFILE
                Desktop ONLY
                ============================================= */}
            <button
              type="button"
              onClick={() => onLoginRequired?.("/profile")}
              aria-label="Profile"
              className="
                hidden
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                text-[#243346]
                transition
                hover:bg-slate-100
                hover:text-[#D9A537]
                lg:flex
              "
            >
              <User size={21} />
            </button>

            {/* =============================================
                CART
                Mobile + Tablet + Desktop
                ============================================= */}
            <Link
              to="/cart"
              aria-label="Cart"
              className="
                relative
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                text-[#243346]
                transition
                hover:bg-slate-100
                hover:text-[#D9A537]
              "
            >
              <ShoppingCart size={22} />

              {cartCount > 0 && (
                <span
                  className="
                    absolute
                    right-0
                    top-0
                    flex
                    h-5
                    min-w-5
                    items-center
                    justify-center
                    rounded-full
                    bg-[#D9A537]
                    px-1
                    text-[10px]
                    font-extrabold
                    text-[#243346]
                  "
                >
                  {cartCount}
                </span>
              )}
            </Link>

            {/* =============================================
                MENU BUTTON
                Mobile + Tablet ONLY
                ============================================= */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open Menu"
              aria-expanded={open}
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                text-[#243346]
                transition
                hover:bg-slate-100
                hover:text-[#D9A537]
                lg:hidden
              "
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================
          HEADER SPACE
          Prevents fixed header from covering page content
          ===================================================== */}
      <div className="h-[78px] w-full" />

      {/* =====================================================
          MOBILE + TABLET OVERLAY
          ===================================================== */}
      {open && (
        <div
          className="
            fixed
            inset-0
            z-[200]
            bg-black/40
            lg:hidden
          "
          onClick={() => setOpen(false)}
        />
      )}

      {/* =====================================================
          MOBILE + TABLET RIGHT SIDE DRAWER
          ===================================================== */}
      <aside
        className={`
          fixed
          right-0
          top-0
          z-[300]
          flex
          h-screen
          w-[280px]
          max-w-[85vw]
          flex-col
          bg-white
          shadow-2xl
          transition-transform
          duration-300
          ease-in-out
          lg:hidden
          sm:w-[320px]
          ${
            open
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >

        {/* =================================================
            DRAWER HEADER
            ================================================= */}
        <div
          className="
            flex
            h-[78px]
            shrink-0
            items-center
            justify-between
            border-b
            border-slate-100
            px-5
            sm:px-6
          "
        >

          {/* LOGO */}
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block"
          >
            <img
              src="/logo.svg"
              alt="School Uniforms"
              className="h-11 w-auto"
            />
          </Link>

          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close Menu"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              text-[#243346]
              transition
              hover:bg-slate-100
              hover:text-[#D9A537]
            "
          >
            <X size={25} />
          </button>
        </div>

        {/* =================================================
            DRAWER NAVIGATION
            ================================================= */}
        <nav className="flex flex-1 flex-col overflow-y-auto px-5 py-5 sm:px-6">

          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `
                  border-b
                  border-slate-100
                  px-2
                  py-4
                  text-base
                  font-semibold
                  transition
                  ${
                    isActive
                      ? "text-[#D9A537]"
                      : "text-[#243346] hover:text-[#D9A537]"
                  }
                `
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* =================================================
              PROFILE
              ================================================= */}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onLoginRequired?.("/profile");
            }}
            className="
              flex
              w-full
              items-center
              gap-3
              border-b
              border-slate-100
              px-2
              py-4
              text-left
              text-base
              font-semibold
              text-[#243346]
              transition
              hover:text-[#D9A537]
            "
          >
            <User size={19} />
            <span>Profile</span>
          </button>
        </nav>
      </aside>
    </>
  );
}