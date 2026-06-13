import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Spinner, Center } from "@chakra-ui/react";

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <Center py={20}>
        <Spinner size="xl" />
      </Center>
    );
  }

  if (!user) {
    // Not authenticated: redirect to login and preserve intended path
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (requireAdmin && (user.role ?? "user") !== "admin") {
    // Authenticated but not an admin
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
