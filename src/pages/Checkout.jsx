import {
  CalendarDays,
  Check,
  CreditCard,
  MapPin,
  Plus,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    subtotal,
    shipping,
    total,
    clearCart,
  } = useCart();

  const [method, setMethod] = useState("cod");

  const [saveAddress, setSaveAddress] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [savedAddresses, setSavedAddresses] = useState([]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  /* =====================================================
     LOAD PROFILE + DEFAULT ADDRESS
     ===================================================== */
  useEffect(() => {
    const savedProfile = JSON.parse(
      sessionStorage.getItem("uniforms_profile") || "null"
    );

    const addresses = JSON.parse(
      sessionStorage.getItem("uniforms_addresses") || "[]"
    );

    setSavedAddresses(addresses);

    const defaultAddress =
      addresses.find((address) => address.isDefault) ||
      addresses[0];

    setForm((prev) => ({
      ...prev,
      name:
        savedProfile?.name ||
        defaultAddress?.name ||
        prev.name,

      phone:
        savedProfile?.phone ||
        defaultAddress?.phone ||
        prev.phone,

      email:
        savedProfile?.email ||
        prev.email,

      address:
        defaultAddress?.address || "",

      city:
        defaultAddress?.city || "",

      state:
        defaultAddress?.state || "",

      pincode:
        defaultAddress?.pincode || "",
    }));

    if (defaultAddress) {
      setSelectedAddressId(defaultAddress.id);
    }
  }, []);

  /* =====================================================
     FORM CHANGE
     ===================================================== */
  const update = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =====================================================
     SELECT EXISTING ADDRESS
     ===================================================== */
  const selectSavedAddress = (address) => {
    setSelectedAddressId(address.id);
    setSaveAddress(false);

    setForm((prev) => ({
      ...prev,

      name:
        address.name || prev.name,

      phone:
        address.phone || prev.phone,

      address:
        address.address || "",

      city:
        address.city || "",

      state:
        address.state || "",

      pincode:
        address.pincode || "",
    }));
  };

  /* =====================================================
     USE NEW ADDRESS
     ===================================================== */
  const useNewAddress = () => {
    setSelectedAddressId("");
    setSaveAddress(false);

    setForm((prev) => ({
      ...prev,
      address: "",
      city: "",
      state: "",
      pincode: "",
    }));
  };

  /* =====================================================
     SAVE / UPDATE ADDRESS
     ===================================================== */
  const saveCheckoutAddressToProfile = () => {
    const oldAddresses = JSON.parse(
      sessionStorage.getItem("uniforms_addresses") || "[]"
    );

    let updatedAddresses = [...oldAddresses];

    /* Existing selected address -> UPDATE */
    if (selectedAddressId) {
      updatedAddresses = oldAddresses.map((address) =>
        address.id === selectedAddressId
          ? {
              ...address,
              name: form.name,
              phone: form.phone,
              address: form.address,
              city: form.city,
              state: form.state,
              pincode: form.pincode,
            }
          : address
      );
    }

    /* No selected address -> ADD NEW */
    else {
      const newAddress = {
        id: Date.now().toString(),
        name: form.name,
        phone: form.phone,
        address: form.address,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        isDefault: oldAddresses.length === 0,
      };

      updatedAddresses = [
        ...oldAddresses,
        newAddress,
      ];

      setSelectedAddressId(newAddress.id);
    }

    sessionStorage.setItem(
      "uniforms_addresses",
      JSON.stringify(updatedAddresses)
    );

    setSavedAddresses(updatedAddresses);
  };

  /* =====================================================
     SUBMIT ORDER
     ===================================================== */
  const submit = (e) => {
    e.preventDefault();

    if (!cart.length) {
      navigate("/products");
      return;
    }

    /* Save/update profile address only when checked */
    if (saveAddress) {
      saveCheckoutAddressToProfile();
    }

    /* Sync profile contact information */
    const oldProfile = JSON.parse(
      sessionStorage.getItem("uniforms_profile") || "{}"
    );

    sessionStorage.setItem(
      "uniforms_profile",
      JSON.stringify({
        ...oldProfile,
        name: form.name,
        email: form.email,
        phone: form.phone,
      })
    );

    /* Create Order */
    const order = {
      id: `BL${Date.now()
        .toString()
        .slice(-8)}`,

      subtotal,
      shipping,
      total,

      customer: form.name,
      phone: form.phone,
      email: form.email,

      paymentMethod: method,

      address: {
        name: form.name,
        phone: form.phone,
        address: form.address,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
      },

      status: "Order Placed",

      createdAt:
        new Date().toISOString(),

      items: cart.map((item) => ({
        key: item.key,
        id: item.id,
        name: item.name,
        image: item.image,
        size: item.size,
        quantity: item.quantity,
        price: item.price,
      })),
    };

    /* =================================================
       FULL ORDER HISTORY
       ================================================= */
    const oldOrders = JSON.parse(
      sessionStorage.getItem("uniforms_orders") || "[]"
    );

    sessionStorage.setItem(
      "uniforms_orders",
      JSON.stringify([
        order,
        ...oldOrders,
      ])
    );

    /* Last order for Order Success */
    sessionStorage.setItem(
      "uniforms_last_order",
      JSON.stringify(order)
    );

    clearCart();

    navigate("/order-success", {
      state: order,
    });
  };

  /* =====================================================
     EMPTY CART
     ===================================================== */
  if (!cart.length) {
    return (
      <main className="container-site py-24 text-center">
        <h1 className="text-3xl font-black text-[#243346]">
          Your cart is empty
        </h1>
      </main>
    );
  }

  return (
    <main className="bg-[#f7f8fa]">

      <Breadcrumb
        items={[
          {
            label: "Cart",
            to: "/cart",
          },
          {
            label: "Checkout",
          },
        ]}
      />

      <div className="container-site py-7 sm:py-10 lg:py-12">

        {/* =================================================
            PAGE HEADER
            ================================================= */}
        <div className="mb-8">

          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537] sm:text-sm">
            Secure Checkout
          </p>

          <h1 className="mt-2 text-3xl font-black text-[#243346] sm:text-4xl">
            Checkout
          </h1>

          {/* Steps */}
          <div className="mx-auto mt-7 flex w-full max-w-2xl items-start">

            <div className="flex min-w-0 flex-1 flex-col items-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9A537] text-sm font-black text-[#243346] sm:h-10 sm:w-10">
                1
              </div>

              <span className="mt-2 text-[11px] font-bold text-[#243346] sm:text-sm">
                Cart
              </span>
            </div>

            <div className="mt-4 h-px flex-1 bg-[#D9A537]" />

            <div className="flex min-w-0 flex-1 flex-col items-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#243346] text-sm font-black text-white sm:h-10 sm:w-10">
                2
              </div>

              <span className="mt-2 text-[11px] font-bold text-[#243346] sm:text-sm">
                Checkout
              </span>
            </div>

            <div className="mt-4 h-px flex-1 bg-slate-200" />

            <div className="flex min-w-0 flex-1 flex-col items-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-sm font-black text-slate-500 sm:h-10 sm:w-10">
                3
              </div>

              <span className="mt-2 text-[11px] font-bold text-slate-500 sm:text-sm">
                Success
              </span>
            </div>

          </div>
        </div>

        {/* =================================================
            FORM
            ================================================= */}
        <form
          onSubmit={submit}
          className="grid gap-6 lg:grid-cols-[1fr_390px]"
        >

          <div className="space-y-5">

            {/* =================================================
                CONTACT INFORMATION
                ================================================= */}
            <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9A537]/15">
                  <UserRound
                    size={20}
                    className="text-[#D9A537]"
                  />
                </div>

                <div>
                  <h2 className="text-lg font-black text-[#243346] sm:text-xl">
                    Contact Information
                  </h2>

                  <p className="mt-0.5 text-xs text-slate-500">
                    Your saved profile details are filled automatically.
                  </p>
                </div>

              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                    Full Name
                  </label>

                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Enter your full name"
                    className="input-field h-11"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                    Mobile Number
                  </label>

                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={update}
                    placeholder="Enter mobile number"
                    className="input-field h-11"
                  />
                </div>

                <div className="sm:col-span-2">

                  <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                    Email Address
                  </label>

                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    placeholder="Enter email address"
                    className="input-field h-11"
                  />

                </div>

              </div>

            </section>

            {/* =================================================
                DELIVERY ADDRESS
                ================================================= */}
            <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9A537]/15">
                    <MapPin
                      size={20}
                      className="text-[#D9A537]"
                    />
                  </div>

                  <div>
                    <h2 className="text-lg font-black text-[#243346] sm:text-xl">
                      Delivery Address
                    </h2>

                    <p className="mt-0.5 text-xs text-slate-500">
                      Select a saved address or enter a new one.
                    </p>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={useNewAddress}
                  className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#D9A537] sm:text-sm"
                >
                  <Plus size={15} />
                  New Address
                </button>

              </div>

              {/* Saved Addresses */}
              {savedAddresses.length > 0 && (
                <div className="mt-5">

                  <p className="mb-3 text-xs font-bold text-[#243346]">
                    Saved Addresses
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">

                    {savedAddresses.map((address) => (
                      <button
                        key={address.id}
                        type="button"
                        onClick={() =>
                          selectSavedAddress(address)
                        }
                        className={`rounded-xl border p-4 text-left transition ${
                          selectedAddressId === address.id
                            ? "border-[#D9A537] bg-[#D9A537]/10"
                            : "border-slate-200 bg-white hover:border-[#D9A537]"
                        }`}
                      >

                        <div className="flex items-center justify-between gap-2">

                          <p className="text-sm font-black text-[#243346]">
                            {address.name}
                          </p>

                          {address.isDefault && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-600">
                              <Check size={11} />
                              Default
                            </span>
                          )}

                        </div>

                        <p className="mt-2 text-xs leading-5 text-slate-500">
                          {address.address},{" "}
                          {address.city},{" "}
                          {address.state} -{" "}
                          {address.pincode}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {address.phone}
                        </p>

                      </button>
                    ))}

                  </div>
                </div>
              )}

              {/* Address Fields */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                <div className="sm:col-span-2">

                  <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                    House / Street / Area
                  </label>

                  <textarea
                    required
                    name="address"
                    value={form.address}
                    onChange={update}
                    placeholder="House number, street and area"
                    className="input-field min-h-[76px] resize-none"
                  />

                </div>

                <div>

                  <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                    City
                  </label>

                  <input
                    required
                    name="city"
                    value={form.city}
                    onChange={update}
                    placeholder="City"
                    className="input-field h-11"
                  />

                </div>

                <div>

                  <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                    State
                  </label>

                  <input
                    required
                    name="state"
                    value={form.state}
                    onChange={update}
                    placeholder="State"
                    className="input-field h-11"
                  />

                </div>

                <div className="sm:col-span-2">

                  <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                    Pincode
                  </label>

                  <input
                    required
                    inputMode="numeric"
                    name="pincode"
                    value={form.pincode}
                    onChange={update}
                    placeholder="Pincode"
                    className="input-field h-11"
                  />

                </div>

              </div>

              {/* Save / Update Address */}
              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl bg-[#f7f8fa] p-4">

                <input
                  type="checkbox"
                  checked={saveAddress}
                  onChange={(e) =>
                    setSaveAddress(e.target.checked)
                  }
                  className="mt-0.5 h-4 w-4 accent-[#D9A537]"
                />

                <span>

                  <span className="block text-sm font-bold text-[#243346]">
                    {selectedAddressId
                      ? "Save changes to this address"
                      : "Save this address to my profile"}
                  </span>

                  <span className="mt-1 block text-xs leading-5 text-slate-500">
                    {selectedAddressId
                      ? "Your edited address will be updated in your profile."
                      : "This new address will be added to your saved addresses."}
                  </span>

                </span>

              </label>

            </section>

            {/* =================================================
                PAYMENT
                ================================================= */}
            <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9A537]/15">
                  <CreditCard
                    size={20}
                    className="text-[#D9A537]"
                  />
                </div>

                <div>
                  <h2 className="text-lg font-black text-[#243346] sm:text-xl">
                    Payment Method
                  </h2>

                  <p className="mt-0.5 text-xs text-slate-500">
                    Choose your preferred payment method
                  </p>
                </div>

              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">

                <label
                  className={`cursor-pointer rounded-xl border p-4 ${
                    method === "cod"
                      ? "border-[#D9A537] bg-[#D9A537]/10"
                      : "border-slate-200"
                  }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    checked={method === "cod"}
                    onChange={() =>
                      setMethod("cod")
                    }
                    className="mr-2 accent-[#D9A537]"
                  />

                  <span className="text-sm font-bold text-[#243346]">
                    Cash on Delivery
                  </span>

                </label>

                <label
                  className={`cursor-pointer rounded-xl border p-4 ${
                    method === "online"
                      ? "border-[#D9A537] bg-[#D9A537]/10"
                      : "border-slate-200"
                  }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    checked={method === "online"}
                    onChange={() =>
                      setMethod("online")
                    }
                    className="mr-2 accent-[#D9A537]"
                  />

                  <span className="text-sm font-bold text-[#243346]">
                    Online Payment
                  </span>

                </label>

              </div>

            </section>

          </div>

          {/* =================================================
              ORDER SUMMARY
              ================================================= */}
          <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">

            <h2 className="text-xl font-black text-[#243346]">
              Order Summary
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {cart.length}{" "}
              {cart.length === 1 ? "item" : "items"} in your order
            </p>

            <div className="mt-5 space-y-4">

              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-14 shrink-0 rounded-lg object-cover"
                  />

                  <div className="min-w-0 flex-1">

                    <p className="truncate text-sm font-bold text-[#243346]">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Size {item.size} ×{" "}
                      {item.quantity}
                    </p>

                  </div>

                  <b className="text-sm text-[#243346]">
                    ₹{item.price * item.quantity}
                  </b>

                </div>
              ))}

            </div>

            <div className="mt-6 border-t border-slate-200 pt-5">

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Subtotal ({cart.length} items)
                </span>

                <b className="text-[#243346]">
                  ₹{subtotal}
                </b>
              </div>

              <div className="mt-3 flex justify-between text-sm">

                <span className="text-slate-500">
                  Delivery
                </span>

                {shipping ? (
                  <b>₹{shipping}</b>
                ) : (
                  <b className="text-green-600">
                    Free
                  </b>
                )}

              </div>

              <div className="mt-4 border-t border-slate-200 pt-4">

                <div className="flex justify-between">

                  <b className="text-lg text-[#243346]">
                    Total
                  </b>

                  <b className="text-2xl text-[#D9A537]">
                    ₹{total}
                  </b>

                </div>

              </div>

            </div>

            <div className="mt-5 rounded-xl bg-[#f7f8fa] p-4">

              <div className="flex gap-3">

                <CalendarDays
                  size={19}
                  className="text-[#D9A537]"
                />

                <div>
                  <p className="text-sm font-black text-[#243346]">
                    Estimated Delivery
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Expected within 3–5 business days
                  </p>
                </div>

              </div>

            </div>

            <button
              type="submit"
              className="btn-gold mt-5 w-full"
            >
              Place Order
            </button>

            <div className="mt-4 flex gap-2 text-xs text-slate-500">

              <ShieldCheck
                size={16}
                className="shrink-0 text-[#D9A537]"
              />

              Your checkout details are protected.

            </div>

          </aside>

        </form>
      </div>
    </main>
  );
}


