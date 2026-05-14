"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Input from "@/components/Input";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");

  const { login } = useAuth();

  const router = useRouter();

  const handleLogin = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    login(email, role);

    window.location.href = "/dashboard";
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-slate-50 flex items-center justify-center px-4 pt-28 pb-20">
        
        <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-lg">
          
          <div className="text-center mb-8">
            
            <h1 className="text-4xl font-bold mb-3">
              Welcome Back
            </h1>

            <p className="text-gray-500">
              Login to continue
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >
            
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-orange-500 bg-white"
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <Input
              type="password"
              placeholder="Enter your password"
            />

            <select
              className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-orange-500 bg-white"
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
            >
              <option value="user">
                User
              </option>

              <option value="vendor">
                Vendor
              </option>

              <option value="admin">
                Admin
              </option>
            </select>

            <button className="w-full bg-orange-500 hover:bg-orange-600 transition text-white py-4 rounded-xl font-semibold text-lg">
              Login
            </button>
          </form>

          <p className="text-center text-gray-500 mt-6">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-orange-500 font-semibold"
            >
              Register
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}