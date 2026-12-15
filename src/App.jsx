import { useState } from "react";
import Login from './pages/Login'
import Proyectos from "./pages/Proyectos";

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  function iniciarSesion(nuevoToken) {
    localStorage.setItem('token', nuevoToken)
    setToken(nuevoToken)
  }

  function cerrarSesion() {
    localStorage.removeItem('token')
    setToken(null)
  }

  if (! token) {
    return <Login onLogin = {iniciarSesion}/>
  }

  return ( 
    <div>
      <h1>TaskFlow</h1>
      <button onClick={cerrarSesion}>Cerrar Sesion</button>
      <Proyectos onSesionExpirada={cerrarSesion}/>
    </div>
  )   
}

export default App