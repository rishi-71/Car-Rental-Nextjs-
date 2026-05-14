"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import Input from "@/components/Input";

export default function AddCarPage() {

  return (
    <ProtectedRoute allowedRole="vendor">
      <>
        <Navbar />

        <section className="min-h-screen bg-slate-50 pt-32 pb-20">
          
          <div className="container-custom">
            
            {/* Header */}

            <div className="mb-12">
              
              <p className="text-orange-500 font-semibold uppercase tracking-widest mb-3">
                Vendor Dashboard
              </p>

              <h1 className="text-5xl font-bold">
                Add New Car
              </h1>
            </div>

            {/* Form */}

            <div className="bg-white rounded-3xl p-8 shadow-sm">
              
              <form className="space-y-8">
                
                {/* Row 1 */}

                <div className="grid md:grid-cols-2 gap-6">
                  
                  <div>
                    <label className="block mb-3 font-semibold">
                      Car Name
                    </label>

                    <Input
                      placeholder="BMW M4"
                    />
                  </div>

                  <div>
                    <label className="block mb-3 font-semibold">
                      Car Type
                    </label>

                    <select className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-orange-500 bg-white">
                      <option>Sports</option>
                      <option>Luxury</option>
                      <option>SUV</option>
                      <option>Sedan</option>
                    </select>
                  </div>
                </div>

                {/* Row 2 */}

                <div className="grid md:grid-cols-2 gap-6">
                  
                  <div>
                    <label className="block mb-3 font-semibold">
                      Price Per Day
                    </label>

                    <Input
                      type="number"
                      placeholder="$120"
                    />
                  </div>

                  <div>
                    <label className="block mb-3 font-semibold">
                      Image URL
                    </label>

                    <Input
                      placeholder="https://..."
                    />
                  </div>
                </div>

                {/* Row 3 */}

                <div className="grid md:grid-cols-3 gap-6">
                  
                  <div>
                    <label className="block mb-3 font-semibold">
                      Fuel Type
                    </label>

                    <select className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-orange-500 bg-white">
                      <option>Petrol</option>
                      <option>Diesel</option>
                      <option>Electric</option>
                    </select>
                  </div>

                  <div>
                    <label className="block mb-3 font-semibold">
                      Transmission
                    </label>

                    <select className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-orange-500 bg-white">
                      <option>Automatic</option>
                      <option>Manual</option>
                    </select>
                  </div>

                  <div>
                    <label className="block mb-3 font-semibold">
                      Seats
                    </label>

                    <Input
                      type="number"
                      placeholder="4"
                    />
                  </div>
                </div>

                {/* Description */}

                <div>
                  <label className="block mb-3 font-semibold">
                    Description
                  </label>

                  <textarea
                    rows={6}
                    placeholder="Write car description..."
                    className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-orange-500 resize-none"
                  />
                </div>

                {/* Submit */}

                <button className="bg-orange-500 hover:bg-orange-600 transition text-white px-8 py-4 rounded-2xl font-semibold text-lg">
                  Add Car
                </button>
              </form>
            </div>
          </div>
        </section>

        <Footer />
      </>
    </ProtectedRoute>
  );
}