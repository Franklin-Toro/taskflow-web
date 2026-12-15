import { useState } from "react";
import Login from './pages/Login'
import Proyectos from "./pages/Proyectos";
import Tareas from "./pages/Tareas";


function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [proyecto, setProyecto] = useState(null)

  function iniciarSesion(nuevoToken) {
    localStorage.setItem('token', nuevoToken)
    setToken(nuevoToken)
  }

  function cerrarSesion() {
    localStorage.removeItem('token')
    setToken(null)
    setProyecto(null)
  }

  if (! token) {
    return <Login onLogin = {iniciarSesion}/>
  }

  return (
    <div>
      <h1>TaskFlow</h1>
      <button onClick={cerrarSesion}>Cerrar Sesion</button>
      {proyecto ? (
        <>
          <button onClick={() => setProyecto(null)}>Volver a proyectos</button>
          <h2>{proyecto.nombre}</h2>
          <Tareas proyecto={proyecto} onSesionExpirada={cerrarSesion} />
        </>
      ) : (
        <Proyectos onSesionExpirada={cerrarSesion} onSeleccionar={setProyecto} />
      )}
    </div>
  )   
}

export default App