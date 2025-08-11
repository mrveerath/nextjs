// app/pages/profile/[userId]/page.tsx
import mongoose from "mongoose";
import User, { IUser } from "@/models/user.model";
import Order from "@/models/order.model";
import Cart from "@/models/cart.model";
import Wishlist from "@/models/wishlist.model";
import { notFound } from "next/navigation";
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  ShoppingCartIcon,
  HeartIcon,
  ClipboardDocumentListIcon,
  CheckCircleIcon,
  XCircleIcon,
  CalendarIcon,
  ClockIcon,
  HomeIcon,
  LockClosedIcon,
  TagIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Navbar from "@/app/Component/Navbar/Navbar";
import Footer from "@/app/Component/Footer/Footer";

interface ProfilePageProps {
  params: Promise<{ userId: string }>;
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { userId } = await params;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    notFound();
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI!);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-red-600 dark:text-red-400 font-medium">Error connecting to database</div>
      </div>
    );
  }

  const user = await User.findById(userId).lean();
  const cart = await Cart.findOne({ userId }).lean();
  const wishlist = await Wishlist.findOne({ userId }).lean();
  const orders = await Order.find({ userId }).lean();

  if (!user || user.isDeleted) {
    notFound();
  }

  const isSignedUpWithEmail = user.signedUpWith === "email";
  const isSignedUpWithPhone = user.signedUpWith === "phone";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar />
      {/* Gradient Header */}
      <header className="bg-gradient-to-r from-pink-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight flex items-center justify-center gap-3">
            <UserIcon className="w-10 h-10" /> {user.name}'s Profile
          </h1>
          <p className="mt-2 text-lg opacity-80">Manage your account with ease</p>
        </div>
      </header>

      {/* Main Layout */}
      <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-1/4">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 sticky top-20">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-pink-600 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-md">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">{user.name}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{user.role}</p>
              <div className="w-full mt-4">
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Profile Completion</strong>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                    <div
                      className="bg-pink-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${user.profileCompletion}%` }}
                    />
                  </div>
                  <span className="text-pink-600 dark:text-pink-500">{user.profileCompletion}%</span>
                </div>
              </div>
              {user.isLocked && (
                <p className="mt-3 text-sm text-red-600 dark:text-red-400">
                  Locked until {user.lockedUntil?.toLocaleString()}
                </p>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:w-3/4 space-y-8">
          {/* Contact Information */}
          <SectionCard title="Contact Information" icon={<EnvelopeIcon className="w-6 h-6" />}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {isSignedUpWithEmail && (
                <DetailItem
                  label="Email"
                  value={user.email}
                  verified={user.isEmailVerified}
                  icon={<EnvelopeIcon className="w-5 h-5" />}
                />
              )}
              {isSignedUpWithPhone && (
                <DetailItem
                  label="Phone"
                  value={user.phone}
                  verified={user.isPhoneVerified}
                  icon={<PhoneIcon className="w-5 h-5" />}
                />
              )}
              <DetailItem label="Referral Code" value={user.referralCode} icon={<TagIcon className="w-5 h-5" />} />
              {user.referredBy && (
                <DetailItem label="Referred By" value={user.referredBy} icon={<UserGroupIcon className="w-5 h-5" />} />
              )}
            </div>
          </SectionCard>

          {/* Addresses */}
          <SectionCard title="Addresses" icon={<HomeIcon className="w-6 h-6" />}>
            {user.addresses.length > 0 ? (
              <div className="space-y-4">
                {user.addresses.map((address, index) => (
                  <div key={index} className="pb-2 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-gray-700 dark:text-gray-200">
                      {address.street}, {address.city}, {address.state || ""} {address.postalCode}, {address.country}
                    </p>
                    {address.isDefault && (
                      <span className="inline-block mt-1 text-xs bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200 px-2 py-1 rounded-full">
                        Default
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No addresses added</p>
            )}
          </SectionCard>

          {/* Preferences */}
          <SectionCard title="Preferences" icon={<LockClosedIcon className="w-6 h-6" />}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <DetailItem
                label="Newsletter"
                value={user.preferences.newsletter ? "Subscribed" : "Not Subscribed"}
                icon={<EnvelopeIcon className="w-5 h-5" />}
              />
              <DetailItem label="Communication" value={user.preferences.communication} icon={<PhoneIcon className="w-5 h-5" />} />
              <DetailItem
                label="Two-Factor Auth"
                value={user.isTwoFactorEnabled ? "Enabled" : "Disabled"}
                icon={<LockClosedIcon className="w-5 h-5" />}
              />
            </div>
          </SectionCard>

          {/* Connected Accounts */}
          {(user.googleId || user.facebookId || user.instagramId) && (
            <SectionCard title="Connected Accounts" icon={<UserIcon className="w-6 h-6" />}>
              <div className="space-y-4">
                {user.googleId && <DetailItem label="Google" value="Connected" icon={<UserIcon className="w-5 h-5" />} />}
                {user.facebookId && <DetailItem label="Facebook" value="Connected" icon={<UserIcon className="w-5 h-5" />} />}
                {user.instagramId && <DetailItem label="Instagram" value="Connected" icon={<UserIcon className="w-5 h-5" />} />}
              </div>
            </SectionCard>
          )}

          {/* Cart */}
          <SectionCard title="Cart" icon={<ShoppingCartIcon className="w-6 h-6" />}>
            {cart?.items?.length ? (
              <ul className="space-y-2">
                {cart.items.map((item: any, index: number) => (
                  <li key={index} className="text-gray-700 dark:text-gray-200">
                    {item.name || "Item"} - {item.quantity || 1} × ${item.price || 0}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">Your cart is empty</p>
            )}
          </SectionCard>

          {/* Wishlist */}
          <SectionCard title="Wishlist" icon={<HeartIcon className="w-6 h-6" />}>
            {wishlist?.items?.length ? (
              <ul className="space-y-2">
                {wishlist.items.map((item: any, index: number) => (
                  <li key={index} className="text-gray-700 dark:text-gray-200">{item.name || "Item"}</li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">Your wishlist is empty</p>
            )}
          </SectionCard>

          {/* Order History */}
          <SectionCard title="Order History" icon={<ClipboardDocumentListIcon className="w-6 h-6" />}>
            {orders?.length ? (
              <div className="space-y-4">
                {orders.map((order: any, index: number) => (
                  <div key={index} className="pb-2 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-gray-700 dark:text-gray-200">
                      <strong>Order #{order.orderNumber}</strong> - ${order.total}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Status: {order.status} | {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No orders yet</p>
            )}
          </SectionCard>

          {/* Activity */}
          <SectionCard title="Activity" icon={<CalendarIcon className="w-6 h-6" />}>
            <div className="space-y-4">
              <DetailItem
                label="Created"
                value={new Date(user.createdAt).toLocaleDateString()}
                icon={<CalendarIcon className="w-5 h-5" />}
              />
              {user.lastLogin && (
                <DetailItem
                  label="Last Login"
                  value={new Date(user.lastLogin).toLocaleString()}
                  icon={<ClockIcon className="w-5 h-5" />}
                />
              )}
              <DetailItem label="Signed Up With" value={user.signedUpWith} icon={<LockClosedIcon className="w-5 h-5" />} />
              <DetailItem
                label="Account Status"
                value={user.isActive ? "Active" : "Inactive"}
                icon={<CheckCircleIcon className="w-5 h-5" />}
              />
            </div>
          </SectionCard>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

// Section Card Component
function SectionCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
        {icon} {title}
      </h3>
      {children}
    </div>
  );
}

// Detail Item Component
function DetailItem({
  icon,
  label,
  value,
  verified,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  verified?: boolean;
}) {
  return (
    <div className="flex items-start space-x-3">
      <div className="text-pink-600 dark:text-pink-500 mt-1">{icon}</div>
      <div className="flex-1">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</span>
        <div className="flex items-center space-x-2">
          <span className="text-gray-800 dark:text-gray-100 font-semibold">{value}</span>
          {verified !== undefined && (
            <span
              className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${
                verified
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
              }`}
            >
              {verified ? <CheckCircleIcon className="w-4 h-4" /> : <XCircleIcon className="w-4 h-4" />}
              {verified ? "Verified" : "Not Verified"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export const dynamic = "force-dynamic";