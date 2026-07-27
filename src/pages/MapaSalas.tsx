import { useEffect, useState } from "react";
import { listarSalas, listarTurmas } from "../api";
import type { Sala, Turma } from "../types";
import { Link } from "react-router-dom";

export default function MapaSalas() {
  const [salas, setSalas] = useState<Sala[]>([]);
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    Promise.all([listarSalas(), listarTurmas({ status: "em_andamento" })])
      .then(([s, t]) => {
        setSalas(s);
        setTurmas(t);
      })
      .finally(() => setCarregando(false));
  }, []);

  return (
    <>
      <h1>Mapa de salas</h1>
      <p className="subtitle">Ocupação atual de cada ambiente</p>

      {carregando ? (
        <p className="empty-state">Carregando…</p>
      ) : (
        <div className="grid cols-3">
          {salas.map((sala) => {
            const turmasNaSala = turmas.filter((t) => t.sala?.id === sala.id);
            return (
              <div className="card" key={sala.id}>
                <h2>{sala.codigo}</h2>
                <p className="subtitle" style={{ margin: 0 }}>
                  {sala.andar ? `Andar ${sala.andar}` : "Andar não informado"}
                  {sala.capacidade ? ` · ${sala.capacidade} lugares` : ""}
                </p>
                <div style={{ marginTop: 12 }}>
                  {turmasNaSala.length === 0 ? (
                    <span className="badge encerrada">Livre</span>
                  ) : (
                    turmasNaSala.map((t) => (
                      <div key={t.id} style={{ marginBottom: 6 }}>
                        <Link to={`/turmas/${t.id}`}>{t.nome}</Link>
                        <div className="subtitle" style={{ margin: 0 }}>
                          {t.turno}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
