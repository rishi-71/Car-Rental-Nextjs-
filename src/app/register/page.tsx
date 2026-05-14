import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Input from "@/components/Input";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-slate-50 flex items-center justify-center px-4 pt-28 pb-20">
        
        <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-lg">
          
          <div className="text-center mb-8">
            
            <h1 className="text-4xl font-bold mb-3">
              Create Account
            </h1>

            <p className="text-gray-500">
              Join our platform today
            </p>
          </div>

          <form className="space-y-5">
            
            <Input placeholder="Enter your name" />

            <Input
              type="email"
              placeholder="Enter your email"
            />

            <Input
              type="password"
              placeholder="Create password"
            />

            <select className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-orange-500 bg-white">
              <option>User</option>
              <option>Vendor</option>
            </select>

            <button className="w-full bg-orange-500 hover:bg-orange-600 transition text-white py-4 rounded-xl font-semibold text-lg">
              Register
            </button>
          </form>

          <p className="text-center text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-orange-500 font-semibold"
            >
              Login
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}