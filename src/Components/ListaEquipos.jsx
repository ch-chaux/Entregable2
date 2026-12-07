import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

export default function ListaEquipos({ onSeleccionarEquipo }) {
  const [equipos, setEquipos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerEquipos = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "equipos"));
        const lista = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setEquipos(lista);
      } catch (error) {
        console.error("Error al consultar los equipos:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerEquipos();
  }, []);

  if (cargando) {
    return <p>Cargando catálogo de equipos del laboratorio...</p>;
  }

  return (
    <div className="catalogo-container">
      <h2>Catálogo de Equipos Disponibles</h2>
      <div className="grid-equipos">
        {equipos.map((equipo) => (
          <div key={equipo.id} className="tarjeta-equipo">
            <h3>{equipo.nombre}</h3>
            <p><strong>Categoría:</strong> {equipo.categoria}</p>
            <p>
              <strong>Estado:</strong>{" "}
              <span className={equipo.estado === "Disponible" ? "badge-ok" : "badge-no"}>
                {equipo.estado}
              </span>
            </p>
            <button
              onClick={() => onSeleccionarEquipo(equipo)}
              disabled={equipo.estado !== "Disponible"}
            >
              Seleccionar para préstamo
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}