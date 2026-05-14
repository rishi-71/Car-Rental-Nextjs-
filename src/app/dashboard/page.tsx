"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";

export default function DashboardPage() {

  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <>
        <Navbar />

        <section className="min-h-screen pt-32 pb-20 bg-slate-50">
          
          <div className="container-custom">
            
            {/* Heading */}

            <div className="mb-12">
              
              <p className="text-orange-500 font-semibold uppercase tracking-widest mb-3">
                Dashboard
              </p>

              <h1 className="text-5xl font-bold mb-4">
                Welcome Back
              </h1>

              <p className="text-gray-600 text-lg">
                Manage your account and activity
              </p>
            </div>

            {/* User Card */}

            <div className="bg-white rounded-3xl p-8 shadow-sm mb-10">
              
              <h2 className="text-2xl font-bold mb-6">
                Account Information
              </h2>

              <div className="space-y-4 text-lg">
                
                <p>
                  <span className="font-semibold">
                    Email:
                  </span>{" "}
                  {user?.email}
                </p>

                <p>
                  <span className="font-semibold">
                    Role:
                  </span>{" "}
                  <span className="capitalize text-orange-500 font-semibold">
                    {user?.role}
                  </span>
                </p>
              </div>
            </div>

            {/* Quick Actions */}

            {user?.role === "user" && (
  <Link
    href="/dashboard/my-bookings"
    className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition"
  >
    <h3 className="text-2xl font-bold mb-3">
      My Bookings
    </h3>

    <p className="text-gray-600">
      View your active and past rentals.
    </p>
  </Link>
)}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              <Link
                href="/cars"
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition"
              >
                <h3 className="text-2xl font-bold mb-3">
                  Browse Cars
                </h3>

                <p className="text-gray-600">
                  Explore available rental cars.
                </p>
              </Link>

              {user?.role === "vendor" && (
                <Link
                  href="/dashboard/my-cars"
                  className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition"
                >
                  <h3 className="text-2xl font-bold mb-3">
                    My Cars
                  </h3>

                  <p className="text-gray-600">
                    Manage your listed vehicles.
                  </p>
                </Link>
              )}

              {user?.role === "admin" && (
                <Link
                  href="/dashboard/users"
                  className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition"
                >
                  <h3 className="text-2xl font-bold mb-3">
                    Manage Users
                  </h3>

                  <p className="text-gray-600">
                    Control platform users.
                  </p>
                </Link>
              )}
            </div>
          </div>
        </section>

        <Footer />
      </>
    </ProtectedRoute>
  );
}