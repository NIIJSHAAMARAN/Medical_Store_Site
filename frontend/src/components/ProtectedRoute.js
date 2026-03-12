import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const user = useSelector(store => store.auth.user);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}