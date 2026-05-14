"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { users } from "@/data/users";

export default function UsersPage() {

  return (
    <ProtectedRoute allowedRole="admin">
      <>
        <Navbar />

        <section className="min-h-screen bg-slate-50 pt-32 pb-20">
          
          <div className="container-custom">
            
            {/* Header */}

            <div className="mb-12">
              
              <p className="text-orange-500 font-semibold uppercase tracking-widest mb-3">
                Admin Dashboard
              </p>

              <h1 className="text-5xl font-bold">
                Manage Users
              </h1>
            </div>

            {/* Stats */}

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              
              <div className="bg-white p-6 rounded-3xl shadow-sm">
                <p className="text-gray-500 mb-3">
                  Total Users
                </p>

                <h2 className="text-4xl font-bold">
                  124
                </h2>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-sm">
                <p className="text-gray-500 mb-3">
                  Vendors
                </p>

                <h2 className="text-4xl font-bold">
                  18
                </h2>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-sm">
                <p className="text-gray-500 mb-3">
                  Active Rentals
                </p>

                <h2 className="text-4xl font-bold text-orange-500">
                  42
                </h2>
              </div>
            </div>

            {/* Table */}

            <div className="bg-white rounded-3xl shadow-sm overflow-x-auto">
              
              <table className="w-full">
                
                <thead className="border-b border-gray-100">
                  
                  <tr>
                    
                    <th className="text-left px-6 py-5">
                      Name
                    </th>

                    <th className="text-left px-6 py-5">
                      Email
                    </th>

                    <th className="text-left px-6 py-5">
                      Role
                    </th>

                    <th className="text-left px-6 py-5">
                      Status
                    </th>

                    <th className="text-left px-6 py-5">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  
                  {users.map((user) => (
                    
                    <tr
                      key={user.id}
                      className="border-b border-gray-100 hover:bg-slate-50 transition"
                    >
                      
                      <td className="px-6 py-5 font-semibold">
                        {user.name}
                      </td>

                      <td className="px-6 py-5 text-gray-600">
                        {user.email}
                      </td>

                      <td className="px-6 py-5">
                        
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            user.role === "admin"
                              ? "bg-red-100 text-red-500"
                              : user.role === "vendor"
                              ? "bg-orange-100 text-orange-500"
                              : "bg-blue-100 text-blue-500"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            user.status === "Active"
                              ? "bg-green-100 text-green-600"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        
                        <div className="flex gap-3">
                          
                          <button className="bg-black hover:bg-gray-900 transition text-white px-4 py-2 rounded-xl text-sm">
                            Edit
                          </button>

                          <button className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-xl text-sm">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <Footer />
      </>
    </ProtectedRoute>
  );
}