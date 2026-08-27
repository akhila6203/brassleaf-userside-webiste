import {
  Camera,
  Check,
  Edit3,
  Home,
  LogOut,
  MapPin,
  PackageCheck,
  Pencil,
  Plus,
  ShoppingBag,
  Trash2,
  User,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Breadcrumb from "../components/Breadcrumb";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const emptyAddress = {
  id: "",
  name: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  isDefault: false,
};

export default function Profile({ onLogin }) {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  const [activeTab, setActiveTab] = useState("overview");

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    photo: "",
  });

  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
    phone: "",
    photo: "",
  });

  const [editProfile, setEditProfile] = useState(false);

  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);

  const [addressFormOpen, setAddressFormOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);

  const [addressForm, setAddressForm] = useState(emptyAddress);

  /* =====================================================
     LOAD PROFILE
     ===================================================== */
  useEffect(() => {
    if (!user) return;

    const savedProfile = JSON.parse(
      sessionStorage.getItem("uniforms_profile") || "null"
    );

    const currentProfile = {
      name: savedProfile?.name || user.name || "",
      email: savedProfile?.email || user.email || "",
      phone: savedProfile?.phone || user.phone || "",
      photo: savedProfile?.photo || "",
    };

    setProfile(currentProfile);
    setProfileForm(currentProfile);
  }, [user]);

  /* =====================================================
     LOAD ADDRESSES
     ===================================================== */
  const loadAddresses = () => {
    const savedAddresses = JSON.parse(
      sessionStorage.getItem("uniforms_addresses") || "[]"
    );

    setAddresses(savedAddresses);
  };

  useEffect(() => {
    loadAddresses();
  }, [activeTab]);

  /* =====================================================
     LOAD ORDERS
     ===================================================== */
  const loadOrders = () => {
    const savedOrders = JSON.parse(
      sessionStorage.getItem("uniforms_orders") || "[]"
    );

    if (savedOrders.length > 0) {
      setOrders(savedOrders);
      return;
    }

    const lastOrder = JSON.parse(
      sessionStorage.getItem("uniforms_last_order") || "null"
    );

    setOrders(lastOrder ? [lastOrder] : []);
  };

  useEffect(() => {
    loadOrders();
  }, [activeTab]);

  /* =====================================================
     PROFILE PHOTO
     ===================================================== */
  const changePhoto = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setProfileForm((prev) => ({
        ...prev,
        photo: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  /* =====================================================
     SAVE PROFILE
     ===================================================== */
  const saveProfile = () => {
    const updatedProfile = {
      name: profileForm.name.trim(),
      email: profileForm.email.trim(),
      phone: profileForm.phone.trim(),
      photo: profileForm.photo,
    };

    if (!updatedProfile.name || !updatedProfile.email) {
      return;
    }

    setProfile(updatedProfile);

    sessionStorage.setItem(
      "uniforms_profile",
      JSON.stringify(updatedProfile)
    );

    setEditProfile(false);
  };

  const cancelProfileEdit = () => {
    setProfileForm(profile);
    setEditProfile(false);
  };

  /* =====================================================
     ADD ADDRESS
     ===================================================== */
  const openAddAddress = () => {
    setEditingAddressId(null);

    setAddressForm({
      ...emptyAddress,
      id: Date.now().toString(),
      name: profile.name,
      phone: profile.phone,
      isDefault: addresses.length === 0,
    });

    setAddressFormOpen(true);
  };

  /* =====================================================
     EDIT ADDRESS
     ===================================================== */
  const openEditAddress = (address) => {
    setEditingAddressId(address.id);
    setAddressForm(address);
    setAddressFormOpen(true);
  };

  const updateAddress = (e) => {
    const { name, value } = e.target;

    setAddressForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =====================================================
     SAVE ADDRESS
     ===================================================== */
  const saveAddress = (e) => {
    e.preventDefault();

    let updatedAddresses;

    if (editingAddressId) {
      updatedAddresses = addresses.map((address) =>
        address.id === editingAddressId
          ? {
              ...addressForm,
              id: editingAddressId,
            }
          : address
      );
    } else {
      updatedAddresses = [
        ...addresses,
        {
          ...addressForm,
          id: addressForm.id || Date.now().toString(),
        },
      ];
    }

    const targetId = editingAddressId || addressForm.id;

    if (addressForm.isDefault || updatedAddresses.length === 1) {
      updatedAddresses = updatedAddresses.map((address) => ({
        ...address,
        isDefault: address.id === targetId,
      }));
    }

    setAddresses(updatedAddresses);

    sessionStorage.setItem(
      "uniforms_addresses",
      JSON.stringify(updatedAddresses)
    );

    setAddressFormOpen(false);
    setEditingAddressId(null);
    setAddressForm(emptyAddress);
  };

  /* =====================================================
     DELETE ADDRESS
     ===================================================== */
  const deleteAddress = (id) => {
    const deletedAddress = addresses.find(
      (address) => address.id === id
    );

    let updatedAddresses = addresses.filter(
      (address) => address.id !== id
    );

    if (
      deletedAddress?.isDefault &&
      updatedAddresses.length > 0
    ) {
      updatedAddresses = updatedAddresses.map(
        (address, index) => ({
          ...address,
          isDefault: index === 0,
        })
      );
    }

    setAddresses(updatedAddresses);

    sessionStorage.setItem(
      "uniforms_addresses",
      JSON.stringify(updatedAddresses)
    );
  };

  /* =====================================================
     SET DEFAULT ADDRESS
     ===================================================== */
  const setDefaultAddress = (id) => {
    const updatedAddresses = addresses.map((address) => ({
      ...address,
      isDefault: address.id === id,
    }));

    setAddresses(updatedAddresses);

    sessionStorage.setItem(
      "uniforms_addresses",
      JSON.stringify(updatedAddresses)
    );
  };

  /* =====================================================
     STATUS STYLE
     ===================================================== */
  const statusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-50 text-green-600";

      case "Out for Delivery":
        return "bg-blue-50 text-blue-600";

      case "Shipped":
        return "bg-sky-50 text-sky-600";

      case "Packed":
        return "bg-purple-50 text-purple-600";

      case "Processing":
        return "bg-orange-50 text-orange-600";

      default:
        return "bg-[#D9A537]/15 text-[#9A6F10]";
    }
  };

  /* =====================================================
     LOGIN REQUIRED
     ===================================================== */
  if (!user) {
    return (
      <>
        <Breadcrumb items={[{ label: "My Account" }]} />

        <main className="grid min-h-[60vh] place-items-center bg-[#f7f8fa] px-5">
          <div className="max-w-md text-center">

            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#D9A537]/15">
              <User
                size={40}
                className="text-[#D9A537]"
              />
            </div>

            <h1 className="mt-5 text-3xl font-black text-[#243346]">
              Welcome to My Account
            </h1>

            <p className="mt-3 leading-7 text-slate-500">
              Login to manage your profile, orders and delivery addresses.
            </p>

            <button
              type="button"
              onClick={onLogin}
              className="btn-gold mt-6"
            >
              Login / Register
            </button>

          </div>
        </main>
      </>
    );
  }

  const defaultAddress =
    addresses.find((address) => address.isDefault) ||
    addresses[0];

  return (
    <main className="bg-[#f7f8fa]">

      <Breadcrumb items={[{ label: "My Account" }]} />

      <div className="container-site py-8 sm:py-10 lg:py-12">

        {/* ===================================================
            HEADING
            =================================================== */}
        <div className="mb-7">

          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537] sm:text-sm">
            My Account
          </p>

          <h1 className="mt-2 text-3xl font-black text-[#243346] sm:text-4xl">
            My Profile
          </h1>

        </div>

        <div className="grid gap-6 lg:grid-cols-[310px_1fr]">

          {/* =================================================
              LEFT PROFILE
              ================================================= */}
          <aside className="h-fit overflow-hidden rounded-2xl bg-white shadow-sm lg:sticky lg:top-24">

            {/* Profile Header */}
            <div className="bg-[#243346] p-5">

              <div className="flex items-center gap-4 text-white">

                {/* Photo */}
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    className="h-20 w-20 shrink-0 rounded-full border-2 border-[#D9A537] object-cover"
                  />
                ) : (
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-[#D9A537] text-[#243346]">
                    <User size={30} />
                  </div>
                )}

                {/* Details */}
                <div className="min-w-0 flex-1">

                  <div className="flex items-start justify-between gap-2">

                    <h2 className="truncate text-lg font-black">
                      {profile.name}
                    </h2>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileForm(profile);
                        setEditProfile(true);
                      }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 transition hover:border-[#D9A537] hover:text-[#D9A537]"
                    >
                      <Pencil size={14} />
                    </button>

                  </div>

                  <p className="mt-1 truncate text-xs text-slate-300">
                    {profile.email}
                  </p>

                  <p className="mt-1 text-xs text-slate-300">
                    {profile.phone || "Add mobile number"}
                  </p>

                </div>

              </div>

            </div>

            {/* Navigation */}
            <nav className="flex gap-2 overflow-x-auto p-3 lg:block lg:space-y-1">

              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`flex min-w-max items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition lg:w-full ${
                  activeTab === "overview"
                    ? "bg-[#D9A537]/15 text-[#243346]"
                    : "text-slate-600 hover:bg-[#f7f8fa]"
                }`}
              >
                <Home size={18} />
                Overview
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("orders")}
                className={`flex min-w-max items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition lg:w-full ${
                  activeTab === "orders"
                    ? "bg-[#D9A537]/15 text-[#243346]"
                    : "text-slate-600 hover:bg-[#f7f8fa]"
                }`}
              >
                <ShoppingBag size={18} />
                My Orders
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("addresses")}
                className={`flex min-w-max items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition lg:w-full ${
                  activeTab === "addresses"
                    ? "bg-[#D9A537]/15 text-[#243346]"
                    : "text-slate-600 hover:bg-[#f7f8fa]"
                }`}
              >
                <MapPin size={18} />
                Addresses
              </button>

            </nav>

            <div className="border-t border-slate-100 p-3">

              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-red-50 hover:text-red-600"
              >
                <LogOut size={17} />
                Logout
              </button>

            </div>

          </aside>

          {/* =================================================
              RIGHT CONTENT
              ================================================= */}
          <section>

            {/* =================================================
                OVERVIEW
                ================================================= */}
            {activeTab === "overview" && (
              <div className="space-y-5">

                {/* Overview card */}
                <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

                  <div className="flex items-start justify-between gap-4">

                    <div>

                      <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                        Overview
                      </p>

                      <h2 className="mt-2 text-2xl font-black text-[#243346] sm:text-3xl">
                        Hello, {profile.name}
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        Manage your account, order history and delivery
                        addresses.
                      </p>

                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileForm(profile);
                        setEditProfile(true);
                      }}
                      className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-[#243346] transition hover:border-[#D9A537] hover:text-[#D9A537]"
                    >
                      <Edit3 size={16} />

                      <span className="hidden sm:inline">
                        Edit Profile
                      </span>
                    </button>

                  </div>

                  {/* Counts */}
                  <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">

                    <div className="rounded-2xl bg-[#f7f8fa] p-4 sm:p-5">

                      <ShoppingBag className="text-[#D9A537]" />

                      <p className="mt-4 text-xs text-slate-500 sm:text-sm">
                        Cart Items
                      </p>

                      <p className="mt-1 text-2xl font-black text-[#243346]">
                        {cartCount}
                      </p>

                    </div>

                    <div className="rounded-2xl bg-[#f7f8fa] p-4 sm:p-5">

                      <PackageCheck className="text-[#D9A537]" />

                      <p className="mt-4 text-xs text-slate-500 sm:text-sm">
                        Orders
                      </p>

                      <p className="mt-1 text-2xl font-black text-[#243346]">
                        {orders.length}
                      </p>

                    </div>

                    <div className="col-span-2 rounded-2xl bg-[#f7f8fa] p-4 sm:col-span-1 sm:p-5">

                      <MapPin className="text-[#D9A537]" />

                      <p className="mt-4 text-xs text-slate-500 sm:text-sm">
                        Saved Addresses
                      </p>

                      <p className="mt-1 text-2xl font-black text-[#243346]">
                        {addresses.length}
                      </p>

                    </div>

                  </div>

                </div>

                {/* =================================================
                    DEFAULT ADDRESS
                    ================================================= */}
                <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

                  <div className="flex items-center justify-between gap-3">

                    <div>

                      <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                        Delivery
                      </p>

                      <h3 className="mt-2 text-xl font-black text-[#243346]">
                        Default Address
                      </h3>

                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab("addresses")}
                      className="text-sm font-bold text-[#D9A537]"
                    >
                      Manage
                    </button>

                  </div>

                  {defaultAddress ? (
                    <div className="mt-5 rounded-2xl border border-[#D9A537]/30 bg-[#D9A537]/5 p-4 sm:p-5">

                      <div className="flex flex-wrap items-center gap-2">

                        <MapPin
                          size={18}
                          className="text-[#D9A537]"
                        />

                        <p className="font-black text-[#243346]">
                          {defaultAddress.name}
                        </p>

                        <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-600">
                          <Check size={11} />
                          DEFAULT
                        </span>

                      </div>

                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {defaultAddress.address}
                        <br />
                        {defaultAddress.city},{" "}
                        {defaultAddress.state} -{" "}
                        {defaultAddress.pincode}
                      </p>

                      <p className="mt-2 text-sm font-semibold text-slate-500">
                        {defaultAddress.phone}
                      </p>

                    </div>
                  ) : (
                    <div className="mt-5 rounded-2xl bg-[#f7f8fa] p-6 text-center">

                      <MapPin
                        size={32}
                        className="mx-auto text-[#D9A537]"
                      />

                      <p className="mt-3 text-sm font-bold text-[#243346]">
                        No default address
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab("addresses");
                          openAddAddress();
                        }}
                        className="mt-3 text-sm font-bold text-[#D9A537]"
                      >
                        Add Address
                      </button>

                    </div>
                  )}

                </div>

              </div>
            )}

            {/* =================================================
                MY ORDERS
                ================================================= */}
            {activeTab === "orders" && (
              <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

                <div>

                  <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                    History
                  </p>

                  <h2 className="mt-2 text-2xl font-black text-[#243346]">
                    My Orders
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    View your recent and previous orders.
                  </p>

                </div>

                {orders.length > 0 ? (
                  <div className="mt-6 space-y-4">

                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="overflow-hidden rounded-2xl border border-slate-200"
                      >

                        {/* Order Header */}
                        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#f7f8fa] px-4 py-4 sm:px-5">

                          <div>

                            <p className="text-xs text-slate-500">
                              Order ID
                            </p>

                            <p className="mt-1 text-sm font-black text-[#243346]">
                              {order.id}
                            </p>

                          </div>

                          <div>

                            <p className="text-xs text-slate-500">
                              Status
                            </p>

                            <span
                              className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${statusClass(
                                order.status || "Order Placed"
                              )}`}
                            >
                              {order.status || "Order Placed"}
                            </span>

                          </div>

                          <div className="text-right">

                            <p className="text-xs text-slate-500">
                              Total
                            </p>

                            <p className="mt-1 font-black text-[#D9A537]">
                              ₹{order.total || 0}
                            </p>

                          </div>

                        </div>

                        {/* Products */}
                        <div className="divide-y divide-slate-100">

                          {order.items?.map((item, index) => (
                            <div
                              key={
                                item.key ||
                                `${item.id}-${index}`
                              }
                              className="flex items-center gap-3 p-4 sm:gap-4 sm:p-5"
                            >

                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-20 w-16 shrink-0 rounded-xl bg-slate-100 object-cover sm:h-24 sm:w-20"
                              />

                              <div className="min-w-0 flex-1">

                                <p className="line-clamp-2 text-sm font-black text-[#243346] sm:text-base">
                                  {item.name}
                                </p>

                                <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                                  Size:{" "}
                                  <b className="text-[#243346]">
                                    {item.size}
                                  </b>
                                </p>

                              </div>

                            </div>
                          ))}

                        </div>

                        {/* Track Order */}
                        <div className="border-t border-slate-100 px-4 py-3 sm:px-5">

                          <Link
                            to={`/order-tracking/${order.id}`}
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#243346] transition hover:text-[#D9A537]"
                          >
                            <PackageCheck size={16} />
                            Track Order
                          </Link>

                        </div>

                      </div>
                    ))}

                  </div>
                ) : (
                  <div className="mt-7 rounded-2xl bg-[#f7f8fa] p-8 text-center">

                    <ShoppingBag
                      size={38}
                      className="mx-auto text-[#D9A537]"
                    />

                    <h3 className="mt-4 text-lg font-black text-[#243346]">
                      No orders yet
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Your placed orders will appear here.
                    </p>

                  </div>
                )}

              </div>
            )}

            {/* =================================================
                ADDRESSES
                ================================================= */}
            {activeTab === "addresses" && (
              <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

                <div className="flex items-center justify-between gap-4">

                  <div>

                    <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                      Addresses
                    </p>

                    <h2 className="mt-2 text-2xl font-black text-[#243346]">
                      Saved Addresses
                    </h2>

                  </div>

                  <button
                    type="button"
                    onClick={openAddAddress}
                    className="btn-gold shrink-0 px-3 text-sm sm:px-5"
                  >
                    <Plus size={17} />
                    <span className="hidden sm:inline">
                      Add Address
                    </span>
                    <span className="sm:hidden">
                      Add
                    </span>
                  </button>

                </div>

                {addresses.length > 0 ? (
                  <div className="mt-6 grid gap-4 md:grid-cols-2">

                    {addresses.map((address) => (
                      <div
                        key={address.id}
                        className={`relative rounded-2xl border p-5 ${
                          address.isDefault
                            ? "border-[#D9A537] bg-[#D9A537]/5"
                            : "border-slate-200 bg-white"
                        }`}
                      >

                        {/* Edit / Delete */}
                        <div className="absolute right-3 top-3 flex gap-1">

                          <button
                            type="button"
                            onClick={() =>
                              openEditAddress(address)
                            }
                            className="grid h-8 w-8 place-items-center rounded-full text-slate-400 transition hover:bg-[#f7f8fa] hover:text-[#D9A537]"
                          >
                            <Pencil size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              deleteAddress(address.id)
                            }
                            className="grid h-8 w-8 place-items-center rounded-full text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                          >
                            <Trash2 size={15} />
                          </button>

                        </div>

                        <div className="flex items-center gap-2 pr-20">

                          <MapPin
                            size={18}
                            className="shrink-0 text-[#D9A537]"
                          />

                          <h3 className="font-black text-[#243346]">
                            {address.name}
                          </h3>

                        </div>

                        {address.isDefault && (
                          <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-600">
                            <Check size={12} />
                            Default Address
                          </span>
                        )}

                        <p className="mt-4 text-sm leading-6 text-slate-600">
                          {address.address}
                          <br />
                          {address.city},{" "}
                          {address.state} -{" "}
                          {address.pincode}
                        </p>

                        <p className="mt-3 text-sm font-semibold text-slate-500">
                          {address.phone}
                        </p>

                        {!address.isDefault && (
                          <button
                            type="button"
                            onClick={() =>
                              setDefaultAddress(address.id)
                            }
                            className="mt-5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-[#243346] transition hover:border-[#D9A537] hover:text-[#D9A537]"
                          >
                            Set as Default
                          </button>
                        )}

                      </div>
                    ))}

                  </div>
                ) : (
                  <div className="mt-7 rounded-2xl bg-[#f7f8fa] p-8 text-center">

                    <MapPin
                      size={38}
                      className="mx-auto text-[#D9A537]"
                    />

                    <h3 className="mt-4 text-lg font-black text-[#243346]">
                      No addresses saved
                    </h3>

                    <button
                      type="button"
                      onClick={openAddAddress}
                      className="btn-gold mt-5"
                    >
                      <Plus size={17} />
                      Add Address
                    </button>

                  </div>
                )}

              </div>
            )}

          </section>

        </div>
      </div>

      {/* =====================================================
          EDIT PROFILE MODAL
          ===================================================== */}
      {editProfile && (
        <div className="fixed inset-0 z-[300] grid place-items-center overflow-y-auto bg-black/40 p-4">

          <div className="my-5 w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6">

            <div className="flex items-center justify-between">

              <h2 className="text-xl font-black text-[#243346]">
                Edit Profile
              </h2>

              <button
                type="button"
                onClick={cancelProfileEdit}
                className="grid h-9 w-9 place-items-center rounded-full hover:bg-[#f7f8fa]"
              >
                <X size={19} />
              </button>

            </div>

            {/* Photo */}
            <div className="mt-6 flex justify-center">

              <label className="relative cursor-pointer">

                {profileForm.photo ? (
                  <img
                    src={profileForm.photo}
                    alt="Profile"
                    className="h-24 w-24 rounded-full border-2 border-[#D9A537] object-cover"
                  />
                ) : (
                  <div className="grid h-24 w-24 place-items-center rounded-full bg-[#f7f8fa] text-[#D9A537]">
                    <User size={36} />
                  </div>
                )}

                <span className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full bg-[#D9A537] text-[#243346]">
                  <Camera size={15} />
                </span>

                <input
                  type="file"
                  accept="image/*"
                  onChange={changePhoto}
                  className="hidden"
                />

              </label>

            </div>

            <div className="mt-6 space-y-4">

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                  Full Name
                </label>

                <input
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  className="input-field h-11"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                  Email Address
                </label>

                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  className="input-field h-11"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  className="input-field h-11"
                />
              </div>

            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={cancelProfileEdit}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#243346]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveProfile}
                className="btn-gold justify-center"
              >
                Save Changes
              </button>

            </div>

          </div>
        </div>
      )}

      {/* =====================================================
          ADDRESS MODAL
          ===================================================== */}
      {addressFormOpen && (
        <div className="fixed inset-0 z-[300] grid place-items-center overflow-y-auto bg-black/40 p-4">

          <form
            onSubmit={saveAddress}
            className="my-5 w-full max-w-xl rounded-2xl bg-white p-5 shadow-xl sm:p-6"
          >

            <div className="flex items-center justify-between">

              <h2 className="text-xl font-black text-[#243346]">
                {editingAddressId
                  ? "Edit Address"
                  : "Add Address"}
              </h2>

              <button
                type="button"
                onClick={() =>
                  setAddressFormOpen(false)
                }
              >
                <X size={20} />
              </button>

            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                  Full Name
                </label>

                <input
                  required
                  name="name"
                  value={addressForm.name}
                  onChange={updateAddress}
                  className="input-field h-11"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                  Mobile Number
                </label>

                <input
                  required
                  name="phone"
                  value={addressForm.phone}
                  onChange={updateAddress}
                  className="input-field h-11"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold text-[#243346]">
                  House / Street / Area
                </label>

                <textarea
                  required
                  name="address"
                  value={addressForm.address}
                  onChange={updateAddress}
                  className="input-field min-h-[80px] resize-none"
                />
              </div>

              <input
                required
                name="city"
                value={addressForm.city}
                onChange={updateAddress}
                placeholder="City"
                className="input-field h-11"
              />

              <input
                required
                name="state"
                value={addressForm.state}
                onChange={updateAddress}
                placeholder="State"
                className="input-field h-11"
              />

              <input
                required
                name="pincode"
                value={addressForm.pincode}
                onChange={updateAddress}
                placeholder="Pincode"
                className="input-field h-11 sm:col-span-2"
              />

            </div>

            <label className="mt-5 flex items-center gap-3">

              <input
                type="checkbox"
                checked={addressForm.isDefault}
                onChange={(e) =>
                  setAddressForm((prev) => ({
                    ...prev,
                    isDefault: e.target.checked,
                  }))
                }
                className="h-4 w-4 accent-[#D9A537]"
              />

              <span className="text-sm font-bold text-[#243346]">
                Set as default address
              </span>

            </label>

            <div className="mt-6 grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() =>
                  setAddressFormOpen(false)
                }
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#243346]"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn-gold justify-center"
              >
                {editingAddressId
                  ? "Update Address"
                  : "Save Address"}
              </button>

            </div>

          </form>
        </div>
      )}

    </main>
  );
}


// import {
//   Camera,
//   Check,
//   Edit3,
//   Home,
//   LogOut,
//   MapPin,
//   PackageCheck,
//   Pencil,
//   Plus,
//   ShoppingBag,
//   Trash2,
//   User,
//   X,
// } from "lucide-react";
// import { useEffect, useState } from "react";
// import Breadcrumb from "../components/Breadcrumb";
// import { useAuth } from "../context/AuthContext";
// import { useCart } from "../context/CartContext";

// const emptyAddress = {
//   id: "",
//   name: "",
//   phone: "",
//   address: "",
//   city: "",
//   state: "",
//   pincode: "",
//   isDefault: false,
// };

// export default function Profile({ onLogin }) {
//   const { user, logout } = useAuth();
//   const { cartCount } = useCart();

//   const [activeTab, setActiveTab] = useState("overview");

//   const [profile, setProfile] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     photo: "",
//   });

//   const [profileForm, setProfileForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     photo: "",
//   });

//   const [editProfile, setEditProfile] = useState(false);

//   const [addresses, setAddresses] = useState([]);
//   const [orders, setOrders] = useState([]);

//   const [addressFormOpen, setAddressFormOpen] =
//     useState(false);

//   const [editingAddressId, setEditingAddressId] =
//     useState(null);

//   const [addressForm, setAddressForm] =
//     useState(emptyAddress);

//   /* =====================================================
//      LOAD PROFILE
//      ===================================================== */
//   useEffect(() => {
//     if (!user) return;

//     const savedProfile = JSON.parse(
//       sessionStorage.getItem("uniforms_profile") || "null"
//     );

//     const currentProfile = {
//       name: savedProfile?.name || user.name || "",
//       email: savedProfile?.email || user.email || "",
//       phone: savedProfile?.phone || user.phone || "",
//       photo: savedProfile?.photo || "",
//     };

//     setProfile(currentProfile);
//     setProfileForm(currentProfile);
//   }, [user]);

//   /* =====================================================
//      LOAD ADDRESSES
//      ===================================================== */
//   useEffect(() => {
//     const savedAddresses = JSON.parse(
//       sessionStorage.getItem("uniforms_addresses") || "[]"
//     );

//     setAddresses(savedAddresses);
//   }, []);

//   /* =====================================================
//      LOAD COMPLETE ORDER HISTORY
//      ===================================================== */
//   useEffect(() => {
//     const savedOrders = JSON.parse(
//       sessionStorage.getItem("uniforms_orders") || "[]"
//     );

//     if (savedOrders.length > 0) {
//       setOrders(savedOrders);
//       return;
//     }

//     const lastOrder = JSON.parse(
//       sessionStorage.getItem("uniforms_last_order") || "null"
//     );

//     setOrders(lastOrder ? [lastOrder] : []);
//   }, [activeTab]);

//   /* =====================================================
//      PROFILE PHOTO
//      ===================================================== */
//   const changePhoto = (e) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     const reader = new FileReader();

//     reader.onload = () => {
//       setProfileForm((prev) => ({
//         ...prev,
//         photo: reader.result,
//       }));
//     };

//     reader.readAsDataURL(file);
//   };

//   /* =====================================================
//      SAVE PROFILE
//      ===================================================== */
//   const saveProfile = () => {
//     if (
//       !profileForm.name.trim() ||
//       !profileForm.email.trim()
//     ) {
//       return;
//     }

//     const updatedProfile = {
//       name: profileForm.name.trim(),
//       email: profileForm.email.trim(),
//       phone: profileForm.phone.trim(),
//       photo: profileForm.photo,
//     };

//     setProfile(updatedProfile);

//     sessionStorage.setItem(
//       "uniforms_profile",
//       JSON.stringify(updatedProfile)
//     );

//     setEditProfile(false);
//   };

//   const cancelProfileEdit = () => {
//     setProfileForm(profile);
//     setEditProfile(false);
//   };

//   /* =====================================================
//      ADD ADDRESS
//      ===================================================== */
//   const openAddAddress = () => {
//     setEditingAddressId(null);

//     setAddressForm({
//       ...emptyAddress,
//       id: Date.now().toString(),
//       name: profile.name,
//       phone: profile.phone,
//       isDefault: addresses.length === 0,
//     });

//     setAddressFormOpen(true);
//   };

//   /* =====================================================
//      EDIT ADDRESS
//      ===================================================== */
//   const openEditAddress = (address) => {
//     setEditingAddressId(address.id);
//     setAddressForm(address);
//     setAddressFormOpen(true);
//   };

//   const updateAddress = (e) => {
//     const { name, value } = e.target;

//     setAddressForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   /* =====================================================
//      SAVE ADDRESS
//      ===================================================== */
//   const saveAddress = (e) => {
//     e.preventDefault();

//     let updatedAddresses;

//     if (editingAddressId) {
//       updatedAddresses = addresses.map((address) =>
//         address.id === editingAddressId
//           ? {
//               ...addressForm,
//               id: editingAddressId,
//             }
//           : address
//       );
//     } else {
//       updatedAddresses = [
//         ...addresses,
//         {
//           ...addressForm,
//           id:
//             addressForm.id ||
//             Date.now().toString(),
//         },
//       ];
//     }

//     const targetId =
//       editingAddressId || addressForm.id;

//     if (
//       addressForm.isDefault ||
//       updatedAddresses.length === 1
//     ) {
//       updatedAddresses =
//         updatedAddresses.map((address) => ({
//           ...address,
//           isDefault:
//             address.id === targetId,
//         }));
//     }

//     setAddresses(updatedAddresses);

//     sessionStorage.setItem(
//       "uniforms_addresses",
//       JSON.stringify(updatedAddresses)
//     );

//     setAddressFormOpen(false);
//     setEditingAddressId(null);
//     setAddressForm(emptyAddress);
//   };

//   /* =====================================================
//      DELETE ADDRESS
//      ===================================================== */
//   const deleteAddress = (id) => {
//     const deletedAddress =
//       addresses.find(
//         (address) => address.id === id
//       );

//     let next = addresses.filter(
//       (address) => address.id !== id
//     );

//     if (
//       deletedAddress?.isDefault &&
//       next.length > 0
//     ) {
//       next = next.map(
//         (address, index) => ({
//           ...address,
//           isDefault: index === 0,
//         })
//       );
//     }

//     setAddresses(next);

//     sessionStorage.setItem(
//       "uniforms_addresses",
//       JSON.stringify(next)
//     );
//   };

//   /* =====================================================
//      DEFAULT ADDRESS
//      ===================================================== */
//   const setDefaultAddress = (id) => {
//     const next = addresses.map(
//       (address) => ({
//         ...address,
//         isDefault: address.id === id,
//       })
//     );

//     setAddresses(next);

//     sessionStorage.setItem(
//       "uniforms_addresses",
//       JSON.stringify(next)
//     );
//   };

//   /* =====================================================
//      LOGIN REQUIRED
//      ===================================================== */
//   if (!user) {
//     return (
//       <>
//         <Breadcrumb
//           items={[{ label: "My Account" }]}
//         />

//         <main className="grid min-h-[60vh] place-items-center bg-[#f7f8fa] px-5">
//           <div className="max-w-md text-center">

//             <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#D9A537]/15">
//               <User
//                 size={40}
//                 className="text-[#D9A537]"
//               />
//             </div>

//             <h1 className="mt-5 text-3xl font-black text-[#243346]">
//               Welcome to My Account
//             </h1>

//             <p className="mt-3 leading-7 text-slate-500">
//               Login to manage your profile,
//               orders and delivery addresses.
//             </p>

//             <button
//               type="button"
//               onClick={onLogin}
//               className="btn-gold mt-6"
//             >
//               Login / Register
//             </button>

//           </div>
//         </main>
//       </>
//     );
//   }

//   const defaultAddress =
//     addresses.find(
//       (address) => address.isDefault
//     );

//   return (
//     <main className="bg-[#f7f8fa]">

//       <Breadcrumb
//         items={[{ label: "My Account" }]}
//       />

//       <div className="container-site py-8 sm:py-10 lg:py-12">

//         <div className="mb-7">
//           <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
//             My Account
//           </p>

//           <h1 className="mt-2 text-3xl font-black text-[#243346] sm:text-4xl">
//             My Profile
//           </h1>
//         </div>

//         <div className="grid gap-6 lg:grid-cols-[290px_1fr]">

//           {/* =================================================
//               LEFT PROFILE
//               ================================================= */}
//           <aside className="h-fit overflow-hidden rounded-2xl bg-white shadow-sm lg:sticky lg:top-24">

//             <div className="bg-[#243346] p-5 text-white">

//               <div className="flex items-start justify-between">

//                 {profile.photo ? (
//                   <img
//                     src={profile.photo}
//                     alt={profile.name}
//                     className="h-20 w-20 rounded-full border-2 border-[#D9A537] object-cover"
//                   />
//                 ) : (
//                   <div className="grid h-20 w-20 place-items-center rounded-full bg-[#D9A537] text-[#243346]">
//                     <User size={30} />
//                   </div>
//                 )}

//                 <button
//                   type="button"
//                   onClick={() => {
//                     setProfileForm(profile);
//                     setEditProfile(true);
//                   }}
//                   className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition hover:border-[#D9A537] hover:text-[#D9A537]"
//                 >
//                   <Pencil size={16} />
//                 </button>

//               </div>

//               <h2 className="mt-4 text-xl font-black">
//                 {profile.name}
//               </h2>

//               <p className="mt-1 break-all text-sm text-slate-300">
//                 {profile.email}
//               </p>

//               {profile.phone && (
//                 <p className="mt-1 text-sm text-slate-300">
//                   {profile.phone}
//                 </p>
//               )}

//             </div>

//             {/* Navigation */}
//             <nav className="flex gap-2 overflow-x-auto p-3 lg:block lg:space-y-1">

//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveTab("overview")
//                 }
//                 className={`flex min-w-max items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition lg:w-full ${
//                   activeTab === "overview"
//                     ? "bg-[#D9A537]/15 text-[#243346]"
//                     : "text-slate-600 hover:bg-[#f7f8fa]"
//                 }`}
//               >
//                 <Home size={18} />
//                 Overview
//               </button>

//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveTab("orders")
//                 }
//                 className={`flex min-w-max items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition lg:w-full ${
//                   activeTab === "orders"
//                     ? "bg-[#D9A537]/15 text-[#243346]"
//                     : "text-slate-600 hover:bg-[#f7f8fa]"
//                 }`}
//               >
//                 <ShoppingBag size={18} />
//                 My Orders
//               </button>

//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveTab("addresses")
//                 }
//                 className={`flex min-w-max items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition lg:w-full ${
//                   activeTab === "addresses"
//                     ? "bg-[#D9A537]/15 text-[#243346]"
//                     : "text-slate-600 hover:bg-[#f7f8fa]"
//                 }`}
//               >
//                 <MapPin size={18} />
//                 Addresses
//               </button>

//             </nav>

//             <div className="border-t border-slate-100 p-3">
//               <button
//                 type="button"
//                 onClick={logout}
//                 className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-red-50 hover:text-red-600"
//               >
//                 <LogOut size={17} />
//                 Logout
//               </button>
//             </div>

//           </aside>

//           {/* =================================================
//               OVERVIEW
//               ================================================= */}
//           <section>

//             {activeTab === "overview" && (
//               <div className="space-y-5">

//                 <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

//                   <div className="flex items-start justify-between gap-4">

//                     <div>
//                       <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
//                         Overview
//                       </p>

//                       <h2 className="mt-2 text-2xl font-black text-[#243346] sm:text-3xl">
//                         Hello, {profile.name}
//                       </h2>

//                       <p className="mt-2 text-sm leading-6 text-slate-500">
//                         Manage your profile, orders and
//                         saved addresses from one place.
//                       </p>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => {
//                         setProfileForm(profile);
//                         setEditProfile(true);
//                       }}
//                       className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-[#243346] hover:border-[#D9A537]"
//                     >
//                       <Edit3 size={16} />
//                       <span className="hidden sm:inline">
//                         Edit Profile
//                       </span>
//                     </button>

//                   </div>

//                   <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">

//                     <div className="rounded-2xl bg-[#f7f8fa] p-4 sm:p-5">
//                       <ShoppingBag className="text-[#D9A537]" />
//                       <p className="mt-4 text-sm text-slate-500">
//                         Cart Items
//                       </p>
//                       <b className="text-2xl text-[#243346]">
//                         {cartCount}
//                       </b>
//                     </div>

//                     <div className="rounded-2xl bg-[#f7f8fa] p-4 sm:p-5">
//                       <PackageCheck className="text-[#D9A537]" />
//                       <p className="mt-4 text-sm text-slate-500">
//                         Orders
//                       </p>
//                       <b className="text-2xl text-[#243346]">
//                         {orders.length}
//                       </b>
//                     </div>

//                     <div className="col-span-2 rounded-2xl bg-[#f7f8fa] p-4 sm:col-span-1 sm:p-5">
//                       <MapPin className="text-[#D9A537]" />
//                       <p className="mt-4 text-sm text-slate-500">
//                         Addresses
//                       </p>
//                       <b className="text-2xl text-[#243346]">
//                         {addresses.length}
//                       </b>
//                     </div>

//                   </div>
//                 </div>

//                 {/* Default Address */}
//                 <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

//                   <div className="flex items-center justify-between">

//                     <h3 className="text-lg font-black text-[#243346]">
//                       Default Delivery Address
//                     </h3>

//                     <button
//                       type="button"
//                       onClick={() =>
//                         setActiveTab("addresses")
//                       }
//                       className="text-sm font-bold text-[#D9A537]"
//                     >
//                       Manage
//                     </button>

//                   </div>

//                   {defaultAddress ? (
//                     <div className="mt-5 rounded-2xl bg-[#f7f8fa] p-4">

//                       <div className="flex flex-wrap items-center gap-2">
//                         <MapPin
//                           size={18}
//                           className="text-[#D9A537]"
//                         />

//                         <b className="text-[#243346]">
//                           {defaultAddress.name}
//                         </b>

//                         <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-600">
//                           DEFAULT
//                         </span>
//                       </div>

//                       <p className="mt-3 text-sm leading-6 text-slate-600">
//                         {defaultAddress.address},{" "}
//                         {defaultAddress.city},{" "}
//                         {defaultAddress.state} -{" "}
//                         {defaultAddress.pincode}
//                       </p>

//                       <p className="mt-2 text-sm text-slate-500">
//                         {defaultAddress.phone}
//                       </p>

//                     </div>
//                   ) : (
//                     <div className="mt-5 rounded-2xl bg-[#f7f8fa] p-6 text-center">
//                       <p className="text-sm text-slate-500">
//                         No address saved yet.
//                       </p>
//                     </div>
//                   )}

//                 </div>

//               </div>
//             )}

//             {/* =================================================
//                 ORDER HISTORY
//                 ================================================= */}
//             {activeTab === "orders" && (
//               <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

//                 <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
//                   History
//                 </p>

//                 <h2 className="mt-2 text-2xl font-black text-[#243346]">
//                   My Orders
//                 </h2>

//                 <p className="mt-2 text-sm text-slate-500">
//                   Complete history of your placed orders.
//                 </p>

//                 {orders.length ? (
//                   <div className="mt-6 space-y-5">

//                     {orders.map((order, orderIndex) => (
//                       <div
//                         key={
//                           order.id ||
//                           `order-${orderIndex}`
//                         }
//                         className="overflow-hidden rounded-2xl border border-slate-200"
//                       >

//                         <div className="flex flex-wrap items-center justify-between gap-4 bg-[#f7f8fa] p-4 sm:p-5">

//                           <div>
//                             <p className="text-xs text-slate-500">
//                               Order ID
//                             </p>

//                             <b className="mt-1 block text-sm text-[#243346]">
//                               {order.id}
//                             </b>
//                           </div>

//                           <div>
//                             <p className="text-xs text-slate-500">
//                               Status
//                             </p>

//                             <span className="mt-1 inline-block rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-600">
//                               {order.status ||
//                                 "Order Placed"}
//                             </span>
//                           </div>

//                           <div className="text-right">
//                             <p className="text-xs text-slate-500">
//                               Total
//                             </p>

//                             <b className="mt-1 block text-[#D9A537]">
//                               ₹{order.total || 0}
//                             </b>
//                           </div>

//                         </div>

//                         {order.createdAt && (
//                           <div className="border-b border-slate-100 px-4 py-3 text-xs text-slate-500 sm:px-5">
//                             Ordered on{" "}
//                             {new Date(
//                               order.createdAt
//                             ).toLocaleString()}
//                           </div>
//                         )}

//                         <div className="divide-y divide-slate-100">

//                           {order.items?.map(
//                             (item, index) => (
//                               <div
//                                 key={
//                                   item.key ||
//                                   `${item.id}-${index}`
//                                 }
//                                 className="flex gap-3 p-4 sm:gap-4 sm:p-5"
//                               >
//                                 <img
//                                   src={item.image}
//                                   alt={item.name}
//                                   className="h-20 w-16 shrink-0 rounded-xl object-cover sm:h-24 sm:w-20"
//                                 />

//                                 <div className="min-w-0 flex-1">

//                                   <p className="line-clamp-2 text-sm font-black text-[#243346] sm:text-base">
//                                     {item.name}
//                                   </p>

//                                   <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500 sm:text-sm">

//                                     <span>
//                                       Size:{" "}
//                                       <b className="text-[#243346]">
//                                         {item.size}
//                                       </b>
//                                     </span>

//                                     <span>
//                                       Qty:{" "}
//                                       <b className="text-[#243346]">
//                                         {item.quantity}
//                                       </b>
//                                     </span>

//                                   </div>

//                                   <p className="mt-2 text-sm font-black text-[#D9A537]">
//                                     ₹
//                                     {item.price *
//                                       item.quantity}
//                                   </p>

//                                 </div>
//                               </div>
//                             )
//                           )}

//                         </div>

//                       </div>
//                     ))}

//                   </div>
//                 ) : (
//                   <div className="mt-7 rounded-2xl bg-[#f7f8fa] p-8 text-center">
//                     <ShoppingBag
//                       size={38}
//                       className="mx-auto text-[#D9A537]"
//                     />
//                     <h3 className="mt-4 font-black text-[#243346]">
//                       No orders yet
//                     </h3>
//                   </div>
//                 )}

//               </div>
//             )}

//             {/* =================================================
//                 ADDRESSES
//                 ================================================= */}
//             {activeTab === "addresses" && (
//               <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

//                 <div className="flex items-center justify-between gap-3">

//                   <div>
//                     <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
//                       Addresses
//                     </p>

//                     <h2 className="mt-2 text-2xl font-black text-[#243346]">
//                       Saved Addresses
//                     </h2>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={openAddAddress}
//                     className="btn-gold shrink-0 px-3 text-sm sm:px-5"
//                   >
//                     <Plus size={17} />
//                     Add Address
//                   </button>

//                 </div>

//                 {addresses.length ? (
//                   <div className="mt-6 grid gap-4 md:grid-cols-2">

//                     {addresses.map(
//                       (address) => (
//                         <div
//                           key={address.id}
//                           className={`relative rounded-2xl border p-5 ${
//                             address.isDefault
//                               ? "border-[#D9A537] bg-[#D9A537]/5"
//                               : "border-slate-200"
//                           }`}
//                         >

//                           <div className="absolute right-3 top-3 flex gap-1">

//                             <button
//                               type="button"
//                               onClick={() =>
//                                 openEditAddress(
//                                   address
//                                 )
//                               }
//                               className="grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-[#f7f8fa] hover:text-[#D9A537]"
//                             >
//                               <Pencil size={15} />
//                             </button>

//                             <button
//                               type="button"
//                               onClick={() =>
//                                 deleteAddress(
//                                   address.id
//                                 )
//                               }
//                               className="grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-red-50 hover:text-red-500"
//                             >
//                               <Trash2 size={15} />
//                             </button>

//                           </div>

//                           <div className="flex items-center gap-2 pr-20">
//                             <MapPin
//                               size={18}
//                               className="text-[#D9A537]"
//                             />
//                             <b className="text-[#243346]">
//                               {address.name}
//                             </b>
//                           </div>

//                           {address.isDefault && (
//                             <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-600">
//                               <Check size={12} />
//                               Default Address
//                             </span>
//                           )}

//                           <p className="mt-4 text-sm leading-6 text-slate-600">
//                             {address.address}
//                             <br />
//                             {address.city},{" "}
//                             {address.state} -{" "}
//                             {address.pincode}
//                           </p>

//                           <p className="mt-3 text-sm text-slate-500">
//                             {address.phone}
//                           </p>

//                           {!address.isDefault && (
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 setDefaultAddress(
//                                   address.id
//                                 )
//                               }
//                               className="mt-5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-[#243346] hover:border-[#D9A537]"
//                             >
//                               Set as Default
//                             </button>
//                           )}

//                         </div>
//                       )
//                     )}

//                   </div>
//                 ) : (
//                   <div className="mt-7 rounded-2xl bg-[#f7f8fa] p-8 text-center">
//                     <MapPin
//                       size={38}
//                       className="mx-auto text-[#D9A537]"
//                     />
//                     <h3 className="mt-4 font-black text-[#243346]">
//                       No saved addresses
//                     </h3>
//                   </div>
//                 )}

//               </div>
//             )}

//           </section>
//         </div>
//       </div>

//       {/* =====================================================
//           EDIT PROFILE MODAL
//           ===================================================== */}
//       {editProfile && (
//         <div className="fixed inset-0 z-[300] grid place-items-center overflow-y-auto bg-black/40 p-4">

//           <div className="my-5 w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6">

//             <div className="flex items-center justify-between">

//               <div>
//                 <h2 className="text-xl font-black text-[#243346]">
//                   Edit Profile
//                 </h2>

//                 <p className="mt-1 text-xs text-slate-500">
//                   Update your account details.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={cancelProfileEdit}
//               >
//                 <X size={20} />
//               </button>

//             </div>

//             {/* Profile Photo */}
//             <div className="mt-6 flex justify-center">

//               <label className="relative cursor-pointer">

//                 {profileForm.photo ? (
//                   <img
//                     src={profileForm.photo}
//                     alt="Profile"
//                     className="h-24 w-24 rounded-full border-2 border-[#D9A537] object-cover"
//                   />
//                 ) : (
//                   <div className="grid h-24 w-24 place-items-center rounded-full bg-[#f7f8fa] text-[#D9A537]">
//                     <User size={36} />
//                   </div>
//                 )}

//                 <span className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full bg-[#D9A537] text-[#243346]">
//                   <Camera size={15} />
//                 </span>

//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={changePhoto}
//                   className="hidden"
//                 />

//               </label>

//             </div>

//             <div className="mt-6 space-y-4">

//               <div>
//                 <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                   Full Name
//                 </label>

//                 <input
//                   value={profileForm.name}
//                   onChange={(e) =>
//                     setProfileForm((prev) => ({
//                       ...prev,
//                       name: e.target.value,
//                     }))
//                   }
//                   className="input-field h-11"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                   Email Address
//                 </label>

//                 <input
//                   type="email"
//                   value={profileForm.email}
//                   onChange={(e) =>
//                     setProfileForm((prev) => ({
//                       ...prev,
//                       email: e.target.value,
//                     }))
//                   }
//                   className="input-field h-11"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                   Mobile Number
//                 </label>

//                 <input
//                   type="tel"
//                   value={profileForm.phone}
//                   onChange={(e) =>
//                     setProfileForm((prev) => ({
//                       ...prev,
//                       phone: e.target.value,
//                     }))
//                   }
//                   className="input-field h-11"
//                 />
//               </div>

//             </div>

//             <div className="mt-6 grid grid-cols-2 gap-3">

//               <button
//                 type="button"
//                 onClick={cancelProfileEdit}
//                 className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#243346]"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="button"
//                 onClick={saveProfile}
//                 className="btn-gold justify-center"
//               >
//                 Save Changes
//               </button>

//             </div>

//           </div>
//         </div>
//       )}

//       {/* =====================================================
//           ADD / EDIT ADDRESS MODAL
//           ===================================================== */}
//       {addressFormOpen && (
//         <div className="fixed inset-0 z-[300] grid place-items-center overflow-y-auto bg-black/40 p-4">

//           <form
//             onSubmit={saveAddress}
//             className="my-5 w-full max-w-xl rounded-2xl bg-white p-5 shadow-xl sm:p-6"
//           >

//             <div className="flex items-center justify-between">

//               <h2 className="text-xl font-black text-[#243346]">
//                 {editingAddressId
//                   ? "Edit Address"
//                   : "Add Address"}
//               </h2>

//               <button
//                 type="button"
//                 onClick={() =>
//                   setAddressFormOpen(false)
//                 }
//               >
//                 <X size={20} />
//               </button>

//             </div>

//             <div className="mt-5 grid gap-4 sm:grid-cols-2">

//               <div>
//                 <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                   Full Name
//                 </label>
//                 <input
//                   required
//                   name="name"
//                   value={addressForm.name}
//                   onChange={updateAddress}
//                   className="input-field h-11"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                   Mobile Number
//                 </label>
//                 <input
//                   required
//                   name="phone"
//                   value={addressForm.phone}
//                   onChange={updateAddress}
//                   className="input-field h-11"
//                 />
//               </div>

//               <div className="sm:col-span-2">
//                 <label className="mb-1.5 block text-xs font-bold text-[#243346]">
//                   House / Street / Area
//                 </label>
//                 <textarea
//                   required
//                   name="address"
//                   value={addressForm.address}
//                   onChange={updateAddress}
//                   className="input-field min-h-[80px] resize-none"
//                 />
//               </div>

//               <input
//                 required
//                 name="city"
//                 value={addressForm.city}
//                 onChange={updateAddress}
//                 placeholder="City"
//                 className="input-field h-11"
//               />

//               <input
//                 required
//                 name="state"
//                 value={addressForm.state}
//                 onChange={updateAddress}
//                 placeholder="State"
//                 className="input-field h-11"
//               />

//               <input
//                 required
//                 name="pincode"
//                 value={addressForm.pincode}
//                 onChange={updateAddress}
//                 placeholder="Pincode"
//                 className="input-field h-11 sm:col-span-2"
//               />

//             </div>

//             <label className="mt-5 flex items-center gap-3">
//               <input
//                 type="checkbox"
//                 checked={addressForm.isDefault}
//                 onChange={(e) =>
//                   setAddressForm((prev) => ({
//                     ...prev,
//                     isDefault: e.target.checked,
//                   }))
//                 }
//                 className="h-4 w-4 accent-[#D9A537]"
//               />

//               <span className="text-sm font-bold text-[#243346]">
//                 Set as default address
//               </span>
//             </label>

//             <div className="mt-6 grid grid-cols-2 gap-3">

//               <button
//                 type="button"
//                 onClick={() =>
//                   setAddressFormOpen(false)
//                 }
//                 className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#243346]"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 className="btn-gold justify-center"
//               >
//                 {editingAddressId
//                   ? "Update Address"
//                   : "Save Address"}
//               </button>

//             </div>

//           </form>
//         </div>
//       )}

//     </main>
//   );
// }


