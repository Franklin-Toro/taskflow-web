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

function obtenerToken() {
  return localStorage.getItem('token')
}

async function pedir(ruta, opciones = {}) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: {
      ...opciones.headers,
      Authorization: `Bearer ${obtenerToken()}`,
    },
  })

  if (!respuesta.ok) {
    const error = new Error('Error en la peticion')
    error.estado = respuesta.status
    throw error
  }

  return respuesta.json()
}

export function obtenerProyectos() {
  return pedir('/proyectos')
}

export function obtenerTareas(proyectoId) {
  return pedir(`/tareas?proyecto_id=${proyectoId}`)
}

export function obtenerMiUsuario() {
  return pedir('/usuarios/me')
}

export function crearTarea(datos) {
  return pedir('/tareas', {
    method: 'POST',
    headers: { 'Content-Type':' application/json' },
    body:JSON.stringify(datos)
  })
}