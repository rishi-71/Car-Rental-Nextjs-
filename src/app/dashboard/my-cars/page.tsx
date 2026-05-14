"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { cars } from "@/data/cars";
import Link from "next/link";

export default function MyCarsPage() {

  return (
    <ProtectedRoute allowedRole="vendor">
      <>
        <Navbar />

        <section className="min-h-screen bg-slate-50 pt-32 pb-20">
          
          <div className="container-custom">
            
            {/* Header */}

            <div className="flex items-center justify-between mb-12">
              
              <div>
                
                <p className="text-orange-500 font-semibold uppercase tracking-widest mb-3">
                  Vendor Dashboard
                </p>

                <h1 className="text-5xl font-bold">
                  My Cars
                </h1>
              </div>

              <Link
                href="/dashboard/add-car"
                className="bg-orange-500 hover:bg-orange-600 transition text-white px-6 py-4 rounded-2xl font-semibold"
              >
                + Add Car
              </Link>
            </div>

            {/* Stats */}

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              
              <div className="bg-white p-6 rounded-3xl shadow-sm">
                <p className="text-gray-500 mb-3">
                  Total Cars
                </p>

                <h2 className="text-4xl font-bold">
                  12
                </h2>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-sm">
                <p className="text-gray-500 mb-3">
                  Active Rentals
                </p>

                <h2 className="text-4xl font-bold">
                  5
                </h2>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-sm">
                <p className="text-gray-500 mb-3">
                  Revenue
                </p>

                <h2 className="text-4xl font-bold text-orange-500">
                  $4,500
                </h2>
              </div>
            </div>

            {/* Cars Grid */}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {cars.map((car) => (
                
                <div
                  key={car.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
                >
                  
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-64 w-full object-cover"
                  />

                  <div className="p-6">
                    
                    <div className="flex items-center justify-between mb-4">
                      
                      <h2 className="text-2xl font-bold">
                        {car.name}
                      </h2>

                      <span className="bg-orange-100 text-orange-500 px-3 py-1 rounded-full text-sm">
                        {car.type}
                      </span>
                    </div>

                    <p className="text-gray-600 mb-6">
                      ${car.price}/day
                    </p>

                    <div className="flex gap-4">
                      
                      <button className="flex-1 bg-black hover:bg-gray-900 transition text-white py-3 rounded-xl font-medium">
                        Edit
                      </button>

                      <button className="flex-1 bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-xl font-medium">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </>
    </ProtectedRoute>
  );
}