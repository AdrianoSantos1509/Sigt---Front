import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import RotaProtegida from "./components/RotaProtegida";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ListaTurmas from "./pages/ListaTurmas";
import DetalheTurma from "./pages/DetalheTurma";
import FormTurma from "./pages/FormTurma";
import Calendario from "./pages/Calendario";
import MapaSalas from "./pages/MapaSalas";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <RotaProtegida>
              <Layout />
            </RotaProtegida>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="turmas" element={<ListaTurmas />} />
          <Route path="turmas/nova" element={<FormTurma />} />
          <Route path="turmas/:id" element={<DetalheTurma />} />
          <Route path="turmas/:id/editar" element={<FormTurma />} />
          <Route path="calendario" element={<Calendario />} />
          <Route path="salas" element={<MapaSalas />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