// import {
//   CalendarDays,
//   Check,
//   CreditCard,
//   MapPin,
//   ShieldCheck,
//   UserRound,
// } from "lucide-react";
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Breadcrumb from "../components/Breadcrumb";
// import { useCart } from "../context/CartContext";

// export default function Checkout() {
//   const navigate = useNavigate();

//   const {
//     cart,
//     subtotal,
//     shipping,
//     total,
//     clearCart,
//   } = useCart();

//   const [method, setMethod] = useState("cod");

//   const [saveAddress, setSaveAddress] = useState(false);

//   const [selectedAddressId, setSelectedAddressId] =
//     useState("");

//   const [savedAddresses, setSavedAddresses] =
//     useState([]);

//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     address: "",
//     city: "",
//     state: "",
//     pincode: "",
//   });

//   /* =====================================================
//      LOAD PROFILE + DEFAULT ADDRESS
//      ===================================================== */
//   useEffect(() => {
//     const savedProfile = JSON.parse(
//       sessionStorage.getItem("uniforms_profile") || "null"
//     );

//     const addresses = JSON.parse(
//       sessionStorage.getItem("uniforms_addresses") || "[]"
//     );

//     setSavedAddresses(addresses);

//     const defaultAddress =
//       addresses.find(
//         (address) => address.isDefault
//       ) || addresses[0];

