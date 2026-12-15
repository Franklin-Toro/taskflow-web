import { useEffect, useState } from 'react'
import { obtenerTareas, obtenerMiUsuario, crearTarea } from '../api/client'

function Tareas({ proyecto, onSesionExpirada }) {
  const [tareas, setTareas] = useState([])
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(true)
  const [titulo, setTitulo] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [estado, setEstado] = useState('pendiente')
  const [guardando, setGuardando] = useState(false)

  function manejarError(err, mensaje) {
    if (err.estado === 401) {
      onSesionExpirada()
    } else {
      setError(mensaje)
    }
  }

  useEffect(() => {
    setCargando(true)
    setError('')
    obtenerTareas(proyecto.id)
      .then(setTareas)
      .catch((err) => manejarError(err, 'No se pudieron cargar las tareas'))
      .finally(() => setCargando(false))
  }, [proyecto.id])

  async function manejarEnvio(evento) {
    evento.preventDefault()
    setError('')
    setGuardando(true)
    try {
      const yo = await obtenerMiUsuario()
      await crearTarea({
        titulo,
        descripcion,
        estado,
        proyecto_id: proyecto.id,
        usuario_asignado_id: yo.id,
      })
      setTareas(await obtenerTareas(proyecto.id))
      setTitulo('')
      setDescripcion('')
      setEstado('pendiente')
    } catch (err) {
      manejarError(err, 'No se pudo crear la tarea')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <div>
      <form onSubmit={manejarEnvio}>
        <input
          placeholder="Titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        <input
          placeholder="Descripcion"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          required
        />
        <select value={estado} onChange={(e) => setEstado(e.target.value)}>
          <option value="pendiente">pendiente</option>
          <option value="en progreso">en progreso</option>
          <option value="completada">completada</option>
        </select>
        <button type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Crear tarea'}
        </button>
      </form>

      {error && <p>{error}</p>}
      {cargando && <p>Cargando tareas...</p>}
      {!cargando && tareas.length === 0 && <p>Este proyecto no tiene tareas.</p>}
      {!cargando && tareas.length > 0 && (
        <ul>
          {tareas.map((t) => (
            <li key={t.id}>
              <strong>{t.titulo}</strong> - {t.estado}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Tareas