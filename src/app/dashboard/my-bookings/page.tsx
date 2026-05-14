"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { bookings } from "@/data/bookings";

export default function MyBookingsPage() {

  return (
    <ProtectedRoute allowedRole="user">
      <>
        <Navbar />

        <section className="min-h-screen bg-slate-50 pt-32 pb-20">
          
          <div className="container-custom">
            
            {/* Header */}

            <div className="mb-12">
              
              <p className="text-orange-500 font-semibold uppercase tracking-widest mb-3">
                User Dashboard
              </p>

              <h1 className="text-5xl font-bold">
                My Bookings
              </h1>
            </div>

            {/* Booking Cards */}

            <div className="space-y-8">
              
              {bookings.map((booking) => (
                
                <div
                  key={booking.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
                >
                  
                  <div className="grid md:grid-cols-3">
                    
                    {/* Image */}

                    <div>
                      <img
                        src={booking.image}
                        alt={booking.carName}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Details */}

                    <div className="md:col-span-2 p-8">
                      
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                        
                        <div>
                          
                          <h2 className="text-3xl font-bold mb-2">
                            {booking.carName}
                          </h2>

                          <p className="text-gray-500">
                            Booking ID #{booking.id}
                          </p>
                        </div>

                        <span
                          className={`px-4 py-2 rounded-full text-sm font-semibold w-fit ${
                            booking.status === "Active"
                              ? "bg-green-100 text-green-600"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>

                      {/* Info Grid */}

                      <div className="grid md:grid-cols-3 gap-6 mb-8">
                        
                        <div>
                          <p className="text-gray-500 mb-2">
                            Start Date
                          </p>

                          <h3 className="text-xl font-semibold">
                            {booking.startDate}
                          </h3>
                        </div>

                        <div>
                          <p className="text-gray-500 mb-2">
                            End Date
                          </p>

                          <h3 className="text-xl font-semibold">
                            {booking.endDate}
                          </h3>
                        </div>

                        <div>
                          <p className="text-gray-500 mb-2">
                            Total Amount
                          </p>

                          <h3 className="text-2xl font-bold text-orange-500">
                            ${booking.total}
                          </h3>
                        </div>
                      </div>

                      {/* Buttons */}

                      <div className="flex gap-4">
                        
                        <button className="bg-black hover:bg-gray-900 transition text-white px-6 py-3 rounded-xl font-medium">
                          View Details
                        </button>

                        <button className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition px-6 py-3 rounded-xl font-medium">
                          Cancel Booking
                        </button>
                      </div>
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