//     setForm((prev) => ({
//       ...prev,

//       name:
//         savedProfile?.name ||
//         defaultAddress?.name ||
//         prev.name,

//       phone:
//         savedProfile?.phone ||
//         defaultAddress?.phone ||
//         prev.phone,

//       email:
//         savedProfile?.email ||
//         prev.email,

//       address:
//         defaultAddress?.address || "",

//       city:
//         defaultAddress?.city || "",

//       state:
//         defaultAddress?.state || "",

//       pincode:
//         defaultAddress?.pincode || "",
//     }));

//     if (defaultAddress) {
//       setSelectedAddressId(
//         defaultAddress.id
//       );
//     }
//   }, []);

//   /* =====================================================
//      UPDATE FORM
//      ===================================================== */
//   const update = (e) => {
//     const { name, value } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     /* Manual address edit means selected saved card
//        is no longer guaranteed to match */
//     if (
//       [
//         "address",
//         "city",
//         "state",
//         "pincode",
//       ].includes(name)
//     ) {
//       setSelectedAddressId("");
//     }
//   };

//   /* =====================================================
//      SELECT SAVED ADDRESS
//      ===================================================== */
//   const selectSavedAddress = (address) => {
//     setSelectedAddressId(address.id);

//     setSaveAddress(false);

