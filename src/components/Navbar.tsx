"use client";

import {useAuth} from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
    const {user, logout} = useAuth();

    const router = useRouter();

    const handleLogout = () =>{
        logout();
        router.push("/");
    }
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container-custom h-20 flex items-center justify-between">
        
        <Link
          href="/"
          className="text-3xl font-bold text-white"
        >
          Car<span className="text-orange-500">Rental</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-white font-medium">
          <Link href="/">Home</Link>
          <Link href="/cars">Cars</Link>
          <Link href="/">About</Link>
          <Link href="/">Contact</Link>
        </div>

        <div className="flex items-center gap-4">

  {!user ? (
    <>
      <Link
        href="/login"
        className="text-white font-medium"
      >
        Login
      </Link>

      <Link
        href="/register"
        className="bg-orange-500 hover:bg-orange-600 transition px-5 py-2.5 rounded-xl text-white font-semibold"
      >
        Register
      </Link>
    </>
  ) : (
    <>
      <Link
        href="/dashboard"
        className="text-white font-medium"
      >
        Dashboard
      </Link>

      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 transition px-5 py-2.5 rounded-xl text-white font-semibold"
      >
        Logout
      </button>
    </>
  )}
</div>
      </div>
    </nav>
  );
}