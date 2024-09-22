import useAuthStore from "hooks/stores/useAuthStore";
import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const { loading, user, token } = useAuthStore();

  useEffect(() => {
    if (!loading && !user && !token) {
      window.location.href = "/auth/login";
    }
  }, [loading, user, token]);

  if (loading) {
    return <div className="text-center">Loading User data...</div>;
  }

  return <Outlet />;
}