//     setForm((prev) => ({
//       ...prev,
//       name:
//         address.name || prev.name,

//       phone:
//         address.phone || prev.phone,

//       address:
//         address.address || "",

//       city:
//         address.city || "",

//       state:
//         address.state || "",

//       pincode:
//         address.pincode || "",
//     }));
//   };

//   /* =====================================================
//      SAVE CURRENT CHECKOUT ADDRESS
//      ===================================================== */
//   const saveCheckoutAddressToProfile = () => {
//     const oldAddresses = JSON.parse(
//       sessionStorage.getItem(
//         "uniforms_addresses"
//       ) || "[]"
//     );

//     const duplicate = oldAddresses.some(
//       (item) =>
//         item.address
//           ?.trim()
//           .toLowerCase() ===
//           form.address
//             .trim()
//             .toLowerCase() &&
//         String(item.pincode) ===
//           String(form.pincode)
//     );

//     if (duplicate) {
//       return;
//     }

//     const newAddress = {
//       id: Date.now().toString(),

//       name: form.name,
//       phone: form.phone,

//       address: form.address,
//       city: form.city,
//       state: form.state,
//       pincode: form.pincode,

//       isDefault:
//         oldAddresses.length === 0,
//     };

//     const nextAddresses = [
//       ...oldAddresses,
//       newAddress,
//     ];

