"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole?: string;
}

export default function ProtectedRoute({
  children,
  allowedRole,
}: ProtectedRouteProps) {

  const {
    user,
    loading,
  } = useAuth();

  const router = useRouter();

  useEffect(() => {

    if (loading) return;

    // Not logged in

    if (!user) {
      router.push("/login");
      return;
    }

    // Wrong role

    if (
      allowedRole &&
      user.role !== allowedRole
    ) {
      router.push("/dashboard");
    }

  }, [
    user,
    allowedRole,
    router,
    loading,
  ]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  if (!user) return null;

  if (
    allowedRole &&
    user.role !== allowedRole
  ) {
    return null;
  }

  return <>{children}</>;
}