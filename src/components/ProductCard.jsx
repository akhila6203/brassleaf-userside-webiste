import { Eye, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { getProductById } from "../services/productService";
import { toDetailProduct } from "../utils/productAdapter";
import SizeSelectModal from "./SizeSelectModal";

export default function ProductCard({ product, requireAuth }) {
  const { addToCart } = useCart();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState("");
  const [modalProduct, setModalProduct] = useState(product);
  const [loadingSizes, setLoadingSizes] = useState(false);

  const fetchDetail = async () => {
    const detail = toDetailProduct(await getProductById(product.id));
    setModalProduct(detail);
    return detail;
  };

  const add = async () => {
    if (requireAuth && !requireAuth()) return;
    if (product.isOutOfStock || product.stockStatus === "outofstock") return;

    setSize("");
    setLoadingSizes(true);
    try {
      const detail = await fetchDetail();
      if (detail.isOutOfStock) return;

      if (!detail.hasSizes) {
        addToCart(detail, "", detail.price);
        return;
      }
      setOpen(true);
    } catch {
      // No fallback sizes or dummy product data.
    } finally {
      setLoadingSizes(false);
    }
  };

  const confirm = () => {
    if (!size) return;
    const variation = modalProduct.variations?.find((v) => v.size === size);
    if (!variation || variation.stockStatus === "outofstock") return;
    addToCart(modalProduct, size, variation.price);
    setOpen(false);
  };

  const min = product.minPrice ?? product.price;
  const max = product.maxPrice ?? min;
  const priceText =
    min == null
      ? ""
      : max != null && Number(max) !== Number(min)
        ? `₹${min} - ₹${max}`
        : `₹${min}`;

  return (
    <>
      <article className="group min-w-0 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-2xl">
        <div className="relative overflow-hidden bg-slate-100">
          <Link to={`/products/${product.id}`}>
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                className="h-32 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-40 lg:h-48"
              />
            )}
          </Link>

          {(product.isOutOfStock || product.stockStatus === "outofstock") && (
            <span className="absolute left-1.5 top-1.5 rounded-full bg-[#243346] px-2 py-1 text-[9px] font-extrabold text-white sm:left-2 sm:top-2 sm:text-[10px] lg:px-2.5 lg:text-xs">
              Out of Stock
            </span>
          )}
        </div>

        <div className="p-2 sm:p-3 lg:p-4">
          {product.category && (
            <p className="truncate text-[9px] font-bold uppercase tracking-wide text-[#D9A537] sm:text-[10px] lg:text-xs">
              {product.category}
            </p>
          )}

          <Link
            to={`/products/${product.id}`}
            title={product.name}
            className="mt-1 block truncate whitespace-nowrap text-xs font-extrabold leading-5 text-[#243346] hover:text-[#D9A537] sm:text-sm lg:text-base"
          >
            {product.name}
          </Link>

          <div className="mt-1.5 flex min-w-0 items-center gap-1.5 sm:mt-2 sm:gap-2">
            <span className="truncate text-sm font-black text-[#243346] sm:text-base lg:text-lg">
              {priceText}
            </span>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5 sm:mt-3 sm:gap-2">
            <Link
              to={`/products/${product.id}`}
              className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-slate-200 px-1 text-[9px] font-bold text-[#243346] transition hover:border-[#D9A537] hover:bg-[#D9A537]/10 sm:h-9 sm:rounded-xl sm:px-2 sm:text-[10px] lg:h-10 lg:text-xs"
            >
              <Eye size={13} /> Details
            </Link>

            <button
              type="button"
              onClick={add}
              disabled={loadingSizes || product.isOutOfStock || product.stockStatus === "outofstock"}
              className="inline-flex h-8 items-center justify-center gap-1 rounded-lg bg-[#243346] px-1 text-[9px] font-bold text-white transition hover:bg-[#D9A537] hover:text-[#243346] disabled:cursor-not-allowed disabled:opacity-50 sm:h-9 sm:rounded-xl sm:px-2 sm:text-[10px] lg:h-10 lg:text-xs"
            >
              <ShoppingCart size={13} />
              {loadingSizes ? "..." : "Add"}
            </button>
          </div>
        </div>
      </article>

      <SizeSelectModal
        product={modalProduct}
        open={open}
        size={size}
        setSize={setSize}
        onConfirm={confirm}
        onClose={() => setOpen(false)}
        action="Select Size & Add to Cart"
      />
    </>
  );
}