//     sessionStorage.setItem(
//       "uniforms_addresses",
//       JSON.stringify(nextAddresses)
//     );

//     setSavedAddresses(nextAddresses);
//   };

//   /* =====================================================
//      PLACE ORDER
//      ===================================================== */
//   const submit = (e) => {
//     e.preventDefault();

//     if (!cart.length) {
//       navigate("/products");
//       return;
//     }

//     /* -----------------------------------------
//        Save checkout address only when checked
//        ----------------------------------------- */
//     if (saveAddress) {
//       saveCheckoutAddressToProfile();
//     }

//     /* -----------------------------------------
//        Keep contact details synced with profile
//        ----------------------------------------- */
//     const oldProfile = JSON.parse(
//       sessionStorage.getItem(
//         "uniforms_profile"
//       ) || "{}"
//     );

//     sessionStorage.setItem(
//       "uniforms_profile",
//       JSON.stringify({
//         ...oldProfile,
//         name: form.name,
//         phone: form.phone,
//         email: form.email,
//       })
//     );

//     /* -----------------------------------------
//        Create complete order object
//        ----------------------------------------- */
//     const order = {
//       id: `BL${Date.now()
//         .toString()
//         .slice(-8)}`,

//       total,
//       subtotal,
//       shipping,

//       customer: form.name,
//       phone: form.phone,
//       email: form.email,

//       paymentMethod: method,

//       address: {
//         name: form.name,
//         phone: form.phone,
//         address: form.address,
//         city: form.city,
//         state: form.state,
//         pincode: form.pincode,
//       },

//       createdAt:
//         new Date().toISOString(),

//       status: "Order Placed",

//       items: cart.map((item) => ({
//         key: item.key,
//         id: item.id,
//         name: item.name,
//         image: item.image,
//         size: item.size,
//         quantity: item.quantity,
//         price: item.price,
//       })),
//     };

//     /* -----------------------------------------
//        Save full order history
//        ----------------------------------------- */
//     const oldOrders = JSON.parse(
//       sessionStorage.getItem(
//         "uniforms_orders"
//       ) || "[]"
//     );

//     sessionStorage.setItem(
//       "uniforms_orders",
//       JSON.stringify([
//         order,
//         ...oldOrders,
//       ])
//     );

//     /* -----------------------------------------
//        Save latest order for success page
//        ----------------------------------------- */
//     sessionStorage.setItem(
//       "uniforms_last_order",
//       JSON.stringify(order)
//     );

//     clearCart();

//     navigate(
//       "/order-success",
//       {
//         state: order,
//       }
//     );
//   };

//   /* =====================================================
//      EMPTY CART
//      ===================================================== */
//   if (!cart.length) {
//     return (
//       <main className="container-site py-24 text-center">

//         <h1 className="text-3xl font-black text-[#243346]">
//           Your cart is empty
//         </h1>

//       </main>
//     );
//   }

//   return (
//     <main className="bg-[#f7f8fa]">

//       {/* =====================================================
//           BREADCRUMB
//           ===================================================== */}
//       <Breadcrumb
//         items={[
//           {
//             label: "Cart",
//             to: "/cart",
//           },
//           {
//             label: "Checkout",
//           },
//         ]}
//       />

//       <div className="container-site py-7 sm:py-10 lg:py-12">

//         {/* ===================================================
//             PAGE HEADER
//             =================================================== */}
//         <div className="mb-8">

//           <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537] sm:text-sm">
//             Secure Checkout
//           </p>

//           <h1 className="mt-2 text-3xl font-black text-[#243346] sm:text-4xl">
//             Checkout
//           </h1>

