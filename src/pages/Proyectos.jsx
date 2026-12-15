import { useEffect, useState } from "react";
import { obtenerProyectos } from "../api/client";

function Proyectos({ onSesionExpirada, onSeleccionar}) {
    const [proyectos, setProyectos] = useState([])
    const [error, setError] = useState('')
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        obtenerProyectos()
        .then(setProyectos)
        .catch((err) =>{
            if (err.estado === 401){
                onSesionExpirada()
            } else {
                setError('No se pudieron cargar los proyectos')
            }
        })
        .finally(() => setCargando(false))
    }, [])

    if (cargando) return <p>Cargando proyectos...</p>
    if (error) return <p>{error}</p>
    if (proyectos.length === 0)  return <p>Todavia no hay proyectos.</p>

    return (
        <ul>
            {proyectos.map((p) =>(
                <li key={p.id}>
                    <button onClick={() => onSeleccionar(p)}>
                    <strong>{p.nombre}</strong> - {p.descripcion}
                    </button>
                </li>
            ))}
        </ul>
    )

}
export default Proyectos