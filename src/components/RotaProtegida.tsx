import { Navigate } from "react-router-dom";

export default function RotaProtegida({
  children,
}: {
  children: React.ReactNode;
}) {
  const logado = Boolean(localStorage.getItem("sigt_usuario"));
  if (!logado) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