//           {/* =================================================
//               CHECKOUT STEPS
//               ================================================= */}
//           <div className="mx-auto mt-7 flex w-full max-w-2xl items-start">

//             {/* CART */}
//             <div className="flex min-w-0 flex-1 flex-col items-center">

//               <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9A537] text-sm font-black text-[#243346] sm:h-10 sm:w-10">
//                 1
//               </div>

//               <span className="mt-2 text-center text-[11px] font-bold text-[#243346] sm:text-sm">
//                 Cart
//               </span>

//             </div>

//             <div className="mt-4 h-px flex-1 bg-[#D9A537]" />

//             {/* CHECKOUT */}
//             <div className="flex min-w-0 flex-1 flex-col items-center">

//               <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#243346] text-sm font-black text-white sm:h-10 sm:w-10">
//                 2
//               </div>

//               <span className="mt-2 text-center text-[11px] font-bold text-[#243346] sm:text-sm">
//                 Checkout
//               </span>

//             </div>

//             <div className="mt-4 h-px flex-1 bg-slate-200" />

//             {/* SUCCESS */}
//             <div className="flex min-w-0 flex-1 flex-col items-center">

//               <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-sm font-black text-slate-500 sm:h-10 sm:w-10">
//                 3
//               </div>

//               <span className="mt-2 text-center text-[11px] font-bold text-slate-500 sm:text-sm">
//                 Success
//               </span>

//             </div>

//           </div>
//         </div>

//         {/* ===================================================
//             CHECKOUT FORM
//             =================================================== */}
//         <form
//           onSubmit={submit}
//           className="grid gap-6 lg:grid-cols-[1fr_390px]"
//         >

//           {/* =================================================
//               LEFT SIDE
//               ================================================= */}
//           <div className="space-y-5">

//             {/* =================================================
//                 CONTACT INFORMATION
//                 ================================================= */}
//             <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

//               <div className="flex items-center gap-3">

//                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9A537]/15">
//                   <UserRound
//                     size={20}
//                     className="text-[#D9A537]"
//                   />
//                 </div>

//                 <div>

//                   <h2 className="text-lg font-black text-[#243346] sm:text-xl">
//                     Contact Information
//                   </h2>

//                   <p className="mt-0.5 text-xs text-slate-500">
//                     Your profile details are filled automatically.
//                   </p>

//                 </div>

//               </div>

//               <div className="mt-5 grid gap-4 sm:grid-cols-2">

//                 {/* Name */}
//                 <div>

//                   <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                     Full Name
//                   </label>

//                   <input
//                     required
//                     name="name"
//                     value={form.name}
//                     onChange={update}
//                     placeholder="Enter your full name"
//                     className="input-field h-11"
//                   />

//                 </div>

//                 {/* Phone */}
//                 <div>

//                   <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                     Mobile Number
//                   </label>

//                   <input
//                     required
//                     type="tel"
//                     name="phone"
//                     value={form.phone}
//                     onChange={update}
//                     placeholder="Enter mobile number"
//                     className="input-field h-11"
//                   />

//                 </div>

//                 {/* Email */}
//                 <div className="sm:col-span-2">

//                   <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                     Email Address
//                   </label>

//                   <input
//                     required
//                     type="email"
//                     name="email"
//                     value={form.email}
//                     onChange={update}
//                     placeholder="Enter email address"
//                     className="input-field h-11"
//                   />

//                 </div>

//               </div>

//             </section>

//             {/* =================================================
//                 DELIVERY ADDRESS
//                 ================================================= */}
//             <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

//               <div className="flex items-center gap-3">

//                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9A537]/15">
//                   <MapPin
//                     size={20}
//                     className="text-[#D9A537]"
//                   />
//                 </div>

//                 <div>

//                   <h2 className="text-lg font-black text-[#243346] sm:text-xl">
//                     Delivery Address
//                   </h2>

//                   <p className="mt-0.5 text-xs text-slate-500">
//                     Your default saved address is selected automatically.
//                   </p>

//                 </div>

//               </div>

//               {/* =================================================
//                   SAVED ADDRESSES
//                   ================================================= */}
//               {savedAddresses.length > 0 && (
//                 <div className="mt-5">

//                   <p className="mb-3 text-xs font-bold text-[#243346]">
//                     Saved Addresses
//                   </p>

//                   <div className="grid gap-3 sm:grid-cols-2">

