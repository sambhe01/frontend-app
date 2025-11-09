"use client";

import { useAuth } from "../../../context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, token } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || !token) {
      router.push("/login"); // Redirect to login if not logged in
    }
  }, [user, token, router]);

  if (!user || !token) return <p className="p-8">Redirecting to login...</p>;

  return <>{children}</>;
}
