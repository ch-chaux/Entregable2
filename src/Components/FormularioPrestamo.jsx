import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

export default function FormularioPrestamo({ equipoSeleccionado, onLimpiarSeleccion }) {
  const [nombreEstudiante, setNombreEstudiante] = useState("");
  const [codigoEstudiante, setCodigoEstudiante] = useState("");
  const [enviando, setEnviando] = useState(false);

  const manejarEnvio = async (e) => {
    e.preventDefault();

    if (!equipoSeleccionado) {
      alert("Por favor, selecciona primero un equipo del catálogo.");
      return;
    }

    if (!nombreEstudiante.trim() || !codigoEstudiante.trim()) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    setEnviando(true);

    try {
      await addDoc(collection(db, "prestamos"), {
        equipoId: equipoSeleccionado.id,
        equipoNombre: equipoSeleccionado.nombre,
        nombreEstudiante: nombreEstudiante.trim(),
        codigoEstudiante: codigoEstudiante.trim(),
        fecha: serverTimestamp(),
      });

      alert(`¡Préstamo registrado con éxito para el equipo: ${equipoSeleccionado.nombre}!`);

      // Limpiar formulario y selección
      setNombreEstudiante("");
      setCodigoEstudiante("");
      onLimpiarSeleccion();
    } catch (error) {
      console.error("Error al registrar el préstamo:", error);
      alert("Hubo un error al guardar la solicitud. Revisa la consola.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="formulario-container">
      <h2>Solicitud de Préstamo</h2>

      {!equipoSeleccionado ? (
        <p className="aviso">Selecciona un equipo de la lista para habilitar el formulario.</p>
      ) : (
        <form onSubmit={manejarEnvio} className="form-prestamo">
          <div className="equipo-elegido">
            <strong>Equipo seleccionado:</strong> {equipoSeleccionado.nombre}
          </div>

          <div className="campo">
            <label htmlFor="nombre">Nombre del Estudiante:</label>
            <input
              id="nombre"
              type="text"
              placeholder="Ej. Ana María Gómez"
              value={nombreEstudiante}
              onChange={(e) => setNombreEstudiante(e.target.value)}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="codigo">Código Estudiantil:</label>
            <input
              id="codigo"
              type="text"
              placeholder="Ej. 202610458"
              value={codigoEstudiante}
              onChange={(e) => setCodigoEstudiante(e.target.value)}
              required
            />
          </div>

          <div className="acciones">
            <button type="submit" disabled={enviando}>
              {enviando ? "Registrando..." : "Confirmar Préstamo"}
            </button>
            <button type="button" className="btn-cancelar" onClick={onLimpiarSeleccion}>
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}