//                     {savedAddresses.map(
//                       (address) => (
//                         <button
//                           key={address.id}
//                           type="button"
//                           onClick={() =>
//                             selectSavedAddress(
//                               address
//                             )
//                           }
//                           className={`rounded-xl border p-4 text-left transition ${
//                             selectedAddressId ===
//                             address.id
//                               ? "border-[#D9A537] bg-[#D9A537]/10"
//                               : "border-slate-200 bg-white hover:border-[#D9A537]/60"
//                           }`}
//                         >

//                           <div className="flex items-center justify-between gap-2">

//                             <p className="text-sm font-black text-[#243346]">
//                               {address.name}
//                             </p>

//                             {address.isDefault && (
//                               <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-600">
//                                 <Check size={11} />
//                                 DEFAULT
//                               </span>
//                             )}

//                           </div>

//                           <p className="mt-2 text-xs leading-5 text-slate-500">
//                             {address.address},{" "}
//                             {address.city},{" "}
//                             {address.state} -{" "}
//                             {address.pincode}
//                           </p>

//                           <p className="mt-1 text-xs text-slate-500">
//                             {address.phone}
//                           </p>

//                         </button>
//                       )
//                     )}

//                   </div>

//                 </div>
//               )}

//               {/* =================================================
//                   ADDRESS FORM
//                   ================================================= */}
//               <div className="mt-5 grid gap-4 sm:grid-cols-2">

//                 {/* Address */}
//                 <div className="sm:col-span-2">

//                   <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                     House / Street / Area
//                   </label>

//                   <textarea
//                     required
//                     name="address"
//                     value={form.address}
//                     onChange={update}
//                     placeholder="Enter house number, street and area"
//                     className="input-field min-h-[76px] resize-none"
//                   />

//                 </div>

//                 {/* City */}
//                 <div>

//                   <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                     City
//                   </label>

//                   <input
//                     required
//                     name="city"
//                     value={form.city}
//                     onChange={update}
//                     placeholder="Enter city"
//                     className="input-field h-11"
//                   />

//                 </div>

//                 {/* State */}
//                 <div>

//                   <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                     State
//                   </label>

//                   <input
//                     required
//                     name="state"
//                     value={form.state}
//                     onChange={update}
//                     placeholder="Enter state"
//                     className="input-field h-11"
//                   />

//                 </div>

//                 {/* Pincode */}
//                 <div className="sm:col-span-2">

//                   <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                     Pincode
//                   </label>

//                   <input
//                     required
//                     inputMode="numeric"
//                     name="pincode"
//                     value={form.pincode}
//                     onChange={update}
//                     placeholder="Enter pincode"
//                     className="input-field h-11"
//                   />

//                 </div>

//               </div>

//               {/* =================================================
//                   SAVE ADDRESS CHECKBOX
//                   ================================================= */}
//               <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl bg-[#f7f8fa] p-4">

//                 <input
//                   type="checkbox"
//                   checked={saveAddress}
//                   onChange={(e) =>
//                     setSaveAddress(
//                       e.target.checked
//                     )
//                   }
//                   className="mt-0.5 h-4 w-4 shrink-0 accent-[#D9A537]"
//                 />

//                 <span>

//                   <span className="block text-sm font-bold text-[#243346]">
//                     Save this address to my profile
//                   </span>

//                   <span className="mt-1 block text-xs leading-5 text-slate-500">
//                     Select this option if you want to use this address for future orders.
//                   </span>

//                 </span>

//               </label>

//             </section>

//             {/* =================================================
//                 PAYMENT METHOD
//                 ================================================= */}
//             <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

//               <div className="flex items-center gap-3">

//                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9A537]/15">
//                   <CreditCard
//                     size={20}
//                     className="text-[#D9A537]"
//                   />
//                 </div>

//                 <div>

//                   <h2 className="text-lg font-black text-[#243346] sm:text-xl">
//                     Payment Method
//                   </h2>

//                   <p className="mt-0.5 text-xs text-slate-500">
//                     Choose your preferred payment method
//                   </p>

//                 </div>

//               </div>

//               <div className="mt-5 grid gap-3 sm:grid-cols-2">

//                 {/* COD */}
//                 <label
//                   className={`cursor-pointer rounded-xl border p-4 transition ${
//                     method === "cod"
//                       ? "border-[#D9A537] bg-[#D9A537]/10"
//                       : "border-slate-200 bg-white"
//                   }`}
//                 >

//                   <div className="flex items-center gap-3">

//                     <input
//                       type="radio"
//                       name="payment"
//                       checked={
//                         method === "cod"
//                       }
//                       onChange={() =>
//                         setMethod("cod")
//                       }
//                       className="accent-[#D9A537]"
//                     />

//                     <div>

//                       <p className="text-sm font-bold text-[#243346]">
//                         Cash on Delivery
//                       </p>

//                       <p className="mt-0.5 text-xs text-slate-500">
//                         Pay when your order arrives
//                       </p>

