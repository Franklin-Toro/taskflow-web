const API_URL = import.meta.env.VITE_API_URL

export async function login(email, password) {
  const cuerpo = new URLSearchParams({ username: email, password })

  const respuesta = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: cuerpo,
  })

  if (!respuesta.ok) {
    throw new Error('Credenciales incorrectas')
  }

  return respuesta.json()
}