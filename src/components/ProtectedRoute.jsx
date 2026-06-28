import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const loggedInUser = JSON.parse(
    localStorage.getItem("mobiworld_loggedin")
  );

  if (!loggedInUser) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;