//                     </div>

//                   </div>

//                 </label>

//                 {/* Online */}
//                 <label
//                   className={`cursor-pointer rounded-xl border p-4 transition ${
//                     method === "online"
//                       ? "border-[#D9A537] bg-[#D9A537]/10"
//                       : "border-slate-200 bg-white"
//                   }`}
//                 >

//                   <div className="flex items-center gap-3">

//                     <input
//                       type="radio"
//                       name="payment"
//                       checked={
//                         method === "online"
//                       }
//                       onChange={() =>
//                         setMethod("online")
//                       }
//                       className="accent-[#D9A537]"
//                     />

//                     <div>

//                       <p className="text-sm font-bold text-[#243346]">
//                         Online Payment
//                       </p>

//                       <p className="mt-0.5 text-xs text-slate-500">
//                         Pay securely online
//                       </p>

//                     </div>

//                   </div>

//                 </label>

//               </div>

//             </section>

//           </div>

//           {/* =================================================
//               ORDER SUMMARY
//               ================================================= */}
//           <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">

//             <h2 className="text-xl font-black text-[#243346]">
//               Order Summary
//             </h2>

//             <p className="mt-1 text-xs text-slate-500">
//               {cart.length}{" "}
//               {cart.length === 1
//                 ? "item"
//                 : "items"}{" "}
//               in your order
//             </p>

//             {/* PRODUCTS */}
//             <div className="mt-5 space-y-4">

//               {cart.map((item) => (
//                 <div
//                   key={item.key}
//                   className="flex gap-3"
//                 >

//                   <img
//                     src={item.image}
//                     alt={item.name}
//                     className="h-16 w-14 shrink-0 rounded-lg object-cover"
//                   />

//                   <div className="min-w-0 flex-1">

//                     <p className="truncate text-sm font-bold text-[#243346]">
//                       {item.name}
//                     </p>

//                     <p className="mt-1 text-xs text-slate-500">
//                       Size {item.size} ×{" "}
//                       {item.quantity}
//                     </p>

//                   </div>

//                   <b className="shrink-0 text-sm text-[#243346]">
//                     ₹
//                     {item.price *
//                       item.quantity}
//                   </b>

//                 </div>
//               ))}

//             </div>

//             {/* TOTALS */}
//             <div className="mt-6 border-t border-slate-200 pt-5">

//               <div className="flex items-center justify-between text-sm">

//                 <span className="text-slate-500">
//                   Subtotal (
//                   {cart.length}{" "}
//                   {cart.length === 1
//                     ? "item"
//                     : "items"}
//                   )
//                 </span>

//                 <b className="text-[#243346]">
//                   ₹{subtotal}
//                 </b>

//               </div>

//               <div className="mt-3 flex items-center justify-between text-sm">

//                 <span className="text-slate-500">
//                   Delivery
//                 </span>

//                 {shipping ? (
//                   <b className="text-[#243346]">
//                     ₹{shipping}
//                   </b>
//                 ) : (
//                   <b className="font-bold text-green-600">
//                     Free
//                   </b>
//                 )}

//               </div>

//               <div className="mt-4 border-t border-slate-200 pt-4">

//                 <div className="flex items-center justify-between">

//                   <span className="text-lg font-black text-[#243346]">
//                     Total
//                   </span>

//                   <b className="text-2xl font-black text-[#D9A537]">
//                     ₹{total}
//                   </b>

//                 </div>

//               </div>

//             </div>

//             {/* DELIVERY */}
//             <div className="mt-5 rounded-xl bg-[#f7f8fa] p-4">

//               <div className="flex items-start gap-3">

//                 <CalendarDays
//                   size={19}
//                   className="mt-0.5 shrink-0 text-[#D9A537]"
//                 />

//                 <div>

//                   <p className="text-sm font-black text-[#243346]">
//                     Estimated Delivery
//                   </p>

//                   <p className="mt-1 text-xs leading-5 text-slate-500">
//                     Expected within 3–5 business days
//                   </p>

//                 </div>

//               </div>

//             </div>

//             {/* PLACE ORDER */}
//             <button
//               type="submit"
//               className="btn-gold mt-5 w-full"
//             >
//               Place Order
//             </button>

//             {/* SECURITY */}
//             <div className="mt-4 flex gap-2 text-xs leading-5 text-slate-500">

//               <ShieldCheck
//                 size={16}
//                 className="mt-0.5 shrink-0 text-[#D9A537]"
//               />

//               <span>
//                 Your checkout details are protected and securely processed.
//               </span>

//             </div>

//           </aside>

//         </form>
//       </div>
//     </main>
//   );
// }