import { useState } from "react";
import  { login } from '../api/client'

function Login({ onLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [cargando, setCargando] = useState(false)
    
    async function manejarEnvio(evento) {
        evento.preventDefault()
        setError('')
        setCargando(true)
        try {
            const datos = await login(email, password)
            onLogin(datos.access_token)
        } catch (err) {
          setError(err.message)
        } finally {
          setCargando(false)
        }
    }

    return (
        <form onSubmit={manejarEnvio}>
            <h1>TaskFlow</h1>
            <label>
                Correo
                <input
                 type="email"
                 value = {email}
                 onChange={(e) => setEmail(e.target.value)}
                 required
                />
            </label>
            <label>
                Contraseña
                <input 
                  type ="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
            </label>
            {error && <p>{error}</p>}
            <button type="submit" disabled={cargando}>
                {cargando ? 'Entrando.....':'Entrar'}
            </button> 
        </form>
    )
}

export default Login