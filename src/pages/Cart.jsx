import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";
import { useCart } from "../context/CartContext";

export default function Cart({ onLoginRequired }) {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, subtotal, shipping, total } =
    useCart();
  const checkout = () => {
    if (onLoginRequired && !onLoginRequired("/checkout")) return;
    navigate("/checkout");
  };
  if (!cart.length)
    return (
      <>
        <Breadcrumb items={[{ label: "Shopping Cart" }]} />
        <main className="grid min-h-[60vh] place-items-center px-5">
          <div className="text-center">
            <ShoppingBag className="mx-auto text-[#D9A537]" size={48} />
            <h1 className="mt-4 text-3xl font-black text-[#243346]">
              Your Cart Is Empty
            </h1>
            <p className="mt-2 text-slate-500">
              Add school uniforms to continue.
            </p>
            <Link to="/products" className="btn-gold mt-6">
              Shop Products
            </Link>
          </div>
        </main>
      </>
    );
  return (
    <main className="bg-[#f7f8fa]">
      <Breadcrumb items={[{ label: "Shopping Cart" }]} />
      <div className="container-site py-10">
        <div className="mb-8">
          <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
            Your Bag
          </p>
          <h1 className="mt-2 text-3xl font-black text-[#243346] sm:text-4xl">
            Shopping Cart
          </h1>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-3">
            {cart.map((i) => (
              <div
                key={i.key}
                className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm"
              >
                <Link to={`/products/${i.id}`} className="shrink-0">
                  <img
                    src={i.image}
                    alt={i.name}
                    className="h-28 w-24 rounded-xl object-cover sm:h-32 sm:w-28"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-3">
                    <div>
                      <Link
                        to={`/products/${i.id}`}
                        className="font-extrabold text-[#243346] hover:text-[#D9A537]"
                      >
                        {i.name}
                      </Link>
                      <p className="mt-1 text-sm text-slate-500">
                        Size: {i.size}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(i.key)}
                      className="text-slate-400 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <b className="text-lg text-[#243346]">
                      ₹{i.price * i.quantity}
                    </b>
                    <div className="flex items-center rounded-lg border">
                      <button
                        onClick={() => updateQuantity(i.key, i.quantity - 1)}
                        className="p-2.5"
                      >
                        <Minus size={15} />
                      </button>
                      <span className="w-9 text-center text-sm font-bold">
                        {i.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(i.key, i.quantity + 1)}
                        className="p-2.5"
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-xl font-black text-[#243346]">Order Summary</h2>
            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <b>₹{subtotal}</b>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <b>{shipping ? "₹" + shipping : "Free"}</b>
              </div>
              <div className="border-t pt-4 flex justify-between text-xl">
                <b>Total</b>
                <b className="text-[#D9A537]">₹{total}</b>
              </div>
            </div>
            <button onClick={checkout} className="btn-gold mt-6 w-full">
              Proceed to Checkout
            </button>
            <Link
              to="/products"
              className="mt-3 flex items-center justify-center gap-2 py-2 text-sm font-bold"
            >
              <ArrowLeft size={15} /> Continue Shopping
            </Link>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck size={15} className="text-[#D9A537]" /> Secure
              shopping
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
